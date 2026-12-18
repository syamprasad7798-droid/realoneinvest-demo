import * as T from "three";
import { Model, surface } from "./geometry";
import type { Rect } from "./site-types";
import { northDrive } from "./lexington-north";
import * as tex from "./textures";

// One continuous street, common horizon and level ground under both sets of buildings.
export function coitRoad(m: Model, aerial: HTMLImageElement, photo: HTMLImageElement, lamps: T.MeshStandardMaterial, walls: Rect[]) {
  const { floor, box, sheet, pole, random } = m;
  const centre = (northDrive - 54) / 2;
  const north = northDrive + 117,
    south = -61;
  const middle = (north + south) / 2,
    gap = south - north;
  const white = 0xffffff;
  const slab = surface({ map: tex.weathered("#b9b0a5", 1.4) }, [9]);
  const soil = surface({ map: tex.weathered("#897d55", 2.4) }, [10]);
  const metal = surface({ metalness: 0.34, roughness: 0.39 });
  const paint = surface();
  paint.userData.shadow = false;
  const shadow = new T.MeshBasicMaterial({ map: tex.contact(), transparent: true, depthWrite: false, vertexColors: true });
  const trees = [0, 1, 2].map((i) => surface({ map: tex.tree(24 + i, i !== 1), alphaTest: 0.36, side: T.DoubleSide }));
  function tree(x: number, z: number, h: number, i: number) {
    const a = random() * Math.PI;
    for (let k = 0; k < 3; k++) sheet(trees[i % 3], k === 1 ? 0xdedabc : white, x, h / 2, z, h * 0.79, h, 0, a + (k * Math.PI) / 3);
    floor(shadow, white, x, z, h * 0.59, h * 0.38, 0.018);
    if (z < 32 && z > -123) walls.push({ x0: x - 0.39, x1: x + 0.39, z0: z - 0.39, z1: z + 0.39 });
  }
  floor(soil, white, centre, -33, 1500, 1500, -0.09);
  for (const z of [39, 57]) {
    floor(slab, 0xdeddda, centre, z, 1080, 13, 0.01);
    for (const k of [-1, 1]) {
      box(slab, 0xf7f5ef, centre, 0.04, z + k * 6.5, 1080, 0.16, 0.23);
      for (let x = -530; x < 190; x += 10) floor(paint, 0xf0ebe0, x, z + k * 2, 3.6, 0.117, 0.025);
    }
    for (let x = -530; x < 190; x += 5) floor(paint, 0x776f64, x, z, 0.038, 13, 0.022);
  }
  box(slab, 0xfffaf3, centre, -0.025, 30.4, 1080, 0.16, 2.8);
  for (let x = -465; x < 128; x += 2.25) floor(paint, 0x90867c, x, 30.4, 0.018, 2.8, 0.059);
  for (const x of [2, northDrive]) {
    floor(slab, white, x, 28, 10, 10, 0.065);
    for (const k of [-1, 1]) floor(slab, white, x + 5 * k, 31, 4.6, 4.6, 0.069, Math.PI / 4);
  }
  // Two broad aprons meet the sidewalk. Preserve open turns at the parking aisles.
  for (const [x, yaw] of [
    [south - 3, 0.71],
    [north + 2, -0.72],
  ]) {
    floor(slab, 0xfffaf5, x, 23.25, 27, 4.8, 0.061, yaw);
    m.at([x, 0, 23.25], yaw, () => {
      for (let dx = -10; dx <= 10; dx += 2.5) floor(paint, 0x938578, dx, 0, 0.022, 4.8, 0.066);
    });
  }
  for (let i = 0; i < 55; i++) {
    const x = -467 + i * 11;
    if ([south, north, 2, northDrive].every((a) => Math.abs(a - x) > 10)) tree(x, 25.8, 4 + random() * 2.8, i);
    if (i % 2 === 0) tree(x, 47.6, 4 + random() * 3, 2);
    tree(x, 70 + random() * 5, 5 + random() * 4, i);
  }
  // Vary the background planting beyond the opposite verge and back street.
  // Keep larger silhouettes behind the small roadside trees.
  for (let i = 0; i < 95; i++) {
    const x = -480 + random() * 660;
    tree(x, 110 + random() * 42, 5 + random() * 8, i % 2 ? 0 : 2);
    tree(x, -220 - random() * 20, 4 + random() * 7, i % 2 ? 2 : 0);
  }
  // Preserve the intervening parcel seen between the aerials. The frontage
  // path stays outside this illustrative landscape and the rear buildings.
  walls.push({ x0: north, x1: south, z0: -130, z1: 18.6 });
  floor(soil, 0xdadaac, middle, -53, gap, 143, -0.035);
  const fence = surface({ map: tex.brick() }, [1.5, 0.85]);
  box(fence, white, middle, 1.42, -127, gap - 24, 2.84, 0.32);
  for (let i = 0; i < 5; i++) {
    const x = north + 20 + i * 19;
    box(fence, 0xc3a995, x, 3.1, -145, 14, 6.2, 11);
    box(metal, 0x685a51, x, 6.2, -145, 14.7, 0.3, 12);
    for (let j = 0; j < 3; j++) tree(x + j * 4, -130 - random() * 5, 4 + random() * 4, i);
  }
  floor(slab, white, middle, -98, gap, 56, 0.012);
  for (const [x, w] of [
    [north + 21, 22],
    [north + 67, 54],
    [south - 12, 16],
  ]) {
    box(slab, 0xfff4e4, x, 3.29, -102, w, 6.58, 19);
    box(metal, 0x625852, x, 6.65, -102, w + 0.35, 0.28, 19.3);
    for (let u = x - w / 2 + 4; u < x + w / 2 - 1; u += 8) {
      box(metal, 0x304452, u, 1.89, -92.33, 5.6, 3.55, 0.36);
      box(metal, 0x84292b, u, 4, -91.8, 6.1, 0.17, 1.5, 0.38);
      for (let j = -2; j <= 2; j++) box(metal, 0x222325, u + j * 1.1, 1.89, -92.12, 0.068, 3.56, 0.07);
    }
  }
  // Varied clusters of ornamental grass and low heather line the open verge.
  const grass = surface({ map: tex.grasses(), side: T.DoubleSide, alphaTest: 0.36 });
  for (let x = north + 15; x < south - 14; x += 0.37) {
    const z = 23.6 + Math.sin(x * 0.19) * 0.61 + random();
    const h = 0.26 + 0.32 * random();
    for (let j = 0; j < 3; j++) sheet(grass, j === 1 ? 0xc7ce8c : 0xadb575, x, h / 2, z, 1.03, h, 0, x + j * 1.047);
    floor(shadow, white, x, z, 1.7, 0.89, 0.013);
  }
  for (let i = 0; i < 5; i++) {
    const x = north + 17 + i * 22;
    tree(x, 14 + random() * 3, 5 + random() * 3, i);
    for (let j = 0; j < 3; j++) tree(x + j * 4, -62 + random() * 6, 4 + random() * 4, j);
    pole(slab, white, x, 0.32, 27.6, 0.24, 0.78);
    pole(metal, 0x312f2d, x, 3.75, 27.6, 0.088, 7.5);
    box(metal, 0x312f2d, x, 7.48, 28.05, 0.42, 0.17, 1.2);
    box(lamps, white, x, 7.38, 28.32, 0.35, 0.04, 0.58);
    walls.push({ x0: x - 0.42, x1: x + 0.42, z0: 27.19, z1: 28.01 });
  }
  const panorama = tex.sample(photo, 0, 40, 1917, 229);
  panorama.wrapS = T.MirroredRepeatWrapping;
  panorama.repeat.x = 7;
  const skyline = new T.MeshBasicMaterial({ map: panorama, side: T.BackSide, toneMapped: false, fog: true, transparent: true });
  const ring = new T.Mesh(new T.CylinderGeometry(405, 366, 32, 160, 1, true, Math.PI * 0.75), skyline);
  ring.position.set(centre, 15, -30);
  const sky = new T.MeshBasicMaterial({ map: tex.sky(aerial), fog: false, side: T.BackSide, toneMapped: false });
  const dome = new T.Mesh(new T.SphereGeometry(840, 64, 40), sky);
  dome.position.set(centre, 0, -30);
  m.root.add(ring, dome);
  return { sky, skyline, ring };
}
