import { flightAt } from "./flight-path";
import { followWalk, planWalk } from "./walk-route";
import { storefrontReflections } from "./reflections";
import { walkingControls } from "./walking";
import * as T from "three";
import type { Property, Site } from "./site-types";
// Acquire a single context before loading the heavy scene. A failed or
// cancelled mount owns the same teardown steps as a normally closed tour.
export async function mountTour(
  el: HTMLElement,
  property: Property,
  build: (assets: string, signal: AbortSignal) => Promise<Site>,
  signal: AbortSignal,
  hooks: Hooks,
) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { antialias: true, powerPreference: "high-performance", alpha: false });
  if (!context) throw new Error("WebGL 2 unavailable");
  const cleanup: Array<() => void> = [];
  const dispose = () => {
    while (cleanup.length) cleanup.pop()!();
  };
  cleanup.push(() => context.getExtension("WEBGL_lose_context")?.loseContext());
  try {
    const site = await build(property.assets, signal);
    cleanup.push(() => disposeSite(site));
    signal.throwIfAborted();
    if (context.isContextLost()) throw new Error("WebGL context lost during initialization");
    const renderer = new T.WebGLRenderer({ canvas, context, antialias: true });
    cleanup.push(
      () => renderer.dispose(),
      () => canvas.remove(),
    );
    const controls = initialize(el, property, site, hooks, renderer, cleanup);
    return { ...controls, dispose };
  } catch (error) {
    dispose();
    throw error;
  }
}

