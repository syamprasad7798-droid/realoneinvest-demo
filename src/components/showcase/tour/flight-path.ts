import * as T from "three";
import { northDrive } from "./lexington-north";

/** Camera keys for the home page's scroll flight: [progress, eye, aim, field of view]. */
const keys: [number, [number, number, number], [number, number, number], number][] = [
  [0, [northDrive - 100, 88, 135], [northDrive + 70, 0, -45], 42],
  [0.28, [northDrive - 25, 46, 104], [northDrive + 4, 2, -36], 46],
  [0.56, [-34, 27, 70], [0, 2, -22], 40],
  [0.74, [0, 7, 34], [0, 3.4, -8], 46],
  [0.86, [0, 1.8, 12], [0, 3.2, -14], 56],
  [1, [0, 1.8, -32], [0, 3.1, -52], 48],
];
const curve = (pick: 1 | 2) => new T.CatmullRomCurve3(keys.map((k) => new T.Vector3(...k[pick])));
const eyes = curve(1);
const aims = curve(2);

/** Writes the camera position for a scroll progress of 0–1. */
export function flightAt(progress: number, eye: T.Vector3, aim: T.Vector3, portrait: number) {
  const p = T.MathUtils.clamp(progress, 0, 1);
  const i = Math.min(
    keys.length - 2,
    keys.findLastIndex((k) => k[0] <= p),
  );
  const t = (p - keys[i][0]) / (keys[i + 1][0] - keys[i][0]);
  const u = (i + t) / (keys.length - 1);
  eyes.getPoint(u, eye);
  aims.getPoint(u, aim);
  eye.y = Math.max(1.75, eye.y);
  // Phones see a narrower slice, so stand further back while in the air.
  const lift = portrait * T.MathUtils.smoothstep(eye.y, 6, 40);
  eye.y += 42 * lift;
  eye.z += 26 * lift;
  return T.MathUtils.lerp(keys[i][3], keys[i + 1][3], t) + portrait * 20;
}
