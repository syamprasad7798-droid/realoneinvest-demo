/**
 * Browser 3D tour engine: a "dollhouse" overview (orbit) and a first-person walk mode
 * (drag to look, WASD / arrows / on-screen joystick to move, click the ground to walk there),
 * a mini-map, and day / sunset / night lighting. Site geometry comes from a builder (BuiltSite).
 */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Sky } from "three/examples/jsm/objects/Sky.js";
import type { BuiltSite, Rect } from "./site-types";

export type Mood = "day" | "sunset" | "night";
export type Mode = "overview" | "walk";

export type TourEvents = { onMode?: (m: Mode) => void };

const EYE = 1.7;

export function mountTour(container: HTMLElement, build: () => BuiltSite, events: TourEvents = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.touchAction = "none";
  renderer.domElement.style.cursor = "grab";
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xd6dde2, 550, 1900);
  const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.4, 5000);

  const site = build();
  scene.add(site.root);

  // ---------- sky and light ----------
  const sky = new Sky();
  sky.scale.setScalar(4500);
  scene.add(sky);
  const su = sky.material.uniforms;
  su.mieCoefficient.value = 0.005;
  su.mieDirectionalG.value = 0.8;
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envRT: THREE.WebGLRenderTarget | null = null;

  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  const sc = sun.shadow.camera;
  sc.left = -170;
  sc.right = 170;
  sc.top = 150;
  sc.bottom = -150;
  sc.near = 10;
  sc.far = 900;
  sun.shadow.bias = -0.0003;
  sun.shadow.normalBias = 0.4;
  sun.target.position.set(0, 0, 40);
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xe3eeff, 0x5d5a4c, 0.5);
  scene.add(hemi);

  const starPos: number[] = [];
  for (let i = 0; i < 1600; i++) {
    const v = new THREE.Vector3().setFromSphericalCoords(2200, Math.acos(Math.random() * 0.95), Math.random() * Math.PI * 2);
    starPos.push(v.x, v.y, v.z);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.Float32BufferAttribute(starPos, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.8, sizeAttenuation: false, fog: false }));
  scene.add(stars);

  function setMood(m: Mood) {
    const elev = m === "day" ? 48 : m === "sunset" ? 4 : -8;
    const azim = m === "day" ? 200 : 255;
    const dir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - elev), THREE.MathUtils.degToRad(azim));
    su.sunPosition.value.copy(dir);
    su.turbidity.value = m === "sunset" ? 8 : 4;
    su.rayleigh.value = m === "sunset" ? 2.8 : m === "night" ? 0.3 : 1.2;
    sun.position.copy(dir).multiplyScalar(500).add(sun.target.position);
    sun.color.set(m === "sunset" ? 0xffa86a : m === "night" ? 0x9db2e0 : 0xfff6ea);
    sun.intensity = m === "day" ? 3.2 : m === "sunset" ? 2.2 : 0.18;
    hemi.intensity = m === "night" ? 0.25 : m === "sunset" ? 0.5 : 0.75;
    renderer.toneMappingExposure = m === "night" ? 0.95 : m === "sunset" ? 0.75 : 0.72;
    scene.fog!.color.set(m === "night" ? 0x0c1525 : m === "sunset" ? 0xe3ad86 : 0xd6dde2);
    sky.visible = m !== "night";
    stars.visible = m === "night";
    scene.background = m === "night" ? new THREE.Color(0x0c1525) : null;
    for (const g of site.nightGlow) g.mat.emissiveIntensity = m === "night" ? g.night : m === "sunset" ? g.dusk : 0;
    for (const p of site.lightPools) p.visible = m === "night";
    envRT?.dispose();
    const envScene = new THREE.Scene();
    if (m === "night") envScene.background = new THREE.Color(0x15203a);
    else envScene.add(sky.clone());
    envRT = pmrem.fromScene(envScene);
    scene.environment = envRT.texture;
    scene.environmentIntensity = m === "night" ? 0.3 : m === "sunset" ? 0.22 : 0.14;
  }

  // ---------- controls ----------
  const orbit = new OrbitControls(camera, renderer.domElement);
  orbit.enableDamping = true;
  orbit.dampingFactor = 0.07;
  orbit.maxPolarAngle = Math.PI / 2 - 0.08;
  orbit.minDistance = 25;
  orbit.maxDistance = 500;
  orbit.target.set(...site.overview.target);
  camera.position.set(...site.overview.pos);
  orbit.autoRotate = true;
  orbit.autoRotateSpeed = 0.3;
  orbit.addEventListener("start", () => (orbit.autoRotate = false));

  let mode: Mode = "overview";
  let yaw = 0;
  let pitch = 0;
  const pos = new THREE.Vector3();
  const keys = new Set<string>();
  const stick = { x: 0, y: 0 };
  let walkTarget: THREE.Vector3 | null = null;
  let fly: { from: THREE.Vector3; to: THREE.Vector3; qFrom: THREE.Quaternion; qTo: THREE.Quaternion; t0: number; dur: number; then?: () => void } | null = null;

  const blocked = (x: number, z: number, r: Rect[] = site.colliders) => r.some((c) => x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1);
  const clampBounds = (v: THREE.Vector3) => {
    const b = site.walkBounds;
    v.x = THREE.MathUtils.clamp(v.x, b.x0, b.x1);
    v.z = THREE.MathUtils.clamp(v.z, b.z0, b.z1);
    return v;
  };
  /** Nudge a point out of any building, toward the street side. */
  const freeSpot = (x: number, z: number) => {
    const c = site.colliders.find((r) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1);
    if (!c) return new THREE.Vector3(x, EYE, z);
    return new THREE.Vector3(x, EYE, c.z0 - 1.5);
  };

  function lookQuat(from: THREE.Vector3, lx: number, lz: number) {
    const m = new THREE.Matrix4().lookAt(from, new THREE.Vector3(lx, EYE, lz), new THREE.Vector3(0, 1, 0));
    return new THREE.Quaternion().setFromRotationMatrix(m);
  }

  function enterWalk(x = site.spawn.x, z = site.spawn.z, lookX = site.spawn.lookX, lookZ = site.spawn.lookZ) {
    const to = freeSpot(x, z);
    const qTo = lookQuat(to, lookX, lookZ);
    orbit.enabled = false;
    orbit.autoRotate = false;
    fly = {
      from: camera.position.clone(),
      to,
      qFrom: camera.quaternion.clone(),
      qTo,
      t0: performance.now(),
      dur: 1800,
      then: () => {
        const e = new THREE.Euler().setFromQuaternion(qTo, "YXZ");
        yaw = e.y;
        pitch = e.x;
        pos.copy(to);
        mode = "walk";
        renderer.domElement.style.cursor = "crosshair";
        events.onMode?.("walk");
      },
    };
  }

  function enterOverview() {
    mode = "overview";
    walkTarget = null;
    const to = new THREE.Vector3(...site.overview.pos);
    const tgt = new THREE.Vector3(...site.overview.target);
    const m = new THREE.Matrix4().lookAt(to, tgt, new THREE.Vector3(0, 1, 0));
    fly = {
      from: camera.position.clone(),
      to,
      qFrom: camera.quaternion.clone(),
      qTo: new THREE.Quaternion().setFromRotationMatrix(m),
      t0: performance.now(),
      dur: 1600,
      then: () => {
        orbit.target.copy(tgt);
        orbit.enabled = true;
        renderer.domElement.style.cursor = "grab";
        events.onMode?.("overview");
      },
    };
  }

  // Pointer: drag to look (walk) / orbit (overview); a click without dragging walks to the ground point.
  const ray = new THREE.Raycaster();
  let down: { x: number; y: number; yaw: number; pitch: number } | null = null;
  let dragged = false;
  const el = renderer.domElement;
  const groundPoint = (cx: number, cy: number) => {
    const r = el.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), camera);
    const hit = ray.intersectObject(site.floor, false)[0];
    return hit?.point;
  };
  el.addEventListener("pointerdown", (e) => {
    down = { x: e.clientX, y: e.clientY, yaw, pitch };
    dragged = false;
    if (mode === "walk") el.setPointerCapture(e.pointerId);
  });
  el.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - down.x;
    const dy = e.clientY - down.y;
    if (Math.hypot(dx, dy) > 5) dragged = true;
    if (mode === "walk" && dragged) {
      yaw = down.yaw + dx * 0.0042;
      pitch = THREE.MathUtils.clamp(down.pitch + dy * 0.0036, -1.2, 1.2);
    }
  });
  el.addEventListener("pointerup", (e) => {
    const wasDrag = dragged;
    down = null;
    if (wasDrag || fly) return;
    const p = groundPoint(e.clientX, e.clientY);
    if (!p) return;
    if (mode === "overview") {
      const c = new THREE.Vector3(...site.overview.target);
      enterWalk(p.x, p.z, c.x, c.z);
    } else {
      walkTarget = clampBounds(freeSpot(p.x, p.z));
    }
  });
  const onKey = (e: KeyboardEvent, on: boolean) => {
    if (mode !== "walk") return;
    const k = e.key.toLowerCase();
    if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright", "shift"].includes(k)) {
      if (on) keys.add(k);
      else keys.delete(k);
      if (k.startsWith("arrow")) e.preventDefault();
      walkTarget = null;
    }
  };
  const kd = (e: KeyboardEvent) => onKey(e, true);
  const ku = (e: KeyboardEvent) => onKey(e, false);
  window.addEventListener("keydown", kd);
  window.addEventListener("keyup", ku);

  // ---------- mini-map ----------
  const mb = site.walkBounds;
  function drawMap(ctx: CanvasRenderingContext2D, w: number, h: number) {
    const s = Math.min(w / (mb.x1 - mb.x0), h / (mb.z1 - mb.z0));
    const ox = (w - (mb.x1 - mb.x0) * s) / 2;
    const oy = (h - (mb.z1 - mb.z0) * s) / 2;
    // North-up: the street (low z) at the bottom.
    const X = (x: number) => ox + (x - mb.x0) * s;
    const Y = (z: number) => h - (oy + (z - mb.z0) * s);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(10,51,46,0.82)";
    ctx.fillRect(0, 0, w, h);
    const fills: Record<string, string> = {
      road: "#3a3d40",
      parking: "#6d746f",
      walk: "#a9aea8",
      green: "#4f6b3a",
      paseo: "#a0624f",
      building: "#f1ead9",
    };
    for (const k of ["road", "parking", "walk", "green", "paseo", "building"] as const) {
      ctx.fillStyle = fills[k];
      for (const r of site.map.filter((m) => m.kind === k)) ctx.fillRect(X(r.x0), Y(r.z1), (r.x1 - r.x0) * s, (r.z1 - r.z0) * s);
    }
    const p = mode === "walk" ? pos : camera.position;
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    const ang = Math.atan2(-dir.z, dir.x);
    const px = X(THREE.MathUtils.clamp(p.x, mb.x0, mb.x1));
    const py = Y(THREE.MathUtils.clamp(p.z, mb.z0, mb.z1));
    ctx.fillStyle = "rgba(255,177,94,0.35)";
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.arc(px, py, 26, ang - 0.55, ang + 0.55);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#fb8500";
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    return { X, Y, s, ox, oy };
  }
  function mapClick(u: number, v: number, w: number, h: number) {
    const s = Math.min(w / (mb.x1 - mb.x0), h / (mb.z1 - mb.z0));
    const ox = (w - (mb.x1 - mb.x0) * s) / 2;
    const oy = (h - (mb.z1 - mb.z0) * s) / 2;
    const x = mb.x0 + (u - ox) / s;
    const z = mb.z0 + (h - v - oy) / s;
    if (mode === "overview") enterWalk(x, z, x, z + 20);
    else walkTarget = clampBounds(freeSpot(x, z));
  }

  // ---------- loop ----------
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = container;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  let visible = true;
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(container);

  let last = performance.now();
  let raf = 0;
  const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
  const tick = (t: number) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    if (!visible) return;
    if (fly) {
      const k = Math.min(1, (t - fly.t0) / fly.dur);
      const e = ease(k);
      // Arc through the air so the move reads as a "drop in".
      camera.position.lerpVectors(fly.from, fly.to, e);
      camera.position.y += Math.sin(Math.PI * e) * 10 * (fly.from.y > fly.to.y ? 0.2 : 1);
      camera.quaternion.slerpQuaternions(fly.qFrom, fly.qTo, e);
      if (k === 1) {
        const then = fly.then;
        fly = null;
        then?.();
      }
    } else if (mode === "walk") {
      const run = keys.has("shift") ? 2.2 : 1;
      const speed = 4.2 * run;
      const fwd = (keys.has("w") || keys.has("arrowup") ? 1 : 0) - (keys.has("s") || keys.has("arrowdown") ? 1 : 0) + -stick.y;
      const side = (keys.has("d") ? 1 : 0) - (keys.has("a") ? 1 : 0) + stick.x;
      const turn = (keys.has("arrowleft") ? 1 : 0) - (keys.has("arrowright") ? 1 : 0);
      yaw += turn * dt * 1.6;
      const mv = new THREE.Vector3();
      if (fwd || side) {
        mv.set(-Math.sin(yaw) * fwd + Math.cos(yaw) * side, 0, -Math.cos(yaw) * fwd - Math.sin(yaw) * side);
        if (mv.lengthSq() > 1) mv.normalize();
        mv.multiplyScalar(speed * dt);
      } else if (walkTarget) {
        const d = new THREE.Vector3(walkTarget.x - pos.x, 0, walkTarget.z - pos.z);
        const dist = d.length();
        if (dist < 0.3) walkTarget = null;
        else {
          mv.copy(d.normalize().multiplyScalar(Math.min(dist, 7 * dt)));
          // Turn gently toward the direction of travel.
          const want = Math.atan2(-d.x, -d.z);
          let diff = want - yaw;
          diff = Math.atan2(Math.sin(diff), Math.cos(diff));
          yaw += diff * Math.min(1, dt * 3);
        }
      }
      if (mv.lengthSq()) {
        const nx = pos.x + mv.x;
        const nz = pos.z + mv.z;
        if (!blocked(nx, pos.z)) pos.x = nx;
        if (!blocked(pos.x, nz)) pos.z = nz;
        if (blocked(nx, nz) && walkTarget) walkTarget = null;
        clampBounds(pos);
      }
      camera.position.set(pos.x, EYE + Math.sin(t / 160) * (mv.lengthSq() ? 0.03 : 0), pos.z);
      camera.quaternion.setFromEuler(new THREE.Euler(pitch, yaw, 0, "YXZ"));
    } else {
      orbit.update();
    }
    renderer.render(scene, camera);
  };

  setMood("day");
  raf = requestAnimationFrame(tick);

  return {
    setMood,
    enterWalk: () => enterWalk(),
    enterOverview,
    setStick: (x: number, y: number) => {
      stick.x = x;
      stick.y = y;
      if (x || y) walkTarget = null;
    },
    drawMap,
    mapClick,
    getMode: () => mode,
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("keydown", kd);
      window.removeEventListener("keyup", ku);
      orbit.dispose();
      envRT?.dispose();
      pmrem.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
        mats.forEach((mat) => {
          (mat as THREE.MeshStandardMaterial).map?.dispose();
          mat.dispose();
        });
      });
      renderer.dispose();
      el.remove();
    },
  };
}

export type Tour = ReturnType<typeof mountTour>;