function initialize(el: HTMLElement, property: Property, site: Site, hooks: Hooks, renderer: T.WebGLRenderer, cleanup: Array<() => void>) {
  const canvas = renderer.domElement;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(38, 1, 0.12, 1720);

  el.append(canvas);
  renderer.toneMapping = T.AgXToneMapping;
  renderer.toneMappingExposure = 1.21;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const sun = new T.DirectionalLight(0xfff3db, 5.35);
  const centre = (property.bounds.x0 + property.bounds.x1) / 2;
  cleanup.push(() => sun.shadow.dispose());
  sun.target.position.set(centre, 0, -41);
  sun.position.set(...property.sun).add(sun.target.position);
  sun.castShadow = true;
  const extent = Math.max(115, (property.bounds.x1 - property.bounds.x0) / 2 + 32);
  Object.assign(sun.shadow.camera, { left: -extent, right: extent, top: extent, bottom: -extent, near: 1, far: 620 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.setScalar(2048);
  sun.shadow.normalBias = 0.028;
  sun.shadow.bias = -0.00005;
  sun.shadow.radius = 1.25;
  renderer.shadowMap.needsUpdate = true;
  const fill = new T.HemisphereLight(0xc6deff, 0xffe0bc, 0.87);
  scene.add(site.root, sun, sun.target, fill);
  scene.background = new T.Color(0x8cb9df);
  const fog = new T.FogExp2(0xe0e4ec, 0.00245);
  scene.fog = fog;
  const env = new T.WebGLCubeRenderTarget(256, { generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter });
  cleanup.push(() => env.dispose());
  const probe = new T.CubeCamera(0.2, 600, env);
  probe.position.set(0, 3, 7);
  probe.update(renderer, scene);
  renderer.shadowMap.needsUpdate = true;
  scene.environment = env.texture;
  const finishes: T.MeshStandardMaterial[] = [];
  site.root.traverse((obj) => {
    if (obj instanceof T.Mesh && obj.material.userData.clearFinish) {
      obj.material.envMap = env.texture;
      obj.material.envMapIntensity = 1.6;
      finishes.push(obj.material);
    }
  });
  // Give glazing its own reflection strength independent of the diffuse fill.
  for (const mat of site.glass) {
    mat.envMap = env.texture;
    mat.envMapIntensity = 0.94;
  }
  scene.environmentIntensity = 0.33;
  const reflections = storefrontReflections(renderer, scene, site);
  cleanup.push(() => reflections.dispose());
  let mirrorSize = 0;
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const abort = new AbortController();
  const { signal } = abort;
  const { clamp, lerp } = T.MathUtils;
  const aim = new T.Vector3();
  const turn = new T.Spherical();
  const eye = camera.position;
  let frame = 0,
    walk = false,
    index = 0,
    free = false;
  const quality: Quality = matchMedia("(pointer:coarse)").matches ? "Mobile" : navigator.hardwareConcurrency <= 4 ? "Balanced" : "High";
  let height = 0,
    width = 0;
  let flight: ((time: number) => void) | null = null;
  const pointers = new Map<number, T.Vector2>();
  const pins = Array.from(el.parentElement!.querySelectorAll<HTMLElement>("[data-pin]"));
  const tags = Array.from(el.parentElement!.querySelectorAll<HTMLElement>("[data-tenant]"));
  const tagSize = new Map<HTMLElement, [number, number]>();
  // Hidden elements measure 0, so only keep a size once it is real.
  const measure = (e: HTMLElement): [number, number] => {
    const known = tagSize.get(e);
    if (known) return known;
    const size: [number, number] = [e.offsetWidth, e.offsetHeight];
    if (size[0] > 0) tagSize.set(e, size);
    return size;
  };
  const line = el.parentElement!.querySelector<SVGPolylineElement>("[data-route]");
  const phasePoints = property.views.filter((v) => v.phase);
  const routePoints = [...phasePoints.map((v) => [v.eye[0], v.eye[2]]), ...(property.route ?? [])].sort((a, b) => a[0] - b[0]);
  const direction = new T.Vector3();
  const point = new T.Vector3();
  const bound = property.bounds;
  let ratio = 1,
    slow = 0,
    previous = 0;
  let journey: ((now: number) => void) | null = null;
  let lastArea = "",
    slowPace = false;
  function stopWalk() {
    if (!journey) return;
    journey = null;
    hooks.route(null);
    invalidate();
  }
  cleanup.push(() => {
    abort.abort();
    cancelAnimationFrame(frame);
  });
  const walking = walkingControls(canvas, camera, aim, scene, bound, site.walls, signal, () => walk, interrupt, invalidate, stopWalk);
  function draw(time: number) {
    frame = 0;
    if (flight) {
      flight(time);
      if (time - previous > 38 && time - previous < 400 && ++slow > 9 && ratio > 0.8) {
        ratio = Math.max(0.8, ratio * 0.78);
        renderer.setPixelRatio(ratio);
        slow = 0;
      }
      previous = time;
    }
    if (journey) journey(time);
    else if (!flight) walking.tick(time);
    if (walk && !flight && property.route) {
      const entrance = property.views.find((v) => v.phase === 2)?.origin ?? 0;
      const area = eye.x >= -61 ? "Phase 1" : eye.x > entrance + 117 ? "Coit Road" : eye.x < entrance ? "Phase 2" : "Phase 3";
      if (area !== lastArea) {
        lastArea = area;
        hooks.area(area);
      }
    }
    // Keep the distant horizon above the ground, fading it out near vertical.
    const pitch = (eye.y - aim.y) / eye.distanceTo(aim);
    // Long camera distances on a portrait plan should not wash out the site.
    fog.density = 0.00245 / Math.max(1, eye.y / 140);
    site.skyline.opacity = 1 - clamp((pitch - 0.83) / 0.14, 0, 1);
    site.ring.scale.y = 0.34 + 0.66 * T.MathUtils.smoothstep(eye.y, 2, 23) + Math.max(0, eye.y - 23) * 0.014;
    site.ring.position.y = 16 * site.ring.scale.y - 1;
    site.skyline.visible = site.skyline.opacity > 0 && eye.y < 220;
    camera.lookAt(aim);
    camera.updateProjectionMatrix();
    reflections.update(camera, mirrorSize);
    renderer.render(scene, camera);
    const { wide, tenant } = property.views[index];
    if (line) {
      let visible = wide && !flight && !walk;
      if (visible) {
        const positions = routePoints.map(([x, z]) => {
          point.set(x, 0.24, z).project(camera);
          if (Math.abs(point.x) > 1 || Math.abs(point.y) > 1 || Math.abs(point.z) > 1) visible = false;
          return ((point.x + 1) * width) / 2 + "," + ((1 - point.y) * height) / 2;
        });
        line.setAttribute("points", positions.join(" "));
      }
      line.style.display = visible ? "" : "none";
    }
    const placed: { x: number; y: number; w: number; h: number }[] = [];
    for (const pin of pins) {
      const v = property.views[Number(pin.dataset.pin)];
      const anchor = v.pin!;

      if (tenant !== undefined || (wide && !v.phase) || (!wide && v.phase === 1)) {
        pin.hidden = true;
        continue;
      }
      point.set(...anchor).project(camera);
      pin.hidden = walk || !!flight || point.z > 1 || point.z < 0 || Math.abs(point.x) > 0.91 || Math.abs(point.y) > 0.72;
      // Leave room for the entire touch target along narrow portrait edges.
      pin.style.left = clamp(((point.x + 1) * width) / 2, 56, width - 56) + "px";
      pin.style.top = (1 - point.y) * 50 + "%";
      if (!pin.hidden) {
        const [w, h] = measure(pin);
        placed.push({ x: parseFloat(pin.style.left) - w / 2, y: ((1 - point.y) * height) / 2 - h / 2, w, h });
      }
    }
    // Tenant names from RealOne's site plan: shown from the air within range,
    // and on foot only for the storefronts close by. Nearer names win; a name
    // that would cover another name or a view button moves above or below it, and is hidden if all spots are taken.
    const shown: [HTMLElement, number, number, number][] = [];
    for (const tag of tags) {
      const at = property.tenants![Number(tag.dataset.tenant)].at;
      point.set(...at);
      const distance = point.distanceTo(eye);
      point.project(camera);
      tag.hidden = !!flight || distance > (walk ? 48 : 250) || point.z > 1 || point.z < 0 || Math.abs(point.x) > 0.96 || Math.abs(point.y) > 0.8;
      if (!tag.hidden) shown.push([tag, distance, ((point.x + 1) * width) / 2, ((1 - point.y) * height) / 2]);
    }
    // The tenant being visited is placed first so its name always shows.
    const chosen = (tag: HTMLElement) => Number(tag.dataset.tenant) === tenant;
    shown.sort((a, b) => Number(chosen(b[0])) - Number(chosen(a[0])) || a[1] - b[1]);
    for (const [tag, distance, x, y] of shown) {
      if (tag.hasAttribute("data-active") !== chosen(tag)) {
        tag.toggleAttribute("data-active", chosen(tag));
        tagSize.delete(tag);
      }
      const [w, h] = measure(tag);
      const spot = [0, 1, -1, 2]
        .map((step) => ({ x: x - w / 2, y: y - h - step * (h + 3), w, h }))
        .find((r) => !placed.some((o) => r.x < o.x + o.w + 4 && o.x < r.x + r.w + 4 && r.y < o.y + o.h + 2 && o.y < r.y + r.h + 2));
      tag.hidden = !spot;
      if (!spot) continue;
      placed.push(spot);
      tag.style.left = spot.x + "px";
      tag.style.top = spot.y + "px";
      tag.style.zIndex = String(1000 - Math.round(distance));
    }
    if (flight || journey) invalidate();
  }
  function invalidate() {
    if (!frame && !signal.aborted)
      frame = requestAnimationFrame((time) => {
        try {
          draw(time);
        } catch (error) {
          console.error("Tour rendering failed", error);
          hooks.lost();
        }
      });
  }
  function resize() {
    width = el.clientWidth || 1;
    height = el.clientHeight || 1;
    tagSize.clear();
    camera.aspect = width / height;
    renderer.setSize(width, height);
    if (!free && !journey) go(index, true);
    invalidate();
  }
  function preset(value: Quality) {
    const [dpr, shadow] = presets[value];
    mirrorSize = { Mobile: 384, Balanced: 512, High: 832, Ultra: 1280 }[value];
    ratio = Math.min(window.devicePixelRatio, dpr);
    renderer.setPixelRatio(ratio);
    sun.shadow.mapSize.setScalar(Math.min(shadow, renderer.capabilities.maxTextureSize));
    renderer.shadowMap.needsUpdate = true;
    invalidate();
  }
  function mood(value: Mood) {
    const late = value === "Evening",
      day = value === "Day";
    sun.intensity = day ? 3.6 : late ? 0.25 : 5.35;
    sun.position.set(...property.sun);
    if (day) sun.position.y *= 2.6;
    sun.position.add(sun.target.position);
    fill.intensity = late ? 0.47 : day ? 1.4 : 0.87;
    fill.color.setHex(late ? 0x8195ca : 0xc6deff);
    scene.environmentIntensity = late ? 0.095 : 0.33;
    fog.color.setHex(late ? 0x465370 : 0xe0e4ec);
    site.sky.color.setHex(late ? 0x576891 : 0xffffff);
    site.skyline.color.copy(site.sky.color);
    site.glass.forEach((mat) => {
      mat.emissiveIntensity = late ? 1.18 : 0;
      mat.envMapIntensity = late ? 0.18 : 0.94;
    });
    finishes.forEach((mat) => (mat.envMapIntensity = late ? 0.26 : 1.6));
    site.lamps.emissiveIntensity = late ? 4 : 0;
    site.spill.visible = late;
    renderer.shadowMap.needsUpdate = true;
    invalidate();
  }
  // Cross-fade distant ground viewpoints while keeping the destination
  // interactive. Snapshot once, then let the compositor fade the previous frame.
  let overlay: HTMLCanvasElement | undefined;
  function clearOverlay() {
    overlay?.remove();
    overlay = undefined;
  }
  cleanup.push(clearOverlay);
  function dissolve() {
    const layer = document.createElement("canvas");
    layer.width = canvas.width;
    layer.height = canvas.height;
    const copy = layer.getContext("2d");
    if (!copy) return;
    renderer.render(scene, camera);
    copy.drawImage(canvas, 0, 0);
    layer.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
    layer.ariaHidden = "true";
    el.append(layer);
    overlay = layer;
    const fade = layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 390, easing: "ease-in-out", fill: "forwards" });
    fade.onfinish = () => {
      if (overlay === layer) clearOverlay();
    };
  }
  function walkTo(id: number) {
    const v = property.views[id];
    if (!walk || media.matches || !v.walk) {
      go(id, media.matches);
      return;
    }
    if (flight) go(index, true);
    walking.clear();
    clearOverlay();
    const waypoints = property.route ?? [];
    const points = planWalk(new T.Vector2(eye.x, eye.z), new T.Vector2(v.eye[0], v.eye[2]), waypoints, bound, site.walls);
    if (!points) {
      hooks.route("blocked");
      return;
    }
    const advance = followWalk(points, eye, aim, v);
    const startFov = camera.fov;
    const endFov = v.fov + 19 * clamp((1.4 - camera.aspect) / 0.85, 0, 1);
    free = true;
    hooks.free(true);
    hooks.route(v.name);
    let previous = performance.now(),
      elapsed = 0;
    journey = (now) => {
      const dt = clamp((now - previous) / 1000, 0, 0.06);
      elapsed += dt;
      previous = now;
      const { done, progress } = advance(dt, slowPace);
      const travelFov = Math.max(startFov, endFov, 67);
      camera.fov = lerp(lerp(startFov, travelFov, T.MathUtils.smoothstep(elapsed, 0, 1)), endFov, T.MathUtils.smoothstep(progress, 0.86, 1));
      el.parentElement?.style.setProperty("--walk-progress", String(progress));
      if (done) go(id, true);
    };
    invalidate();
  }
  function go(id: number, instant = false, intro = false) {
    clearOverlay();
    walking.clear();
    const v = property.views[id];
    index = id;
    free = false;
    const target = new T.Vector3(...v.aim);
    const dest = new T.Vector3(...v.eye);
    const portrait = clamp((1.4 - camera.aspect) / 0.85, 0, 1);
    if (v.wide) {
      // Rotate the long frontage up the screen on phones.
      const portrait = camera.aspect < 1;
      const tangent = Math.tan(T.MathUtils.degToRad(v.fov) / 2);
      const extent = portrait ? Math.max(273, 115 / camera.aspect) : Math.max(151, 279 / camera.aspect);
      dest.y = extent / tangent;
      dest.z = target.z + (portrait ? 0 : dest.y * 0.53);
      if (portrait) dest.x += dest.y * 0.12;
    }
    if (v.frontAerial) {
      dest.y += portrait * 59;
      dest.z += portrait * 16;
      dest.x -= (dest.x - (v.origin ?? 0)) * portrait * 0.73;
    }
    if (v.plan) {
      target.z = dest.z;
      // Fit the full frontage even on a narrow phone.
      const halfSpan = (v.span ?? bound.x1 - bound.x0) / 2;
      const vfov = T.MathUtils.degToRad(v.fov + portrait * 23);
      dest.y = Math.max(dest.y, halfSpan / (Math.max(0.3, camera.aspect) * Math.tan(vfov / 2)));
      dest.z += 0.02;
    }
    if (v.portraitAim) target.lerp(new T.Vector3(...v.portraitAim), portrait);
    const fov = v.fov + portrait * (v.walk ? 19 : v.plan ? 23 : 32);
    const from = eye.clone(),
      focus = aim.clone(),
      initial = camera.fov;
    const path = intro
      ? new T.CatmullRomCurve3(
          property.intro.map((p, i) => {
            const pt = new T.Vector3(...p);
            pt.y += portrait * 59;
            pt.z += portrait * 16;
            pt.x *= 1 - portrait * 0.73;
            return i === property.intro.length - 1 ? dest : pt;
          }),
        )
      : null;
    // Delay lateral travel on obstructed paths. Raise the camera before
    // it crosses a footprint and settle only after clearing the last one.
    const low = Math.min(from.y, dest.y) < 12;
    const ray = new T.Ray(from, dest.clone().sub(from).normalize());
    const crossing =
      low &&
      site.walls.some((w) => {
        const box = new T.Box3(new T.Vector3(w.x0, 0, w.z0), new T.Vector3(w.x1, 12, w.z1));
        const hit = ray.intersectBox(box, new T.Vector3());
        return hit && hit.distanceTo(from) < dest.distanceTo(from);
      });
    const onFoot = walk && v.walk && from.y < 3;
    const distance = from.distanceTo(dest);
    const jump = onFoot && (crossing || distance > 14);
    const duration = intro ? 7800 : onFoot ? Math.min(1300, 450 + distance * 78) : crossing ? 3100 : 2100;
    let start = -1;
    walk = !!v.walk;
    const finish = () => {
      flight = null;
      eye.copy(dest);
      aim.copy(target);
      camera.fov = fov;
      hooks.view(id, false);
    };
    if (instant || media.matches) finish();
    else if (jump) {
      dissolve();
      finish();
    } else {
      hooks.view(id, intro);
      flight = (time) => {
        if (start === -1) start = time;
        const t = clamp((time - start) / duration, 0, 1);
        const k = t * t * (3 - 2 * t);
        if (path) {
          path.getPointAt(k, eye);
          aim.copy(target);
          camera.fov = fov + 6 * (1 - k);
        } else {
          const travel = crossing ? T.MathUtils.smoothstep(t, from.y < 12 ? 0.23 : 0, dest.y < 12 ? 0.77 : 1) : k;
          eye.lerpVectors(from, dest, travel);
          if (crossing) {
            const up = T.MathUtils.smoothstep(t, 0, 0.32);
            const down = T.MathUtils.smoothstep(t, 0.68, 1);
            const safe = lerp(lerp(from.y, Math.max(14, from.y), up), Math.max(14, dest.y), travel);
            eye.y = lerp(safe, dest.y, down);
          }
          aim.lerpVectors(focus, target, travel);
          camera.fov = lerp(initial, fov, k);
        }
        if (t === 1) finish();
      };
    }
    invalidate();
  }
  /** Scroll-driven camera (home page): progress 0–1 along the flight path. */
  function fly(progress: number) {
    flight = null;
    walk = false;
    free = true;
    camera.fov = flightAt(progress, eye, aim, clamp((1.4 - camera.aspect) / 0.85, 0, 1));
    invalidate();
  }
  function interrupt() {
    stopWalk();
    if (free) return;
    clearOverlay();
    if (flight && walk) {
      // If a visitor starts walking during descent, finish at the safe landing.
      go(index, true);
    } else if (flight) {
      walk = false;
      eye.y = Math.max(12.5, eye.y);
    }
    free = true;
    flight = null;
    hooks.free(walk);
  }
  function translate(right: number, forward: number) {
    direction.subVectors(aim, eye).setY(0).normalize();
    const dx = right * -direction.z + forward * direction.x,
      dz = right * direction.x + forward * direction.z;
    if (walk) {
      walking.step(clamp(right, -0.65, 0.65), clamp(forward, -0.65, 0.65));
    } else {
      const x = clamp(aim.x + dx, bound.x0, bound.x1) - aim.x,
        z = clamp(aim.z + dz, bound.z0, bound.z1) - aim.z;
      aim.x += x;
      aim.z += z;
      eye.x += x;
      eye.z += z;
    }
  }
  function input(dx: number, dy: number, scale = 1, pan = false) {
    interrupt();
    if (pan) translate(dx, dy);
    else if (walk) {
      if (dx || dy) walking.pan(dx, dy);
      if (scale !== 1) walking.wheel(clamp(5 * (1 - scale), -0.58, 0.58));
    } else {
      turn.setFromVector3(direction.subVectors(eye, aim));
      turn.theta -= dx;
      turn.phi = clamp(turn.phi - dy, 0.001, 1.48);
      turn.radius = clamp(turn.radius * scale, 13, property.views[index].plan || property.views[index].wide ? 720 : 285);
      eye.setFromSpherical(turn).add(aim);
      eye.y = Math.max(eye.y, 12.5);
    }
    if (!walk) {
      direction.copy(eye);
      direction.y = 0;
      direction.x -= centre;
      direction.z += 30;
      const radius = Math.max(125, (bound.x1 - bound.x0) / 2 + 59);
      if (direction.length() > radius) {
        direction.setLength(radius);
        eye.x = direction.x + centre;
        eye.z = direction.z - 30;
      }
    }
    invalidate();
  }
  canvas.tabIndex = 0;
  canvas.setAttribute(
    "aria-label",
    "Interactive plaza. Drag to look around. In Walk, tap clear ground or use up and down to walk, left and right to turn. In Aerial, plus and minus zoom, W A S D move, Home resets.",
  );
  canvas.style.touchAction = "none";
  canvas.addEventListener("contextmenu", (e) => e.preventDefault(), { signal });
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      canvas.focus({ preventScroll: true });
      canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, new T.Vector2(e.clientX, e.clientY));
      if (!walk || flight) interrupt();
    },
    { signal },
  );
  canvas.addEventListener("lostpointercapture", (e) => pointers.delete(e.pointerId), { signal });
  canvas.addEventListener(
    "pointermove",
    (e) => {
      const prev = pointers.get(e.pointerId);
      if (!prev) return;
      const pos = new T.Vector2(e.clientX, e.clientY),
        dx = pos.x - prev.x,
        dy = pos.y - prev.y;
      const other = [...pointers.values()].find((p) => p !== prev);
      if (other) {
        input(0, 0, prev.distanceTo(other) / Math.max(1, pos.distanceTo(other)));
        input(-dx * 0.025, dy * 0.025, 1, true);
      } else if (e.buttons === 2 || e.shiftKey) input(-dx * 0.025, dy * 0.025, 1, true);
      else if (walk) {
        const radians = (2 * Math.tan(T.MathUtils.degToRad(camera.fov / 2))) / height;
        input(dx * radians, dy * radians);
      } else input(dx * 0.004, dy * 0.004);
      prev.copy(pos);
    },
    { signal },
  );
  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      input(0, 0, Math.exp(clamp(e.deltaY * 0.0015, -0.25, 0.25)));
    },
    { passive: false, signal },
  );
  canvas.addEventListener(
    "keydown",
    (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toLowerCase();
      const actions: Record<string, () => void> = {
        home: () => go(0),
        arrowleft: () => input(-0.09, 0),
        arrowright: () => input(0.09, 0),
        arrowup: () => input(0, 0.07),
        arrowdown: () => input(0, -0.07),
        "+": () => input(0, 0, 0.9),
        "=": () => input(0, 0, 0.9),
        "-": () => input(0, 0, 1.1),
        a: () => input(-0.55, 0, 1, true),
        d: () => input(0.55, 0, 1, true),
        w: () => input(0, 0.55, 1, true),
        s: () => input(0, -0.55, 1, true),
      };
      if (Object.hasOwn(actions, key)) {
        e.preventDefault();
        actions[key]();
      }
    },
    { signal },
  );
  canvas.addEventListener("webglcontextlost", hooks.lost, { signal });
  media.addEventListener(
    "change",
    () => {
      if (media.matches) {
        clearOverlay();
        walking.clear();
        if (flight) go(index, true);
      }
    },
    { signal },
  );
  preset(quality);
  resize();
  cancelAnimationFrame(frame);
  draw(performance.now());
  const observer = new ResizeObserver(() => {
    if (width !== el.clientWidth || height !== el.clientHeight) resize();
  });
  cleanup.push(() => observer.disconnect());
  observer.observe(el);
  return {
    go,
    fly,
    walkTo,
    redraw: invalidate,
    stopWalk,
    pace: (slow: boolean) => {
      slowPace = slow;
    },
    walking,
    input,
    preset,
    mood,
    quality,
  };
}
function disposeSite(site: Site) {
  const resources = new Set<T.BufferGeometry | T.Material | T.Texture>();
  site.root.traverse((node) => {
    if (node instanceof T.Mesh) {
      resources.add(node.geometry);
      resources.add(node.material);
      for (const value of Object.values(node.material)) if (value instanceof T.Texture) resources.add(value);
    }
  });
  resources.forEach((resource) => resource.dispose());
}
const presets = { Mobile: [1, 1024], Balanced: [1.2, 1536], High: [1.6, 2048], Ultra: [2, 4096] };
export type Quality = keyof typeof presets;
export type Mood = "Day" | "Afternoon" | "Evening";
type Hooks = {
  route: (name: string | null) => void;
  area: (name: string) => void;
  view: (index: number, intro: boolean) => void;
  free: (walk: boolean) => void;
  lost: () => void;
};
export type Tour = Awaited<ReturnType<typeof mountTour>>;
