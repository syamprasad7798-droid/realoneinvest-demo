import type { MeshBasicMaterial, MeshStandardMaterial } from "three";
import { TorusGeometry } from "three";
import { Model, surface } from "./geometry";
import type { Rect } from "./site-types";
import { weathered } from "./textures";
import { parkingFleet } from "./vehicles";

type Finish = Record<"slab" | "soil" | "matte" | "metal" | "paint" | "joints" | "access" | "pavers" | "lamps", MeshStandardMaterial> & {
  shadow: MeshBasicMaterial;
};

// Approximate alignment in a 1360px-wide copy of north-plan:
// model x = (pixel x - 675) / 5.15 and z = (pixel y - 650) / 5.15.
export function northGrounds(
  m: Model,
  walls: Rect[],
  materials: Finish,
  plant: (x: number, z: number, h: number, y?: number, leaf?: number) => void,
  bed: (x: number, z: number, w: number, d: number, y: number) => void,
) {
  const { slab, soil, matte, metal, paint, joints, access, pavers, shadow, lamps } = materials;
  const { floor, box, pole, random } = m;
  const white = 0xffffff,
    red = 0xa2493c,
    iron = 0x262628;
  const block = (x: number, z: number, w: number, d: number) => walls.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 });
  const park = parkingFleet(m, walls, shadow);
  // Each island follows one footprint. The walkways on the two sides of
  // the central drive have perpendicular parking and independent curbs.
  const islands = walls.slice();
  for (const { x0, x1, z0, z1 } of islands) {
    const w = x1 - x0 + 3.4,
      d = z1 - z0 + 3.5;
    const x = (x1 + x0) / 2,
      z = (z0 + z1) / 2;
    box(slab, 0xfffcf7, x, 0.055, z, w, 0.18, d);
    floor(slab, 0xfffcf7, x, z, w, d, 0.15);
    for (let u = x - w / 2 + 2.4; u < x + w / 2; u += 2.4) floor(joints, 0x948779, u, z, 0.02, d, 0.156);
    for (const k of [-1, 1]) {
      const px = x + k * (w / 2 - 0.82);
      for (let v = z - d / 2 + 3; v < z + d / 2 - 1; v += 7.2) {
        floor(matte, 0x403327, px, v, 1.24, 1.24, 0.165);
        plant(px, v, 3 + random() * 1.5, 0.17, 1);
        block(px, v, 1.28, 1.28);
      }
      const cx = x + k * (w / 2 - 2.35);
      bed(cx, z + d / 2 - 0.64, 3.3, 1.1, 0.155);
    }
    if (w > 30) {
      for (let j = -1; j <= 1; j++) {
        const px = x + w * 0.25 + j * 0.62;
        m.add(new TorusGeometry(0.39, 0.032, 6, 18, Math.PI), metal, iron, px, 0.64, z + d / 2 - 0.65, 0, Math.PI / 2);
        for (const dz of [-0.39, 0.39]) pole(metal, iron, px, 0.4, z + d / 2 - 0.65 + dz, 0.032, 0.5);
      }
      block(x + w * 0.25, z + d / 2 - 0.65, 2, 1);
    }
  }
  // Brick intersections span the crossing drives, with inset paver bands
  // marking pedestrian crossings. The center stays clear for tap-to-walk.
  for (const z of [-34, -77]) {
    floor(pavers, 0xf1d5c8, 0, z, 18.8, 18.8, 0.026);
    for (const k of [-1, 1]) {
      floor(pavers, 0xebd5cc, k * 10, z, 1.6, 40, 0.029);
      floor(pavers, 0xe3cdba, 0, z + 8.5 * k, 22, 1.15, 0.028);
      for (const j of [-1, 1]) {
        const px = k * 6.95,
          pz = z + j * 7;
        bed(px, pz, 4.28, 4.1, 0.04);
        for (const shift of [-1, 0, 1]) pole(metal, iron, px + shift * 1.29, 0.53, pz - j * 1.94, 0.059, 0.82);
        box(matte, red, px, 0.088, pz - j * 2.14, 4.44, 0.15, 0.08);
      }
    }
  }
  for (const [x, z, d] of [
    [-55, -9, 30],
    [56, -12, 35],
    [56, -57, 43],
    [-67, -77, 28],
    [56, -86, 29],
  ])
    floor(pavers, 0xe4cdbb, x, z, 1.75, d, 0.023);
  for (const k of [-1, 1]) {
    for (const z of [-55, -100, -11]) {
      for (let pz = z - 7; pz <= z + 6; pz += 2.65) floor(paint, white, 6.7 * k, pz, 5.45, 0.085, 0.031);
      floor(paint, red, 4 * k, z - 0.4, 0.11, 13.2, 0.034);
    }
    bed(7 * k, 3.6, 4.8, 4.1, 0.02);
    box(matte, red, 7 * k, 0.085, 5.7, 4.9, 0.15, 0.12);
    for (let i = 0; i < 4; i++) pole(metal, iron, k * (5.1 + i * 1.15), 0.54, 5.23, 0.055, 0.86);
  }
  // Parking is broken into runs so the outer drives and pedestrian
  // connections remain open. Car positions are illustrative.
  function row(start: number, end: number, z: number, reverse = false, accessible = false) {
    const count = Math.round((end - start) / 2.7);
    const step = (end - start) / count;
    const mid = Math.floor(count * 0.48);
    const sign = reverse ? -1 : 1;
    for (let i = 0; i <= count; i++) {
      const x = start + i * step,
        cx = x + step / 2;
      floor(paint, 0xeeeae5, x, z, 0.087, 5.48, 0.036);
      if (i === count) continue;
      if (accessible && i === mid) {
        for (let j = -2; j <= 2; j++) floor(paint, white, cx, z + j, step + 0.03, 0.084, 0.042, 0.4);
      } else if (accessible && Math.abs(i - mid) === 1) {
        floor(paint, 0x2978ac, cx, z + 1.94 * sign, 1.18, 1.18, 0.042);
        floor(access, white, cx, z + 1.94 * sign, 4, 1, 0.048);
      } else if ((i === 2 || (i === count - 3 && count >= 13)) && Math.abs(cx) > 21 && Math.abs(cx) < 102 && z !== -120) {
        park(cx, z, (reverse ? Math.PI : 0) + (random() - 0.5) * 0.05);
      }
      if (z === 20 || z === -120) box(slab, 0xf8f2ec, cx, 0.09, z - sign * 2.02, 1.66, 0.18, 0.19);
    }
    floor(paint, red, (start + end) / 2, z + sign * 2.79, end - start, 0.1, 0.046);
  }
  row(-107, -11, 20, true);
  row(11, 54, 20, true);
  for (const [from, to] of [
    [-69, -16],
    [15, 52],
    [62, 112],
  ])
    row(from, to, 6.5, false, true);
  for (const [from, to] of [
    [-60, -15],
    [16, 52],
    [62, 98],
  ])
    row(from, to, -25.9, true);
  for (const [from, to] of [
    [-74, -17],
    [17, 52],
    [62, 94],
  ])
    row(from, to, -41.6, false, true);
  for (const [from, to] of [
    [-80, -15],
    [13, 52],
    [61, 94],
  ])
    row(from, to, -70.55, true);
  row(-65, -16, -84.5, false, true);
  row(13, 32, -85.5, false, true);
  row(34, 102, -84.5);
  row(-71, 0, -120, true);
  for (let z = -70; z <= -34; z += 2.8) floor(paint, white, 112, z, 5.5, 0.095, 0.034);
  // Stone retaining walls, open iron rails and the dry green basin.
  const lawn = surface({ map: weathered("#87824f", 2) }, [11]);
  floor(lawn, white, 69, -104.7, 67, 29.6, 0.09);
  block(69, -104.7, 68, 30.6);
  function rail(x: number, z: number, length: number, angle: number) {
    m.at([x, 0, z], angle, () => {
      box(slab, 0xb7ac95, 0, 0.17, 0, length, 0.34, 0.34);
      for (const y of [0.43, 1.47, 1.59]) box(metal, iron, 0, y, 0, length, 0.045, 0.052);
      for (let u = -length / 2; u <= length / 2; u += 0.16) box(metal, iron, u, 1, 0, 0.023, 1.17, 0.023);
      for (let u = -length / 2; u <= length / 2; u += 2.4) box(metal, iron, u, 0.98, 0, 0.078, 1.4, 0.078);
    });
  }
  for (const k of [-1, 1]) {
    rail(69, -104.7 + k * 14.8, 67, 0);
    rail(69 + k * 33.5, -104.7, 29.6, Math.PI / 2);
  }
  // Angled parking and the slanted road along the northern boundary.
  m.at([-99, 0, -72], -0.34, () => {
    floor(soil, white, -23, 0, 46, 122, 0.065);
    floor(slab, 0xe3e0dd, -11, 0, 8, 165, 0.078);
    floor(slab, white, -3.6, 0, 1.6, 127, 0.086);
    box(slab, 0xd9cfbc, 0, 0.06, 0, 0.24, 0.2, 116);
    for (let z = -56; z < 56; z += 2.7) floor(paint, white, 2.9, z, 5.6, 0.085, 0.04);
    for (let z = -53; z <= 54; z += 11) plant(-2, z, 4.8 + random() * 2, 0.1, 2);
  });
  for (let z = -123; z < -32; z += 3) walls.push({ x0: -119, x1: -99 - 0.354 * (z + 72) + 0.9, z0: z, z1: z + 3.02 });
  for (const [x, z] of [
    [-100, -27],
    [-72, -77],
    [-24, -119],
    [56, -34],
    [100, -77],
    [93, -88],
  ]) {
    bed(x, z, 2.2, 2.1, 0.027);
    pole(slab, 0xcebdac, x, 0.45, z, 0.25, 0.9);
    pole(metal, iron, x, 4.9, z, 0.09, 9.8);
    box(metal, iron, x, 9.76, z, 1.8, 0.17, 0.45);
    box(lamps, 0xffefd7, x, 9.66, z, 1.72, 0.04, 0.37);
  }
  for (let x = -95; x <= 110; x += 12) plant(x, -125, 3 + random() * 3, 0.04, 1);
  // Soften the perimeter and the transition to the photo horizon.
  for (let x = -142; x <= 142; x += 9) {
    plant(x, -156 + random() * 2, 4 + random() * 3, 0, 2);
    plant(x + 3, -207, 3 + random() * 3, 0, 1);
  }
  for (let i = 0; i < 30; i++) {
    plant(121 + random() * 9, 16 - i * 4.65, 3.4 + random() * 3, 0, i % 3);
    plant(-138 + random() * 8, 18 - i * 4.3, 3 + random() * 4, 0, i % 3);
  }
  // Low distant buildings on the far side of the open lot.
  for (const z of [-101, -54, -8]) {
    floor(slab, white, 166, z, 76, 41, 0.02);
    box(matte, 0xd5cabb, 170, 3.4, z, 55, 6.8, 22);
    box(matte, 0xb5a999, 170, 6.53, z, 55.2, 0.3, 22.24);
    for (let bay = 0; bay < 6; bay++) {
      const x = 147 + 9 * bay;
      const tower = bay === 0 || bay === 5;
      box(matte, tower ? 0x675c55 : 0xe4d8c5, x, tower ? 4 : 3, z + 11, 8.95, tower ? 8 : 6, 2);
      if (tower) box(metal, iron, x, 8.36, z + 10, 9.45, 0.72, 5);
      box(metal, 0x263540, x, 2, z + 12, 6.2, 3.8, 0.21);
      box(metal, tower ? iron : 0x852623, x, 4.16, z + 12.53, 6.8, 0.21, 1.38, tower ? 0 : 0.39);
      for (let j = -2; j <= 2; j++) box(metal, iron, x + j * 1.1, 2, z + 12.13, 0.08, 3.8, 0.07);
    }
    box(matte, 0xe4e2dc, 170, 6.86, z, 55, 0.15, 22);
    for (let i = -1; i <= 1; i++) {
      box(matte, 0x625750, 142.5, 4, z + i * 7, 1.5, 8, 5.8);
      box(metal, 0x37464e, 141.65, 2, z + i * 7, 0.21, 3.7, 4.65);
    }
  }
}
