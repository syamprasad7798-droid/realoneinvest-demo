import { Vector2, Vector3, MathUtils } from "three";
import type { Rect, View } from "./site-types";

// The route and manual controls use the same obstacle rectangles. Straight
// segments are tested analytically, even for very thin railings and tree wells.
export function planWalk(start: Vector2, end: Vector2, via: [number, number][], bounds: Rect, walls: Rect[]) {
  const path = [start];
  function clear(a: Vector2, b: Vector2, margin = 0) {
    const dx = b.x - a.x,
      dz = b.y - a.y;
    return !walls.some((w) => {
      const x0 = w.x0 - margin,
        x1 = w.x1 + margin,
        z0 = w.z0 - margin,
        z1 = w.z1 + margin;
      if (Math.max(a.x, b.x) <= x0 || Math.min(a.x, b.x) >= x1 || Math.max(a.y, b.y) <= z0 || Math.min(a.y, b.y) >= z1) return false;
      const loX = dx === 0 ? -Infinity : ((dx > 0 ? x0 : x1) - a.x) / dx;
      const hiX = dx === 0 ? Infinity : ((dx > 0 ? x1 : x0) - a.x) / dx;
      const loZ = dz === 0 ? -Infinity : ((dz > 0 ? z0 : z1) - a.y) / dz;
      const hiZ = dz === 0 ? Infinity : ((dz > 0 ? z1 : z0) - a.y) / dz;
      return Math.max(loX, loZ) < Math.min(hiX, hiZ);
    });
  }
  // Only rasterize if an obstacle blocks a direct approach, for example
  // when starting in a rear court. Find a way around without cutting corners.
  function detour(a: Vector2, b: Vector2, pad: number) {
    const scale = 2,
      width = (bounds.x1 - bounds.x0) * scale + 1,
      height = Math.floor((bounds.z1 - bounds.z0) * scale) + 1;
    const fromX = (x: number) => (x - bounds.x0) * scale,
      fromZ = (z: number) => (z - bounds.z0) * scale;
    const point = (i: number) => new Vector2(bounds.x0 + (i % width) / scale, bounds.z0 + Math.floor(i / width) / scale);
    const parent = new Int32Array(width * height).fill(-1);
    for (const w of walls) {
      const left = Math.max(0, Math.ceil(fromX(w.x0 - pad))),
        right = Math.min(width - 1, Math.floor(fromX(w.x1 + pad)));
      if (left > right) continue;
      for (let row = Math.max(0, Math.ceil(fromZ(w.z0 - pad))); row <= Math.min(height - 1, Math.floor(fromZ(w.z1 + pad))); row++)
        parent.fill(-2, row * width + left, row * width + right + 1);
    }
    const queue = new Int32Array(parent.length);
    let count = 0;
    function near(p: Vector2) {
      const result: number[] = [];
      for (let row = Math.max(0, Math.floor(fromZ(p.y)) - 2); row <= Math.min(height - 1, Math.ceil(fromZ(p.y)) + 2); row++)
        for (let col = Math.max(0, Math.floor(fromX(p.x)) - 2); col <= Math.min(width - 1, Math.ceil(fromX(p.x)) + 2); col++) {
          const i = row * width + col;
          if (parent[i] !== -2 && clear(p, point(i))) result.push(i);
        }
      return result;
    }
    const ends = new Set(near(b));
    if (!ends.size) return false;
    for (const i of near(a)) {
      parent[i] = i;
      queue[count++] = i;
    }
    const steps = [-width, width, 1, -1];
    for (let j = 0; j < count; j++) {
      const i = queue[j];
      if (ends.has(i)) {
        const back = [b];
        for (let k = i; ; k = parent[k]) {
          back.push(point(k));
          if (k === parent[k]) break;
        }
        const result: Vector2[] = [];
        let current = a;
        while (back.length) {
          let next = back.findIndex((p) => clear(current, p, pad));
          if (next < 0) next = back.findIndex((p) => clear(current, p));
          if (next < 0) return false;
          current = back[next];
          result.push(current);
          back.length = next;
        }
        path.push(...result);
        return true;
      }
      for (const delta of steps) {
        const k = i + delta;
        if (parent[k] !== -1 || (delta === 1 && k % width === 0) || (delta === -1 && i % width === 0)) continue;
        parent[k] = i;
        queue[count++] = k;
      }
    }
    return false;
  }
  const stops = via.filter(([x]) => x > Math.min(start.x, end.x) && x < Math.max(start.x, end.x)).map(([x, z]) => new Vector2(x, z));
  if (start.x < end.x) stops.reverse();
  for (const b of [...stops, end]) {
    const a = path[path.length - 1];
    if (clear(a, b, 0.22)) path.push(b);
    else if (!detour(a, b, 0.32) && !detour(a, b, 0.01)) return null;
  }
  // Round bends with quadratic arcs only where all chords stay walkable.
  const points = [start];
  for (let i = 1; i < path.length - 1; i++) {
    const a = path[i - 1],
      b = path[i],
      c = path[i + 1];
    const radius = Math.min(a.distanceTo(b) * 0.45, c.distanceTo(b) * 0.45, 5);
    if (radius < 0.1) {
      points.push(b);
      continue;
    }
    const l = b.clone().lerp(a, radius / a.distanceTo(b)),
      r = b.clone().lerp(c, radius / c.distanceTo(b));
    const arc = Array.from({ length: 13 }, (_, j) => {
      const t = j / 12;
      return l.clone().lerp(b, t).lerp(b.clone().lerp(r, t), t);
    });
    if (arc.every((v, j) => !j || clear(arc[j - 1], v, 0.08))) points.push(...arc);
    else points.push(b);
  }
  points.push(end);
  return points;
}

