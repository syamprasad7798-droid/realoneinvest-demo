import * as T from "three";
import { Model, surface } from "./geometry";
import * as tex from "./textures";
import type { Rect } from "./site-types";

export function grounds(m: Model, aerial: HTMLImageElement, lamps: T.MeshStandardMaterial, walls: Rect[]) {
  const { floor, box, sheet, pole, random } = m;
  const white = 0xffffff,
    dark = 0x262529;
  const matte = surface(),
    metal = surface({ metalness: 0.35, roughness: 0.37 });
  const concrete = tex.weathered("#b7ad9f", 1.45);
  const slab = surface({ map: concrete, bumpMap: concrete, bumpScale: 0.018, roughnessMap: concrete }, [13]);
  const soil = surface({ map: tex.weathered("#897b50", 2) }, [18]);
  const paint = surface({ roughness: 0.9 }),
    joints = surface();
  paint.userData.shadow = joints.userData.shadow = false;
  const shadow = new T.MeshBasicMaterial({ map: tex.contact(), transparent: true, depthWrite: false, vertexColors: true });
  shadow.userData.shadow = false;
  const trees = [true, false, true].map((leaf, i) => surface({ map: tex.tree(17 + i, leaf), alphaTest: 0.36, side: T.DoubleSide }));
  const plant = (x: number, z: number, h: number, y = 0.1, leaf = 0) => {
    const mat = trees[leaf];
    const a = random() * Math.PI;
    for (let i = 0; i < 3; i++) sheet(mat, i === 0 ? 0xc4c1a2 : white, x, h / 2 + y, z, h * 0.79, h, 0, a + i * 1.047);
    floor(shadow, white, x, z, h * 0.36, h * 0.36, y + 0.015);
  };
  floor(soil, white, 0, -30, 900, 900, -0.09);
  floor(slab, white, 0, -52, 122, 150, 0);
  for (let i = -60; i < 62; i += 4.5) floor(joints, 0x847d73, i, -52, 0.024, 150, 0.008);
  for (let i = -126; i < 23; i += 4.5) floor(joints, 0x857e75, 0, i, 122, 0.024, 0.008);
  for (const wall of walls) {
    const { x0, x1, z0, z1 } = wall;
    for (let x = x0 + 1; x < x1; x += 2.5) {
      for (const z of [z0 + 0.8, z1 - 1.4]) floor(shadow, white, x, z, 6, 2.6, 0.204);
    }
    for (let z = z0; z < z1; z += 3) for (const x of [x0 + 0.54, x1 - 0.54]) floor(shadow, white, x, z, 2.3, 6, 0.205);
  }
  // Road, median, expansion joints and flared drive.
  for (const z of [39, 57]) {
    floor(slab, 0xdeddda, 0, z, 650, 13, 0.01);
    for (const k of [-1, 1]) {
      box(matte, 0xc7bcac, 0, 0.04, z + k * 6.5, 650, 0.16, 0.23);
      for (let x = -140; x < 140; x += 10) floor(paint, 0xf0ebe0, x, z + k * 2, 3.6, 0.117, 0.025);
    }
    for (let x = -140; x < 140; x += 5) floor(joints, 0x776f64, x, z, 0.038, 13, 0.022);
  }
  floor(slab, white, 0, 30.6, 650, 2.05, 0.05);
  floor(slab, white, 2, 28, 10, 10, 0.065);
  for (const k of [-1, 1]) floor(slab, white, 2 + 5 * k, 31, 4.6, 4.6, 0.069, Math.PI / 4);
  for (let x = -130; x < 130; x += 11) {
    if (Math.abs(x - 2) > 7) plant(x, 26, 4 + random() * 3, 0, random() > 0.42 ? 0 : 1);
    if (x % 2 === 0) plant(x, 47.6, 4 + random() * 3, 0, 2);
  }
  for (const x of [-49, -23, 30, 55]) {
    pole(metal, dark, x, 5.2, 24, 0.12, 10.4);
    box(metal, dark, x + 0.45, 10.2, 24, 1.26, 0.17, 0.34);
    box(lamps, 0xe6e2d9, x + 0.75, 10.12, 24, 0.65, 0.035, 0.27);
  }
  const access = surface({ map: tex.sign("♿"), alphaTest: 0.3 });
  // Wheel stops on the perimeter row leave the paver crossing clear.
  for (const k of [-1, 1])
    for (let i = 0; i < 16; i++) {
      const x = k * (10.39 + i * 2.78);
      box(slab, 0xe8e3da, x, 0.09, 21.8, 1.72, 0.18, 0.19);
      for (const dir of [-1, 1]) box(matte, 0x8b8176, x + dir * 0.58, 0.18, 21.8, 0.055, 0.02, 0.06);
    }
  const grass = surface({ map: tex.grasses(), alphaTest: 0.34, side: T.DoubleSide });
  const mulch = surface({ map: tex.weathered("#443729", 3) }, [0.7]);
  const pavers = surface({ map: tex.pavers() }, [1.45]);
  for (const z of [-35.5, -77]) floor(pavers, 0xefe2d4, 0, z, 3.2, 25, 0.025);
  floor(pavers, 0xf4e5da, 4.1, 12, 2, 16, 0.024);
  for (const [front, depth, width] of [
    [0, 23, 38],
    [-48, 16, 37],
    [-90, 20, 42],
  ]) {
    const cz = front - depth / 2 + 1;
    box(slab, 0xfffdf9, 0, 0.06, cz, width * 2 + 7, 0.18, depth + 7);
    floor(slab, 0xfffdf9, 0, cz, width * 2 + 7, depth + 7, 0.151);
    for (let x = -width - 2; x <= width + 2; x += 2) floor(joints, 0x898174, x, cz, 0.018, depth + 7, 0.155);
    for (const k of [-1, 1]) {
      const x = k * (width + 2);
      for (let z = front; z > front - depth; z -= 8) {
        floor(matte, dark, x, z, 1.38, 1.38, 0.17);
        plant(x, z, 3.4 + random() * 1.6, 0.19, 1);
      }
      for (const z of [front + 2, front - depth]) {
        bed(x, z, 2.65, 3, 0.18);
      }
      for (const offset of [4, 13, 22, 31]) {
        floor(shadow, white, k * offset, front + 0.42, 12, 2.6, 0.19);
        if (front === 0 && offset !== 4) {
          floor(mulch, white, k * offset, 2.97, 1.4, 1.42, 0.175);
          plant(k * offset, 2.97, 3.4, 0.18, 1);
        }
      }
      // Leave a clear centre path and gaps for the shop entrances.
      const inner = front === 0 ? 1.17 : front === -48 ? 1.95 : 1.29;
      const outer = front === 0 ? 1.96 : front === -48 ? 4.96 : 2.96;
      for (const [start, end] of [
        [0.15, depth * 0.61],
        [depth * 0.73, depth - 0.35],
      ]) {
        bed((k * (inner + outer)) / 2, front - (start + end) / 2, outer - inner, end - start, 0.158);
      }
      if (front === -48) {
        bed(k * 3.79, front + 5.2, 3.38, 4, 0.018);
        plant(k * 3.83, front + 4.98, 3.6, 0.07, 1);
        box(matte, 0xb74733, k * 3.79, 0.085, front + 7.24, 3.38, 0.165, 0.1);
        for (const z of [-50, -51, -52]) {
          m.add(new T.TorusGeometry(0.42, 0.033, 7, 24, Math.PI), metal, dark, k * 2.62, 0.65, z);
          for (const dx of [-0.42, 0.42]) pole(metal, dark, k * 2.62 + dx, 0.4, z, 0.035, 0.51);
        }
      }
    }
  }
  function bed(x: number, z: number, w: number, d: number, y: number) {
    const raised = y < 0.15;
    if (raised) box(slab, 0xf6f2eb, x, 0.07, z, w + 0.18, 0.14, d + 0.18);
    const soilTop = raised ? 0.155 : y + 0.008;
    floor(mulch, white, x, z, w, d, soilTop);
    walls.push({ x0: x - w / 2 - 0.07, x1: x + w / 2 + 0.07, z0: z - d / 2 - 0.07, z1: z + d / 2 + 0.07 });
    const columns = Math.max(1, Math.round(w / 1.1));
    for (let i = 0; i < columns; i++)
      for (let j = 0.53; j < d - 0.24; j += 1.06) {
        const px = x + w * ((i + 0.35 + random() * 0.3) / columns - 0.5);
        const pz = z - d / 2 + j + random() * 0.17;
        const h = (!raised && w < 1 ? 0.17 : 0.23) + random() * 0.23;
        const yaw = random() * Math.PI;
        for (let n = 0; n < 3; n++)
          sheet(grass, !raised && w < 1 ? 0x588045 : n === 1 ? 0xccc99d : white, px, soilTop + h / 2, pz, h * 1.53, h, 0, yaw + (n * Math.PI) / 3);
        floor(shadow, white, px, pz, h * 1.7, h * 1.42, soilTop + 0.01);
      }
  }
  // Yellow hydrant by the first crossing, visible looking east.
  m.at([-2.42, 0, -41.3], 0, () => {
    pole(metal, 0xe6dacc, 0, 0.28, 0, 0.143, 0.37);
    pole(metal, 0xefba25, 0, 0.66, 0, 0.129, 0.46);
    for (const y of [0.46, 0.83]) pole(metal, 0xffc525, 0, y, 0, 0.165, 0.047);
    pole(metal, 0xf8bf20, 0, 0.7, 0, 0.079, 0.49, Math.PI / 2);
    m.add(new T.SphereGeometry(0.132, 16, 10), metal, 0xf7bc22, 0, 0.85, 0);
    pole(metal, 0xffce33, 0, 0.99, 0, 0.049, 0.066);
  });
  for (const x of [2, 6.2]) bed(x, 7.5, 1.65, 5.4, 0.08);
  walls.push({ x0: 23.96, x1: 38.25, z0: -14.3, z1: 0.28 });
  floor(slab, 0x946f57, 31, -7, 13, 14, 0.18);
  for (let x = 25; x < 38; x += 0.19) box(metal, dark, x, 0.78, 0, 0.025, 1.2, 0.026);
  for (let z = -13; z <= 0; z += 0.19) box(metal, dark, 38, 0.78, z, 0.025, 1.2, 0.026);
  box(metal, dark, 31.5, 1.4, 0, 13, 0.05, 0.05);
  box(metal, dark, 38, 1.4, -6.5, 0.05, 0.05, 13);
  // Parking is laid out by aisle to preserve the drives and crossings.
  const body = surface({ metalness: 0.44, roughness: 0.24 });
  const windshield = surface({ metalness: 0.7, roughness: 0.16 });
  function vehicle(x: number, z: number, yaw: number) {
    const color = [0xeeeae2, 0x353537, 0xb7b7ba, 0x253249, 0xf8f8f8, 0x752f27][Math.floor(random() * 6)];
    const suv = random() > 0.55;
    walls.push({ x0: x - 1.09, x1: x + 1.09, z0: z - 2.4, z1: z + 2.4 });
    m.at([x, 0, z], yaw, () => {
      floor(shadow, white, 0, 0, 3.6, 7, 0.062);
      // Loft cross sections from tail to hood, with separate glazing and roof.
      const profile = new T.Shape();
      profile.moveTo(-0.92, 0.36);
      profile.lineTo(-0.91, 0.8);
      profile.lineTo(-0.78, 0.97);
      profile.lineTo(0.78, 0.97);
      profile.lineTo(0.91, 0.8);
      profile.lineTo(0.92, 0.36);
      profile.closePath();
      const hull = new T.ExtrudeGeometry(profile, { depth: 4.19, bevelThickness: 0.14, bevelSize: 0.075, bevelSegments: 2 });
      const g = new T.BufferGeometry().copy(hull);
      g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i));
      const hullPos = g.attributes.position;
      for (let i = 0; i < hullPos.count; i++) {
        const z = hullPos.getZ(i),
          edge = Math.max(0, Math.abs(z - 2.09) - 1.3);
        hullPos.setX(i, hullPos.getX(i) * (1 - 0.135 * edge ** 2));
        hullPos.setY(i, hullPos.getY(i) - 0.12 * edge ** 2);
      }
      g.computeVertexNormals();
      m.add(g, body, color, 0, 0, -2.095);
      const h = suv ? 1.64 : 1.45;
      const cab = new T.BoxGeometry(1.76, h - 1, 3.22);
      const p = cab.attributes.position;
      for (let i = 0; i < p.count; i++)
        if (p.getY(i) > 0) {
          p.setX(i, p.getX(i) * 0.82);
          p.setZ(i, p.getZ(i) > 0 ? 0.65 : suv ? -1.46 : -1.05);
        }
      cab.computeVertexNormals();
      m.add(cab, windshield, 0x263444, 0, h / 2 + 0.5, -0.24);
      box(body, color, 0, h, -0.24 - (suv ? 0.4 : 0.2), 1.46, 0.067, suv ? 2.16 : 1.76);
      for (const k of [-1, 1]) {
        for (const end of [-1, 1]) {
          m.add(new T.CylinderGeometry(0.34, 0.34, 0.24, 14), matte, 0x171819, 0.89 * k, 0.35, end * 1.4, 0, 0, Math.PI / 2);
          m.add(new T.CylinderGeometry(0.214, 0.214, 0.25, 12), metal, 0x989996, 0.91 * k, 0.35, end * 1.4, 0, 0, Math.PI / 2);
          box(metal, end === 1 ? 0xdee1e2 : 0x982124, k * 0.61, 0.742, end * 2.217, 0.45, 0.138, 0.069);
        }
        for (const e of [-1, 1]) {
          for (let i = 0; i < 6; i++) box(metal, 0x4e5255, 1.044 * k, 0.35, 1.4 * e, 0.018, 0.36, 0.034, i * 0.524);
          box(metal, 0x444447, k * 0.993, 0.74, e * 0.61, 0.025, 0.04, 0.18);
        }
        box(metal, dark, k * 0.986, 0.325, 0, 0.05, 0.11, 2.23);
        box(body, color, k * 0.96, 1.1, 0.62, 0.22, 0.12, 0.18);
        box(metal, dark, k * 0.815, (h + 1) / 2, -0.4, 0.066, h - 1, 0.11, 0, 0, k * 0.27);
      }
      box(matte, dark, 0, 0.6, 2.25, 0.79, 0.28, 0.03);
      box(matte, 0xe2e0db, 0, 0.61, -2.25, 0.34, 0.16, 0.035);
    });
  }
  for (const z of [7.45, 20, -28.5, -40.5, -67.5, -82.5, -114]) {
    const rear = [20, -28.5, -67.5, -114].includes(z);
    for (const k of [-1, 1]) {
      const begin = z === 20 ? 9 : z === 7.45 ? 8 : 4;
      const count = z === 20 ? 16 : 11;
      for (let i = 0; i <= count; i++) {
        const x = k * (begin + i * 2.78);
        floor(paint, 0xedeae2, x, z, 0.093, 5.65, 0.028);
        if (i === count) continue;
        const cx = x + k * 1.39;
        if (!rear && i === 5) {
          for (let j = -2; j < 3; j++) floor(paint, white, cx, z + j, 2.86, 0.092, 0.03, 0.33);
        } else if (!rear && (i === 4 || i === 6)) {
          floor(paint, 0x3175aa, cx, z + 2, 1.25, 1.22, 0.037);
          floor(access, white, cx, z + 2, 4, 1, 0.041);
        } else if (random() < 0.23 && (z === 20 || z === -114 || (z === 7.45 && Math.abs(cx) > 24) || (z < 0 && Math.abs(cx) > 31)))
          vehicle(cx, z, (rear ? Math.PI : 0) + (random() - 0.5) * 0.064);
      }
      floor(paint, 0x9b4039, k * (begin + count * 1.39), z + (rear ? -2.86 : 2.86), count * 2.78, 0.106, 0.03);
    }
  }
  for (const x of [-57, 57]) {
    for (const z of [-91, -48, -5, 6]) {
      pole(metal, 0x655744, x * 0.88, 0.014, z, 0.31, 0.025);
    }
    for (let z = -118; z < 19; z += 2.8) floor(paint, 0xeeeae4, x, z, 5.45, 0.095, 0.024);
    floor(paint, 0x994137, x - Math.sign(x) * 2.76, -50, 0.105, 138, 0.026);
    for (const z of [-110, -65, -25, 13]) {
      pole(metal, dark, x, 4.8, z, 0.09, 9.6);
      box(metal, dark, x, 9.6, z, 1.4, 0.19, 0.5);
      bed(x, z, 5, 2, 0.07);
    }
  }
  // Masonry boundary and residential backdrop. The skyline is sampled from RealOne's drone frame.
  const fence = surface({ map: tex.brick() }, [1.5, 0.85]);
  box(fence, white, 0, 1.42, -127, 141, 2.84, 0.32);
  box(fence, white, 62, 1.42, -52, 0.34, 2.84, 155);
  // A cylindrical skirt avoids seams between the distant streets. Keep
  // the photo above the ground plane, below the horizon in the skyline.
  const panorama = tex.sample(aerial, 0, 81, 1600, 188);
  panorama.wrapS = T.MirroredRepeatWrapping;
  panorama.repeat.x = 4;
  const skyline = new T.MeshBasicMaterial({ map: panorama, side: T.BackSide, toneMapped: false, fog: true, transparent: true });
  const ring = new T.Mesh(new T.CylinderGeometry(178, 145, 22, 128, 1, true, Math.PI * 0.75), skyline);
  ring.position.set(0, 10, -30);
  m.root.add(ring);
  for (let i = 0; i < 92; i++) {
    const x = random() * 255 - 134;
    plant(x, -128 - random() * 2, 3 + random() * 5, 0, i % 3);
    plant(64 + random() * 61, -128 + random() * 200, 4 + random() * 5, 0, i % 3);
  }
  floor(soil, 0x987957, -97, -49, 69, 143, -0.025);
  for (let i = 0; i < 60; i++) plant(-145 + random() * 24, random() * 325 - 183, 4 + random() * 10, 0, i % 3);
  const sky = new T.MeshBasicMaterial({ map: tex.sky(aerial), fog: false, side: T.BackSide, toneMapped: false });
  const dome = new T.Mesh(new T.SphereGeometry(570, 64, 40), sky);
  dome.position.y = 0;
  m.root.add(dome);
  return { sky, skyline, ring };
}
