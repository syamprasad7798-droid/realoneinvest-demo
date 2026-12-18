import * as T from "three";
import type { Rect } from "./site-types";

export type Move = "forward" | "back" | "left" | "right";
const keys: Record<string, Move> = { w: "forward", s: "back", a: "left", d: "right", arrowup: "forward", arrowdown: "back" };
const { clamp } = T.MathUtils;

function groundMarker() {
  const marker = new T.Group();
  const arrow = new T.Shape();
  arrow.moveTo(-0.4, -0.24);
  for (const [x, y] of [
    [0, 0.31],
    [0.4, -0.24],
    [0.4, -0.51],
    [0, 0.005],
    [-0.4, -0.51],
  ])
    arrow.lineTo(x, y);
  arrow.closePath();
  const shadow = new T.MeshBasicMaterial({ color: 0x092220, transparent: true, opacity: 0.51, depthWrite: false });
  const white = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.94, depthWrite: false, toneMapped: false });
  const base = new T.Mesh(new T.CircleGeometry(0.59, 48), shadow);
  const tip = new T.Mesh(new T.ShapeGeometry(arrow), white);
  base.rotation.x = tip.rotation.x = -Math.PI / 2;
  tip.position.y = 0.008;
  tip.position.z = -0.09;
  tip.renderOrder = 2;
  base.renderOrder = 1;
  marker.add(base, tip);
  marker.visible = false;
  // Exclude navigation graphics from mirrors.
  tip.layers.set(1);
  base.layers.set(1);
  return {
    marker,
    white,
    shadow,
    dispose() {
      base.geometry.dispose();
      tip.geometry.dispose();
      shadow.dispose();
      white.dispose();
    },
  };
}