// Travel by arc length. Look ahead through turns and settle on the entrance
// by rotating along the shorter arc, even when reversing course.
export function followWalk(points: Vector2[], eye: Vector3, aim: Vector3, view: View) {
  const { clamp, lerp, smoothstep } = MathUtils;
  const distances = [0];
  for (let i = 1; i < points.length; i++) distances.push(distances[i - 1] + points[i - 1].distanceTo(points[i]));
  const length = distances[distances.length - 1];
  function sample(s: number, out: Vector2) {
    let i = 1;
    while (i < distances.length - 1 && distances[i] < s) i++;
    return out.lerpVectors(points[i - 1], points[i], clamp((s - distances[i - 1]) / Math.max(1e-6, distances[i] - distances[i - 1]), 0, 1));
  }
  const pos = new Vector2(),
    lead = new Vector2();
  const initialHeight = eye.y;
  const from = aim.clone().sub(eye).normalize(),
    to = new Vector3(...view.aim).sub(new Vector3(...view.eye)).normalize();
  const heading = (v: Vector3) => Math.atan2(v.x, -v.z);
  const difference = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
  let yaw = heading(from),
    s = 0,
    speed = 0,
    elapsed = 0;
  const finishYaw = heading(to);
  return (dt: number, slow = false) => {
    elapsed += dt;
    const remaining = length - s;
    const arrival = smoothstep(s, Math.max(0, length - 10), Math.max(length, 0.1));
    sample(s, pos);
    sample(s + Math.min(6, remaining), lead).sub(pos);
    const ahead = remaining < 0.01 ? finishYaw : Math.atan2(lead.x, -lead.y);
    const desired = ahead + difference(ahead, finishYaw) * arrival;
    const turn = difference(yaw, desired);
    yaw += clamp(turn * (1 - Math.exp(-dt * 6)), -dt * 1.85, dt * 1.85);
    const pace = slow ? 1.8 : 3.6 + 7.4 * smoothstep(Math.min(s, remaining), 4, 32);
    const target = Math.min(pace, Math.sqrt(7 * remaining)) * (1 - smoothstep(Math.abs(turn), 0.2, 1.35));
    speed = lerp(speed, target, 1 - Math.exp(-dt * 4.8));
    s = Math.min(length, s + speed * dt);
    sample(s, pos);
    const fade = smoothstep(elapsed, 0, 0.85);
    eye.set(pos.x, lerp(initialHeight, view.eye[1], fade), pos.y);
    const pitch = lerp(Math.asin(from.y), lerp(-0.022, Math.asin(to.y), arrival), fade);
    aim
      .set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch))
      .multiplyScalar(12)
      .add(eye);
    return { progress: s / Math.max(0.01, length), done: s >= length && Math.abs(difference(yaw, finishYaw)) < 0.008 && elapsed >= 0.85 };
  };
}
