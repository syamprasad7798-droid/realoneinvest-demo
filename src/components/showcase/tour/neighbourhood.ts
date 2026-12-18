import * as T from "three";
import { Model, surface, type Point } from "./geometry";
import { brick, weathered } from "./textures";

// Near-field context only. These are variations on the hipped and gabled
// rooflines visible across the boundary, not surveyed parcel footprints.
export function neighbourhood(m: Model, north = false) {
  const { box, random } = m;
  const tile = surface({ map: weathered("#989796", 1.6), side: T.DoubleSide }, [4, 3]);
  const masonry = surface({ map: brick([162, 141, 119]) }, [1.48, 0.8]);
  const trim = surface(),
    windows = surface({ metalness: 0.48, roughness: 0.21 });
  const linen = 0xe9e3d9;
  function hip(x: number, y: number, z: number, w: number, d: number, rise: number, colour: number, rotate = false) {
    m.at([x, y, z], rotate ? Math.PI / 2 : 0, () => {
      const u = w / 2,
        v = d / 2,
        ridge = Math.max(0.28, u - v * 0.82);
      const corners: Point[] = [
        [-u, 0, v],
        [u, 0, v],
        [u, 0, -v],
        [-u, 0, -v],
        [-ridge, rise, 0],
        [ridge, rise, 0],
      ];
      const g = new T.BufferGeometry();
      const triangles = [0, 1, 5, 0, 5, 4, 1, 2, 5, 2, 3, 4, 2, 4, 5, 3, 0, 4];
      const coordinates = triangles.flatMap((i) => corners[i]);
      g.setAttribute("position", new T.Float32BufferAttribute(coordinates, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(new Float32Array(triangles.length * 2), 2));
      g.setIndex(triangles.map((_, i) => i));
      g.computeVertexNormals();
      m.add(g, tile, colour, 0, 0, 0);
      box(trim, 0x443f39, 0, -0.09, 0, w, 0.18, d);
      box(trim, colour, 0, rise, 0.005, ridge * 2, 0.085, 0.11);
    });
  }
  function house(x: number, z: number, yaw: number, centre = false) {
    const two = centre || random() > 0.33;
    const h = two ? 6.12 : 3.46,
      w = 11.4 + random() * 3.4,
      d = 10 + random() * 2.2;
    const roof = [0x736d69, 0x898582, 0x948b81, 0x635e59, 0x827c76][Math.floor(random() * 5)];
    const paint = [0xd8d4c9, 0xc4b39c, 0xb1a59a, 0xe1ded7, 0xc6c5c2][Math.floor(random() * 5)];
    const wing = (random() < 0.5 ? -1 : 1) * w * 0.25;
    m.at([x, 0, z], yaw, () => {
      box(masonry, 0xf9eae4, 0, 1.64, 0, w, 3.28, d);
      if (two) box(trim, paint, 0, 4.66, 0, w, 2.92, d);
      hip(0, h, 0, w + 0.85, d + 0.92, 2.73 + random() * 0.95, roof);
      box(trim, paint, wing, h * 0.5, d * 0.5, w * 0.39, h, 3.58);
      hip(wing, h - 0.02, d * 0.43, 8.35, w * 0.39 + 0.75, 2.14, roof, true);
      // Projecting eaves and divided windows on the side facing the plaza.
      for (const offset of [-0.37, -0.18, 0.18, 0.37]) {
        const side = offset * wing > 0;
        const cx = side ? wing + Math.sign(offset) * (Math.abs(offset) > 0.22 ? 0.94 : -0.94) : offset * w;
        const f = d / 2 + (side ? 1.79 : 0);
        for (const y of two ? [1.73, 4.78] : [1.73]) {
          box(trim, linen, cx, y, f + 0.035, 1.43, 1.54, 0.12);
          box(windows, random() > 0.35 ? 0x384656 : 0x645d58, cx, y, f + 0.115, 1.25, 1.36, 0.055);
          box(trim, linen, cx, y + 0.19, f + 0.16, 1.34, 0.045, 0.055);
          box(trim, linen, cx, y, f + 0.15, 0.04, 1.39, 0.055);
        }
      }
      if (two) hip(-wing, 3.16, d * 0.57, w * 0.48, 3.32, 0.95, roof);
      box(masonry, 0xe7d5ca, -w * 0.31, h - 0.34, -1.6, 0.98, 4.9, 0.78);
      box(trim, 0x554f49, -w * 0.31, h + 2.14, -1.6, 1.11, 0.15, 0.88);
      for (let i = 0; i < 3; i++) m.pole(trim, 0x605955, random() * 6 - 3, h + 2.1, random() * 3, 0.105, 1.41);
    });
  }
  if (north) {
    for (let i = -8; i <= 8; i++) house(i * 17.8, -144 - random() * 4, 0, i === 0);
    // A second residential street bridges the gap to the aerial backdrop.
    for (const z of [-162, -208]) {
      box(trim, 0x98938a, 0, -0.045, z, 352, 0.12, 8.6);
      for (const k of [-1, 1]) box(trim, 0xc9bdab, 0, 0.07, z + k * 4.3, 352, 0.14, 0.23);
    }
    for (let i = -9; i <= 9; i++) {
      const x = i * 17.8;
      box(trim, 0xbbb2a2, x, -0.02, -154, 4.6, 0.08, 8);
      if (i === 0) continue;
      for (const z of [-177, -194]) {
        const h = random() > 0.45 ? 6.1 : 3.65;
        const w = 12 + random() * 2.3;
        box(masonry, 0xf1e2cf, x, h / 2, z, w, h, 10.4);
        hip(x, h, z, w + 0.9, 11.2, 3 + random(), random() > 0.8 ? 0xb97854 : 0x706965);
        box(trim, 0xc3baa9, x, 0, z + (z === -177 ? 8 : -8), 4.6, 0.05, 6.2);
      }
    }
    box(trim, 0x918e88, 0, -0.03, -186, 8, 0.12, 47);
    for (let i = 0; i < 8; i++) house(-155 + i * 5.5, -4 - i * 17.5, Math.PI / 2 - 0.31);
    for (let x = -130; x < 135; x += 8.5) {
      box(masonry, 0xa3968d, x, 1.49, -126.9, 0.51, 2.98, 0.52);
      box(trim, 0xb6aaa0, x, 3, -126.9, 0.66, 0.14, 0.66);
    }
    box(trim, 0xa29483, 0, 2.86, -127, 270, 0.12, 0.46);
    return;
  }
  for (let i = -4; i <= 4; i++) house(i * 17.8, -142 - random() * 3, 0, i === 0);
  for (let i = -4; i <= 4; i++) house(83 + random() * 5, -48 + i * 17.5, -Math.PI / 2);
  // A service road and buffer run alongside the south boundary.
  box(trim, 0x918878, 71, -0.038, -51, 7.8, 0.113, 151);
  for (const x of [67, 75]) box(trim, 0xb6aa97, x, 0.08, -51, 0.2, 0.16, 151);
  for (let z = -123; z < 20; z += 8.1) {
    box(masonry, 0x9e8c84, 62, 1.49, z, 0.57, 2.98, 0.56);
    box(trim, 0xa29483, 62, 3, z, 0.65, 0.14, 0.71);
  }
  for (let x = -70; x < 62; x += 8.5) {
    box(masonry, 0xa3968d, x, 1.49, -126.9, 0.51, 2.98, 0.52);
    box(trim, 0xb6aaa0, x, 3, -126.9, 0.66, 0.14, 0.66);
  }
  box(trim, 0xa29483, 0, 2.86, -127, 141, 0.12, 0.46);
  box(trim, 0xa29483, 62, 2.86, -52, 0.47, 0.12, 155);
}
