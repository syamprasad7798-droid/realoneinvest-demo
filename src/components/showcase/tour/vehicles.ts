import * as T from "three";
import { Model, surface, type Point } from "./geometry";
import type { Rect } from "./site-types";

// Lofts run from the tail to the nose. Soft shoulders and creased sills
// catch highlights continuously across the front fenders and the doors.
function loft(rings: Point[][]) {
  const g = new T.BufferGeometry(),
    n = rings[0].length,
    indices: number[] = [];
  const xyz = rings.flat(2);
  for (let j = 0; j < rings.length - 1; j++)
    for (let i = 0; i < n; i++) {
      const a = j * n + i,
        b = j * n + ((i + 1) % n);
      indices.push(a, b, a + n, b, b + n, a + n);
    }
  const end = (rings.length - 1) * n;
  for (let i = 1; i < n - 1; i++) indices.push(0, i + 1, i, end, end + i, end + i + 1);
  g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(new Float32Array((xyz.length / 3) * 2), 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

export function parkingFleet(m: Model, walls: Rect[], shadow: T.MeshBasicMaterial) {
  const { box, floor } = m;
  const paint = new T.MeshPhysicalMaterial({ vertexColors: true, metalness: 0.48, roughness: 0.29, clearcoat: 0.9, clearcoatRoughness: 0.12 });
  const glass = surface({ metalness: 0.64, roughness: 0.08 });
  paint.userData.clearFinish = true;
  glass.userData.clearFinish = true;
  const chrome = surface({ metalness: 0.76, roughness: 0.23 });
  const rubber = surface({ roughness: 0.8 }),
    lamp = surface({ metalness: 0.2, roughness: 0.16 });
  const black = 0x101214,
    silver = 0xc6c9c9;
  const palette = [0x3d536b, 0xf4f3ec, 0x8b999f, 0x382324, 0xeeeef0, 0x172a47, 0xb8b9b8, 0x151617];
  let serial = 0;
  function park(x: number, z: number, yaw: number) {
    const number = serial++;
    const suv = number % 3 !== 1;
    const colour = palette[number % palette.length];
    const h = suv ? 1.68 : 1.44,
      belt = suv ? 1.06 : 0.93;
    const axle = suv ? 1.44 : 1.36,
      radius = suv ? 0.365 : 0.335;
    const trim = 0x25282a;
    const front = 1.15,
      rear = suv ? -1.96 : -1.83,
      roofEnd = suv ? -1.74 : -1.08;
    walls.push({ x0: x - 1.26, x1: x + 1.26, z0: z - 2.57, z1: z + 2.57 });
    m.at([x, 0, z], yaw, () => {
      floor(shadow, 0xffffff, 0, 0, 3.7, 7.3, 0.06);
      floor(shadow, 0xffffff, 0, 0, 2.9, 5.7, 0.061);
      const sections = [
        [-2.32, 0.7, -0.13],
        [-2.29, 0.815, -0.065],
        [-2.14, 0.92, 0.012],
        [-1.84, 0.957, 0.022],
        [-1.5, 0.966, 0.019],
        [-0.86, 0.937, 0.012],
        [-0.2, 0.931, 0],
        [0.74, 0.942, -0.017],
        [1.37, 0.963, -0.034],
        [1.78, 0.944, -0.071],
        [2.12, 0.894, -0.144],
        [2.27, 0.793, -0.207],
        [2.31, 0.68, -0.226],
      ];
      const shell = sections.map(([d, w, fall]) => {
        const top = belt + fall,
          base = 0.214 + Math.max(0, Math.abs(d) - 1.95) * 0.22;
        const flank: Point[] = [
          [w * 0.91, base, d],
          [w * 0.987, base + 0.067, d],
          [w * 0.993, 0.47, d],
          [w, 0.625, d],
          [w * 0.996, top - 0.132, d],
          [w * 0.977, top - 0.062, d],
          [w * 0.933, top - 0.016, d],
          [w * 0.79, top + 0.012, d],
          [w * 0.42, top + 0.032, d],
        ];
        return [
          ...flank,
          ...flank
            .slice()
            .reverse()
            .map(([x, y, z]): Point => [-x, y, z]),
        ];
      });
      m.add(loft(shell), paint, colour, 0, 0, 0);
      const cabin = [
        [rear, 0.78, belt + 0.03],
        [rear + 0.09, 0.84, belt + 0.16],
        [roofEnd, 0.855, h - 0.103],
        [roofEnd + 0.16, 0.858, h - 0.037],
        [-0.44, 0.861, h - 0.014],
        [0.18, 0.858, h - 0.032],
        [0.38, 0.858, h - 0.091],
        [front - 0.18, 0.87, belt + 0.166],
        [front, 0.866, belt - 0.004],
      ];
      const windows = cabin.map(([d, w, top]): Point[] => {
        const y = belt - 0.048,
          edge = top - 0.036,
          r = w - (top - y) * 0.237;
        return [
          [w, y, d],
          [w - 0.015, y + 0.045, d],
          [r, edge, d],
          [r - 0.05, top, d],
          [0, top + 0.025, d],
          [-r + 0.05, top, d],
          [-r, edge, d],
          [-w + 0.015, y + 0.045, d],
          [-w, y, d],
        ];
      });
      m.add(loft(windows), glass, 0x283845, 0, 0, 0);
      function strip(mat: T.MeshStandardMaterial, col: number, a: Point, b: Point, r: number) {
        const v = new T.Vector3(...b).sub(new T.Vector3(...a));
        const g = new T.CylinderGeometry(r, r, v.length(), 6);
        g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize()));
        m.add(g, mat, col, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
      }
      const roof = [
        [roofEnd - 0.04, h - 0.083],
        [roofEnd + 0.15, h - 0.016],
        [-0.44, h + 0.007],
        [0.19, h - 0.01],
        [0.405, h - 0.083],
      ];
      m.add(
        loft(
          roof.map(([d, top]): Point[] => [
            [0.72, top - 0.073, d],
            [0.7, top - 0.021, d],
            [0.57, top + 0.004, d],
            [0, top + 0.031, d],
            [-0.57, top + 0.004, d],
            [-0.7, top - 0.021, d],
            [-0.72, top - 0.073, d],
          ]),
        ),
        paint,
        colour,
        0,
        0,
        0,
      );
      for (const k of [-1, 1]) {
        // Windshield pillars, door breaks and beltline
        const outer = k * 0.866,
          upper = k * 0.718;
        strip(paint, colour, [outer, belt + 0.005, front], [upper, h - 0.09, 0.38], 0.048);
        strip(paint, colour, [outer, belt + 0.045, rear], [upper, h - 0.08, roofEnd], suv ? 0.083 : 0.098);
        strip(rubber, black, [outer, belt, -0.36], [upper, h - 0.059, -0.42], 0.052);
        strip(chrome, silver, [outer, belt + 0.016, rear], [outer, belt - 0.011, front], 0.016);
        for (let i = 1; i < roof.length; i++)
          strip(paint, colour, [upper, roof[i - 1][1] - 0.041, roof[i - 1][0]], [upper, roof[i][1] - 0.041, roof[i][0]], 0.037);
        if (suv) {
          strip(rubber, trim, [outer, belt, -1.3], [upper, h - 0.068, -1.16], 0.034);
          strip(chrome, 0x7f858b, [k * 0.53, h + 0.045, -1.58], [k * 0.53, h + 0.065, 0.145], 0.029);
        }
        box(rubber, trim, k * 0.926, 0.249, 0, 0.074, 0.128, 2.12);
        strip(paint, colour, [k * 0.948, belt - 0.082, -1.84], [k * 0.954, belt - 0.104, 1.59], 0.013);
        strip(chrome, 0x878786, [k * 0.824, belt - 0.104, 1.87], [k * 0.41, belt - 0.16, 2.17], 0.012);
        for (const dz of [-1.16, 0.05]) box(chrome, 0xb2b9c0, k * 0.963, belt - 0.139, dz, 0.043, 0.043, 0.176);
        box(chrome, 0x85898a, k * 0.959, 0.295, 0, 0.019, 0.024, 1.89);
        for (const dz of [-0.41, 0.92]) {
          strip(rubber, trim, [k * 0.943, 0.3, dz], [k * 0.945, belt - 0.08, dz], 0.007);
        }
        box(rubber, black, k * 0.937, belt + 0.063, 0.72, 0.22, 0.065, 0.087);
        const mirror = new T.SphereGeometry(0.116, 12, 8).scale(1.14, 0.61, 0.85);
        m.add(mirror, paint, colour, k * 1.031, belt + 0.134, 0.72);
        box(chrome, silver, k * 1.033, belt + 0.129, 0.645, 0.163, 0.078, 0.018);
        for (const end of [-1, 1]) {
          const d = end * axle;
          const disk = (material: T.MeshStandardMaterial, tint: number, offset: number, r: number, depth: number) =>
            m.add(new T.CylinderGeometry(r, r, depth, 28), material, tint, k * offset, radius, d, 0, 0, Math.PI / 2);
          disk(rubber, black, 0.857, radius, 0.235);
          disk(rubber, 0x202225, 0.964, radius * 0.963, 0.054);
          disk(chrome, 0x35383b, 0.994, radius * 0.673, 0.014);
          disk(chrome, silver, 1.014, 0.071, 0.042);
          m.add(new T.TorusGeometry(radius * 0.675, 0.014, 6, 26), chrome, silver, k * 1.008, radius, d, 0, Math.PI / 2);
          m.add(new T.TorusGeometry(radius + 0.027, 0.024, 6, 28, Math.PI), rubber, suv ? trim : black, k * 0.96, radius, d, 0, Math.PI / 2);
          for (let i = 0; i < 10; i++) {
            const a = (i * Math.PI) / 5 + (i % 2) * 0.115;
            box(chrome, 0xd3d5d9, k * 1.009, radius + 0.138 * Math.cos(a), d + 0.138 * Math.sin(a), 0.025, radius * 0.53, 0.029, a);
          }
          floor(shadow, 0xffffff, k * 0.856, d, 0.78, 0.95, 0.066);
        }
        // Swept headlamp housings and rear clusters.
        const y = belt - 0.29;
        for (const end of [-1, 1]) {
          const tail = end < 0;
          const ly = tail ? belt - 0.15 : y;
          box(rubber, black, k * 0.62, ly, end * 2.311, 0.421, 0.139, 0.087, 0, k * end * 0.31);
          box(lamp, tail ? 0xa51d1f : 0xc1d1d9, k * 0.62, ly, end * 2.336, 0.39, 0.092, 0.069, 0, k * end * 0.31);
          box(lamp, tail ? 0xf64130 : 0xf8ffff, k * 0.62, ly + 0.032, end * 2.37, 0.343, 0.025, 0.027, 0, k * end * 0.31);
        }
        box(rubber, black, k * 0.687, 0.39, 2.276, 0.204, 0.1, 0.03, 0, k * 0.28);
        box(chrome, silver, k * 0.687, 0.4, 2.3, 0.114, 0.022, 0.024, 0, k * 0.28);
      }
      box(rubber, black, 0, belt - 0.37, 2.321, 0.877, 0.254, 0.044);
      box(chrome, silver, 0, belt - 0.21, 2.314, 0.84, 0.019, 0.019);
      box(rubber, trim, 0, 0.291, 2.292, 1.438, 0.138, 0.113);
      for (const k of [-1, 1]) {
        box(rubber, black, k * 0.62, 0.45, 2.309, 0.341, 0.178, 0.08, 0, k * 0.207);
        for (let i = 0; i < 3; i++) box(chrome, 0x7a7571, k * 0.626, 0.42 + i * 0.037, 2.351, 0.256, 0.013, 0.015, 0, k * 0.207);
        box(rubber, black, k * 0.82, belt - 0.258, 2.19, 0.066, 0.107, 0.233, 0, k * 0.436);
        box(lamp, 0xf3dabe, k * 0.841, belt - 0.243, 2.179, 0.049, 0.043, 0.203, 0, k * 0.465);
        strip(rubber, trim, [k * 0.71, belt + 0.026, 1.114], [k * 0.12, belt + 0.047, 1.08], 0.018);
        strip(rubber, trim, [k * 0.08, belt + 0.06, 1.072], [k * 0.555, belt + 0.167, 0.971], 0.011);
      }
      box(chrome, 0x686b70, 0, belt - 0.145, -2.325, 1.05, 0.048, 0.036);
      for (let i = 0; i < 5; i++) box(chrome, i === 4 ? silver : 0x46494b, 0, belt - 0.464 + i * 0.047, 2.345, 0.833, 0.016, 0.014);
      box(rubber, trim, 0, 0.367, 2.316, 0.965, 0.105, 0.041);
      box(chrome, 0x969b9e, 0, 0.291, 2.317, 1.18, 0.027, 0.028);
      box(rubber, trim, 0, 0.285, -2.304, 1.42, 0.11, 0.046);
      for (const k of [-1, 1]) {
        box(rubber, trim, 0, 0.553, k * 2.35, 0.379, 0.192, 0.024);
        box(lamp, 0xe2e0d9, 0, 0.553, k * 2.366, 0.339, 0.148, 0.015);
      }
    });
  }
  return park;
}
