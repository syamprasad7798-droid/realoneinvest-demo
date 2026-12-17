import * as T from "three";
import type { Rect } from "./site-types";

export type Move = "forward" | "back" | "left" | "right";
const keys: Record<string, Move> = { w: "forward", s: "back", a: "left", d: "right", arrowup: "forward", arrowdown: "back" };
const clamp = T.MathUtils.clamp;

/** Ground navigation in world space. It only schedules frames while a control is held or a destination is active. */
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
) {
  const eye = camera.position;
  const forward = new T.Vector3(),
    delta = new T.Vector3(),
    target = new T.Vector3();
  const plane = new T.Plane(new T.Vector3(0, 1, 0), -0.18),
    ray = new T.Raycaster();
  const mark = new T.Mesh(
    new T.RingGeometry(0.27, 0.36, 48),
    new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.92, depthWrite: false }),
  );
  mark.rotation.x = -Math.PI / 2;
  mark.visible = false;
  scene.add(mark);
  const held = new Map<Move, number>();
  let moving = false,
    last = 0;
  let tap: T.Vector2 | null = null;
  const clear = () => {
    held.clear();
    moving = false;
    last = 0;
    tap = null;
    if (mark.visible) {
      mark.visible = false;
      redraw();
    }
  };
  function blocked(x: number, z: number) {
    return x < bounds.x0 || x > bounds.x1 || z < bounds.z0 || z > bounds.z1 || walls.some((w) => x > w.x0 && x < w.x1 && z > w.z0 && z < w.z1);
  }
  function shift(dx: number, dz: number) {
    // Slide along a wall when moving diagonally instead of freezing both axes.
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
    shift(-forward.z * right + forward.x * ahead, forward.x * right + forward.z * ahead);
  }
  function press(move: Move) {
    if (!active() || held.has(move)) return;
    takeOver();
    moving = false;
    mark.visible = false;
    held.set(move, 0);
    if (held.size === 1) last = performance.now();
    redraw();
  }
  function release(move: Move) {
    const travelled = held.get(move);
    if (travelled === undefined) return;
    held.delete(move);
    // A quick tap should still take a step, even between animation frames.
    const amount = Math.max(0, 0.36 - travelled);
    if (amount && active()) {
      step(move === "right" ? amount : move === "left" ? -amount : 0, move === "forward" ? amount : move === "back" ? -amount : 0);
      redraw();
    }
  }
  function tick(now: number) {
    if (!active()) return;
    const dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    if (held.size) {
      const x = +held.has("right") - +held.has("left"),
        z = +held.has("forward") - +held.has("back");
      const speed = (dt * 2.65) / Math.max(1, Math.hypot(x, z));
      held.forEach((d, key) => held.set(key, d + speed));
      step(x * speed, z * speed);
      redraw();
    } else if (moving) {
      delta.subVectors(target, eye).setY(0);
      const distance = delta.length();
      if (distance < 0.025) {
        clear();
        return;
      }
      delta.setLength(Math.min(distance, dt * clamp(distance * 3, 0.38, 3.8)));
      const prevX = eye.x,
        prevZ = eye.z;
      shift(delta.x, delta.z);
      if (dt > 0 && eye.x === prevX && eye.z === prevZ) clear();
      redraw();
    }
  }
  function ground(e: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    ray.setFromCamera(new T.Vector2(((e.clientX - rect.left) * 2) / rect.width - 1, 1 - ((e.clientY - rect.top) * 2) / rect.height), camera);
    if (!ray.ray.intersectPlane(plane, target)) return false;
    delta.subVectors(target, eye).setY(0);
    const distance = delta.length();
    if (distance < 0.25 || distance > 28) return false;
    // Test the whole path to avoid moving through a car, bed, or wall.
    const steps = Math.ceil(distance / 0.12);
    for (let i = 1; i <= steps; i++) if (blocked(eye.x + (delta.x * i) / steps, eye.z + (delta.z * i) / steps)) return false;
    mark.position.copy(target).y = 0.222;
    mark.scale.setScalar(clamp(distance * 0.12, 0.65, 2.3));
    return true;
  }
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      if (!active()) return;
      moving = false;
      tap = null;
      if (mark.visible) {
        mark.visible = false;
        redraw();
      }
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
        const wasVisible = mark.visible;
        mark.visible = ground(e);
        mark.material.opacity = 0.55;
        if (mark.visible || wasVisible) redraw();
      }
    },
    { signal },
  );
  canvas.addEventListener(
    "pointerleave",
    () => {
      if (!moving && mark.visible) {
        mark.visible = false;
        redraw();
      }
    },
    { signal },
  );
  canvas.addEventListener(
    "pointerup",
    (e) => {
      if (tap && active() && ground(e)) {
        takeOver();
        mark.material.opacity = 0.96;
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) shift(target.x - eye.x, target.z - eye.z);
        else {
          moving = true;
          mark.visible = true;
          last = performance.now();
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
      const move = keys[e.key.toLowerCase()];
      if (move) {
        e.preventDefault();
        e.stopImmediatePropagation();
        press(move);
      }
      if (e.key === "Escape") clear();
    },
    { signal },
  );
  window.addEventListener("keyup", (e) => release(keys[e.key.toLowerCase()]), { signal });
  canvas.addEventListener("blur", clear, { signal });
  window.addEventListener("blur", clear, { signal });
  document.addEventListener("visibilitychange", clear, { signal });
  signal.addEventListener("abort", () => {
    scene.remove(mark);
    mark.material.dispose();
    mark.geometry.dispose();
  });
  return { tick, clear, press, release, step };
}