/** Only request frames while moving. Inputs share the same world-space collision rules. */
export function walkingControls(
  canvas: HTMLCanvasElement,
  camera: T.PerspectiveCamera,
  aim: T.Vector3,
  scene: T.Scene,
  bounds: Rect,
  walls: Rect[],
  signal: AbortSignal,
  active: () => boolean,
  takeOver: () => void,
  redraw: () => void,
  stopRoute?: () => void,
) {
  const eye = camera.position,
    forward = new T.Vector3(),
    delta = new T.Vector3(),
    start = new T.Vector3(),
    target = new T.Vector3();
  const plane = new T.Plane(new T.Vector3(0, 1, 0), -0.21),
    ray = new T.Raycaster();
  const marker = groundMarker();
  const { marker: mark } = marker;
  scene.add(mark);
  camera.layers.enable(1);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const held = new Map<Move, number>();
  const speed = new T.Vector2(),
    desired = new T.Vector2(),
    nudge = new T.Vector2();
  const angles = new T.Spherical(),
    turn = new T.Vector2();
  const turns = new Set<string>();
  let moving = false,
    elapsed = 0,
    duration = 0,
    last = 0,
    hover = false;
  let tap: T.Vector2 | null = null;
  const cursor = new T.Vector2();
  function clear() {
    stopRoute?.();
    held.clear();
    turns.clear();
    turn.set(0, 0);
    speed.set(0, 0);
    nudge.set(0, 0);
    moving = hover = false;
    last = 0;
    tap = null;
    if (mark.visible) {
      mark.visible = false;
      redraw();
    }
  }
  function blocked(x: number, z: number) {
    return x < bounds.x0 || x > bounds.x1 || z < bounds.z0 || z > bounds.z1 || walls.some((w) => x > w.x0 && x < w.x1 && z > w.z0 && z < w.z1);
  }
  function clearLine(dx: number, dz: number) {
    const divisions = Math.ceil(Math.hypot(dx, dz) / 0.12);
    for (let i = 1; i <= divisions; i++) if (blocked(eye.x + (dx * i) / divisions, eye.z + (dz * i) / divisions)) return false;
    return true;
  }
  function shift(dx: number, dz: number) {
    if (blocked(eye.x + dx, eye.z + dz)) {
      if (!blocked(eye.x + dx, eye.z)) dz = 0;
      else if (!blocked(eye.x, eye.z + dz)) dx = 0;
      else return;
    }
    eye.x += dx;
    eye.z += dz;
    aim.x += dx;
    aim.z += dz;
  }
  function step(right: number, ahead: number) {
    forward.subVectors(aim, eye).setY(0).normalize();
    const n = Math.max(1, Math.ceil(Math.hypot(right, ahead) / 0.12));
    for (let i = 0; i < n; i++) shift((-forward.z * right + forward.x * ahead) / n, (forward.x * right + forward.z * ahead) / n);
  }
  function press(move: Move) {
    if (!active() || held.has(move)) return;
    takeOver();
    moving = hover = false;
    held.set(move, 0);
    if (held.size === 1) last = performance.now();
    redraw();
  }
  function release(move: Move) {
    const distance = held.get(move);
    if (distance === undefined) return;
    held.delete(move);
    // Spread the remainder of a tap over a few frames, including a tap
    // that began and ended between two animation callbacks.
    const amount = Math.max(0, 0.38 - distance);
    if (amount && active()) {
      const x = move === "right" ? amount : move === "left" ? -amount : 0;
      const z = move === "forward" ? amount : move === "back" ? -amount : 0;
      if (reduced.matches) step(x, z);
      else nudge.add(desired.set(x, z));
      redraw();
    }
  }
  function rotate(yaw: number, pitch: number) {
    angles.setFromVector3(delta.subVectors(aim, eye));
    angles.theta += yaw;
    angles.phi = clamp(angles.phi - pitch, 0.26, 2.75);
    aim.setFromSpherical(angles).add(eye);
  }
  function pan(yaw: number, pitch: number) {
    hover = false;
    if (reduced.matches) rotate(yaw, pitch);
    else turn.add(desired.set(yaw, pitch));
    redraw();
  }
  function wheel(metres: number) {
    moving = hover = false;
    if (reduced.matches) step(0, metres);
    else nudge.y = clamp(nudge.y + metres, -1.75, 1.75);
    redraw();
  }
  function place(dx: number, dz: number) {
    const scale = clamp(Math.hypot(dx, dz) * 0.132, 0.48, 2);
    mark.position.set(eye.x + dx, 0.21, eye.z + dz);
    mark.rotation.y = Math.atan2(-dx, -dz);
    mark.scale.set(scale, 1, scale * 1.25);
    mark.visible = true;
  }
  function tick(now: number) {
    mark.visible = false;
    if (!active()) return;
    const dt = last ? clamp((now - last) / 1000, 0, 0.05) : 1 / 60;
    last = now;
    if (turns.size) {
      redraw();
      turn.x += (+turns.has("arrowleft") - +turns.has("arrowright")) * dt * 1.42;
    }

    if (turn.lengthSq() > 1e-9) {
      const gain = reduced.matches ? 1 : 1 - Math.exp(-dt * 29);
      rotate(turn.x * gain, turn.y * gain);
      turn.multiplyScalar(1 - gain);
      redraw();
    }
    const steering = held.size || speed.lengthSq() > 1e-5 || nudge.lengthSq() > 1e-7;
    if (steering) {
      const x = +held.has("right") - +held.has("left"),
        y = +held.has("forward") - +held.has("back");
      desired.set(x, y).normalize().multiplyScalar(2.22);
      speed.lerp(desired, reduced.matches ? 1 : 1 - Math.exp(-dt * (held.size ? 11 : 17)));
      const gain = 1 - Math.exp(-dt * 16);
      held.forEach((d, key) => held.set(key, d + dt * Math.abs(key === "left" || key === "right" ? speed.x : speed.y)));
      step(dt * speed.x + nudge.x * gain, dt * speed.y + nudge.y * gain);
      nudge.multiplyScalar(1 - gain);
      redraw();
    } else if (moving) {
      elapsed += dt;
      const t = clamp(elapsed / duration, 0, 1);
      // Ease both ends without a long, slow tail at the destination.
      const u = t * t * (3 - 2 * t);
      delta.lerpVectors(start, target, u).sub(eye);
      shift(delta.x, delta.z);
      moving = t < 1;
      if (t < 0.72) {
        place(target.x - eye.x, target.z - eye.z);
        marker.white.opacity = 0.96 * (1 - t / 0.72);
        marker.shadow.opacity = 0.5 * (1 - t / 0.72);
      }
      redraw();
    } else if (!tap && !turns.size && turn.lengthSq() < 0.000005) {
      marker.white.opacity = hover ? 0.99 : 0.89;
      marker.shadow.opacity = hover ? 0.61 : 0.41;
      if (hover) place(target.x - eye.x, target.z - eye.z);
      else {
        forward.subVectors(aim, eye).setY(0).normalize();
        for (const metres of [5.7, 4.5, 3.6]) {
          const dx = forward.x * metres,
            dz = forward.z * metres;
          if (clearLine(dx, dz)) {
            place(dx, dz);
            break;
          }
        }
      }
    }
  }
  function ground(e: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    ray.setFromCamera(cursor.set(((e.clientX - rect.left) * 2) / rect.width - 1, 1 - ((e.clientY - rect.top) * 2) / rect.height), camera);
    if (!ray.ray.intersectPlane(plane, target)) return false;
    delta.subVectors(target, eye).setY(0);
    const distance = delta.length();
    if (distance < 0.28 || distance > 32) return false;
    // Keep each hop legible, even on a tap near the horizon.
    delta.clampLength(0, 12);
    if (!clearLine(delta.x, delta.z)) return false;
    target.copy(eye).add(delta);
    return true;
  }
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      if (!active()) return;
      stopRoute?.();
      hover = false;
      tap = null;
      if (!held.size && e.isPrimary && e.button === 0 && !e.shiftKey) tap = new T.Vector2(e.clientX, e.clientY);
    },
    { signal },
  );
  canvas.addEventListener(
    "pointermove",
    (e) => {
      if (!active()) return;
      if (tap && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) > 5) tap = null;
      if (!e.buttons && e.pointerType === "mouse" && !moving && !held.size) {
        const was = hover;
        hover = ground(e);
        if (hover || was) redraw();
      }
    },
    { signal },
  );
  canvas.addEventListener(
    "pointerleave",
    () => {
      if (hover) {
        hover = false;
        redraw();
      }
    },
    { signal },
  );
  canvas.addEventListener(
    "pointerup",
    (e) => {
      if (tap && active()) {
        moving = false;
        if (ground(e)) {
          takeOver();
          nudge.set(0, 0);
          speed.set(0, 0);
          turn.set(0, 0);
          if (reduced.matches) shift(target.x - eye.x, target.z - eye.z);
          else {
            moving = true;
            elapsed = 0;
            start.copy(eye);
            duration = 0.32 + 0.235 * Math.sqrt(start.distanceTo(target));
            last = performance.now();
          }
        }
        redraw();
      }
      tap = null;
    },
    { signal },
  );
  canvas.addEventListener("pointercancel", clear, { signal });
  canvas.addEventListener(
    "keydown",
    (e) => {
      if (!active() || e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toLowerCase(),
        move = keys[key];
      if (move || key === "arrowleft" || key === "arrowright") {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (move) press(move);
        else if (!turns.has(key)) {
          takeOver();
          turns.add(key);
          pan(key === "arrowleft" ? 0.06 : -0.06, 0);
        }
      }
      if (e.key === "Escape") clear();
    },
    { signal },
  );
  window.addEventListener(
    "keyup",
    (e) => {
      const key = e.key.toLowerCase();
      turns.delete(key);
      if (keys[key]) release(keys[key]);
    },
    { signal },
  );
  canvas.addEventListener("blur", clear, { signal });
  window.addEventListener("blur", clear, { signal });
  document.addEventListener("visibilitychange", clear, { signal });
  signal.addEventListener("abort", () => {
    scene.remove(mark);
    marker.dispose();
  });
  return { tick, clear, press, release, step, pan, wheel };
}
