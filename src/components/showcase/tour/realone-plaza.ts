import * as T from "three";
import * as tex from "./textures";
import { Model, surface } from "./geometry";
import { grounds } from "./grounds";
import type { Rect, Site } from "./site-types";

// Local +Z points towards Coit Road, +X south. Approximate modelling units only.
// Each tuple records left edge, front, width, depth and bays left-to-right.
// b = awning, B = flush brick, C = capped brick, T = punched-window tower,
// L/R = the two cream corners. The recessed patio wing is a separate run.
type Block = [number, number, number, number, string];
const blocks: Block[] = [
  [-38, 0, 36, 23, "CbBbL"],
  [2, 0, 22, 23, "RbB"],
  [24, -14, 12, 9, "bC"],
  [-37, -48, 32, 16, "bbbbT"],
  [5, -48, 32, 16, "Tbbb"],
  [-37, -90, 34, 20, "bbTbb"],
  [3, -90, 39, 20, "TbTbT"],
];
export async function buildRealonePlaza(path: string): Promise<Site> {
  const [aerial, corner] = await Promise.all(["drone-front", "corner-tower"].map((file) => new T.ImageLoader().loadAsync(path + file + ".jpg")));
  const model = new Model();
  const { box, sheet, pole, random } = model;
  const walls: Rect[] = [];
  const white = 0xffffff,
    dark = 0x252429,
    cream = 0xf2e7d3;
  const matte = surface({ roughness: 0.85 }),
    metal = surface({ roughness: 0.4, metalness: 0.36 });
  const brickMap = tex.brick([82, 70, 65]);
  const brick = surface({ map: brickMap, bumpMap: brickMap, bumpScale: 0.018, roughness: 0.88 }, [1.22, 0.62]);
  const plaster = tex.stucco("#fffdfb");
  const stucco = surface({ map: plaster, bumpMap: plaster, bumpScale: 0.022 }, [2]);
  const membrane = tex.weathered("#e0dfdc", 0.85);
  const roof = surface({ map: membrane, roughness: 0.8 }, [7]);
  const glass = surface({ roughness: 0.11, metalness: 0.55, envMapIntensity: 1.14, emissive: 0xffc083, emissiveIntensity: 0 });
  const lamps = surface({ emissive: 0xffdb9c, emissiveIntensity: 0 });
  const panes = [tex.sample(corner, 365, 704, 235, 144), tex.sample(corner, 368, 555, 249, 93)].map((map) =>
    surface({ map, metalness: 0.4, roughness: 0.12, envMapIntensity: 1.4, emissiveIntensity: 0, emissiveMap: map }),
  );
  const address = (x: number, y: number, z: number, name: string) => {
    const mat = surface({ map: tex.sign(name), alphaTest: 0.35 });
    sheet(mat, dark, x, y, z, 2.25, 0.55);
  };
  function windows(cx: number, y: number, z: number, w: number, h: number, upper = false) {
    box(metal, 0x17171a, cx, y, z, w + 0.12, h + 0.1, 0.09);
    sheet(panes[upper ? 1 : 0], 0xd7dce3, cx, y, z + 0.053, w, h);
    const n = Math.max(2, Math.round(w / 1.05));
    for (let i = 0; i <= n; i++) box(metal, 0x15171a, cx - w / 2 + (i * w) / n, y, z + 0.09, 0.052, h, 0.075);
    box(metal, 0x171819, cx, y + (upper ? 0 : 0.57), z + 0.09, w, 0.055, 0.075);
    if (!upper) {
      const dx = cx + (n % 2 ? w / n / 2 : 0);
      box(metal, dark, dx, 2.35, z + 0.11, (w * 2) / n, 0.07, 0.08);
      for (const k of [-1, 1]) pole(metal, 0xa19884, dx + k * 0.106, 1.27, z + 0.17, 0.019, 0.54);
    }
  }
  function canopy(x: number, z: number, w: number, red: boolean) {
    if (red) {
      box(metal, 0x832329, x, 3.73, z + 0.45, w, 0.085, 1.21, 0.69);
      for (let i = -w / 2; i <= w / 2; i += 0.28) box(metal, 0x60171a, x + i, 3.78, z + 0.49, 0.029, 0.035, 1.2, 0.69);
      box(metal, 0x57171b, x, 3.31, z + 0.92, w, 0.12, 0.07);
    } else {
      box(metal, dark, x, 3.4, z + 0.68, w, 0.15, 1.36);
      for (let i = -w / 2; i <= w / 2; i += 0.46) box(metal, 0x86878a, x + i, 3.48, z + 0.67, 0.034, 0.04, 1.3);
      for (const k of [-1, 1]) box(metal, dark, x + k * (w / 2 - 0.38), 3.89, z + 0.61, 0.038, 0.038, 1.53, 0.65);
    }
  }
  function bay(x: number, z: number, w: number) {
    box(brick, white, x, 0.65, z + 0.03, w, 1.3, 0.078);
    windows(x, 1.65, z + 0.14, w * 0.72, 2.96);
    canopy(x, z + 0.1, w * 0.82, true);
    for (const k of [-1, 1]) {
      box(metal, dark, x + k * w * 0.455, 3.19, z + 0.12, 0.17, 0.22, 0.14);
      box(lamps, 0xc3b89f, x + k * w * 0.455, 3.08, z + 0.13, 0.13, 0.04, 0.11);
    }
  }
  for (const [left, front, width, depth, run] of blocks) {
    walls.push({ x0: left - 0.55, x1: left + width + 0.55, z0: front - depth - 0.6, z1: front + 1.25 });
    model.at([left, 0, front], 0, () => {
      const h = 6.48,
        mid = width / 2;
      box(stucco, cream, mid, 2.79, -depth / 2, width, 5.58, depth);
      box(roof, white, mid, 5.59, -depth / 2, width - 0.12, 0.05, depth - 0.1);
      for (const side of [0, 1]) {
        const end = side * (width - 0.2) + 0.1;
        box(stucco, cream, end, 6, -depth / 2, 0.2, 1, depth);
        box(stucco, cream, mid, 6, -0.1 - side * (depth - 0.2), width, 1, 0.2);
        box(metal, 0xb4aa99, end, 6.52, -depth / 2, 0.26, 0.06, depth);
        box(metal, 0xb4aa99, mid, 6.52, -0.1 - side * (depth - 0.2), width, 0.06, 0.26);
        if (!side) for (let i = 0; i < 3; i++) box(stucco, 0xc4ae94, mid, h - 0.09 - i * 0.18, 0.03, width, 0.16, 0.09);
        if ((run === "RbB" && side === 1) || (run === "bC" && side === 0)) continue;
        model.at([side * width, 0, -depth / 2], side ? Math.PI / 2 : -Math.PI / 2, () => {
          const towerSide = run[side ? run.length - 1 : 0] !== "b";
          if (towerSide) {
            if (depth > 13) bay((side ? 1 : -1) * depth * 0.31, 0, depth * 0.29);
          } else for (const k of [-1, 1]) bay(k * depth * 0.21, 0, depth * 0.34);
        });
      }
      for (let i = 3; i < width - 1; i += 6.7) {
        box(metal, 0x888276, i, 1.23, -depth - 0.04, 1.23, 2.46, 0.12);
        box(metal, 0xbbb5a8, i, 1.19, -depth - 0.11, 1.07, 2.36, 0.04);
        box(metal, 0x969693, i + 1, 2.95, -depth - 0.11, 0.11, 5.9, 0.14);
      }
      for (let i = 2; i < width; i += 2) box(matte, 0xbdbbb8, i, 5.62, -depth / 2, 0.021, 0.012, depth - 0.4);
      for (let i = 0; i < Math.floor(width / 6.5); i++) {
        const x = 2.8 + i * 6.5,
          z = -depth + 1.9 + random() * 3;
        box(metal, 0x686765, x, 5.72, z, 1.67, 0.2, 1.25);
        box(matte, 0xc5c4be, x, 6.06, z, 1.58, 0.62, 1.18);
        pole(metal, 0x47484a, x, 6.4, z, 0.41, 0.066);
        for (let j = 0; j < 6; j++) box(metal, 0x626469, x, 5.88 + j * 0.065, z + 0.6, 1.41, 0.035, 0.025);
        if (run === "RbB") pole(metal, 0xb9c1c5, x, 6.95, z - 1, 0.34, 2.65);
      }
      const weight = (s: string) => (s === "b" ? 1 : s === "L" || s === "R" ? 1.52 : 1.22);
      const unit = width / [...run].reduce((n, s) => n + weight(s), 0);
      let start = 0;
      for (const [index, kind] of [...run].entries()) {
        const w = unit * weight(kind),
          x = start + w / 2;
        if (kind === "b") {
          bay(x, 0, w);
          if (run[index - 1] === "b" && run === "bbbbT") box(brick, white, start, 3.3, 0.14, 1.32, 6.6, 0.41);
        } else {
          const corner = kind === "L" || kind === "R",
            tall = kind === "T",
            cap = kind !== "B";
          const height = corner ? 9.45 : tall ? 8.13 : 7.65,
            d = Math.min(depth - 0.4, w * 0.96);
          const face = corner ? 0.59 : 0.46;
          box(corner ? stucco : brick, corner ? cream : white, x, height / 2, face - d / 2, w + 0.045, height, d);
          if (cap) {
            box(metal, 0x251f20, x, height + 0.46, face - d / 2, w + 1.4, 0.9, d + 1.5);
            box(roof, white, x, height + 0.93, face - d / 2, w + 1.12, 0.05, d + 1.22);
          } else {
            box(metal, dark, x, height, face - d / 2, w + 0.08, 0.11, d + 0.1);
            box(roof, white, x, height + 0.065, face - d / 2, w - 0.23, 0.03, d - 0.23);
          }
          if (corner) {
            const dir = kind === "R" ? 1 : -1;
            const cx = x - dir * w * 0.13;
            box(stucco, cream, x, 7.93, face + 0.23, w + 0.22, 1.32, 0.58);
            box(stucco, cream, x + dir * (w / 2 - 0.72), 3.7, face + 0.25, 1.46, 7.4, 0.6);
            address(cx - dir * 1.62, 6.86, face + 0.05, dir > 0 ? "9964" : "10010");
            windows(x, 8.99, face + 0.03, w - 0.44, 0.73, true);
            windows(cx, 1.6, face + 0.06, w * 0.63, 2.94);
            windows(cx, 4.9, face + 0.06, w * 0.63, 2.25, true);
            canopy(cx, face + 0.15, w * 0.83, false);
            model.at([x - (dir * w) / 2, 0, face - d / 2], (-dir * Math.PI) / 2, () => {
              windows(0, 1.6, 0.06, d - 0.74, 2.94);
              windows(0, 4.9, 0.06, d - 0.74, 2.25, true);
              windows(0, 8.99, 0.05, d - 0.46, 0.7, true);
              box(stucco, cream, 0, 7.93, 0.23, d, 1.32, 0.58);
              canopy(0, 0.15, d + 0.18, false);
            });
          } else {
            if (tall) {
              box(metal, 0x842127, x, height - 0.17, face - d / 2, w + 0.045, 0.34, d + 0.045);
              box(stucco, cream, x, 1.82, face + 0.045, w * 0.74, 3.64, 0.11);
              for (const k of [-1, 0, 1]) box(glass, 0x475764, x + k * w * 0.19, 6.38, face + 0.055, 0.57, 0.58, 0.11);
            } else windows(x, 4.83, face + 0.06, w * 0.65, 2.16, true);
            windows(x, 1.64, face + 0.13, w * 0.65, 2.92);
            canopy(x, face + 0.18, w * 0.78, false);
            for (const dir of [-1, 1]) {
              if (dir < 0 ? index !== 0 : index !== run.length - 1) continue;
              model.at([x + (dir * w) / 2, 0, face - d / 2], (dir * Math.PI) / 2, () => {
                windows(0, 1.64, 0.11, d * 0.65, 2.91);
                canopy(0, 0.18, d * 0.78, false);
                if (tall) for (const k of [-1, 0, 1]) box(glass, 0x46596a, k * d * 0.2, 6.38, 0.06, 0.57, 0.58, 0.14);
              });
            }
          }
        }
        start += w;
      }
      if (run === "bbbbT") address(1.04, 5.51, 0.09, "10030");
    });
  }
  const { sky, skyline, ring } = grounds(model, aerial, lamps, walls);
  const root = model.finish();
  const spill = new T.Group();
  const pool = new T.MeshBasicMaterial({ map: tex.spotlight(), transparent: true, blending: T.AdditiveBlending, depthWrite: false, color: 0xffbb66 });
  for (const [left, z, width] of blocks)
    for (let i = 3; i < width; i += 6) {
      const plane = new T.Mesh(new T.PlaneGeometry(8, 6), pool);
      plane.rotation.x = -Math.PI / 2;
      plane.position.set(left + i, 0.22, z + 1.35);
      spill.add(plane);
    }
  for (const x of [-49, -23, 30, 55]) {
    const circle = new T.Mesh(new T.PlaneGeometry(19, 17), pool);
    circle.position.set(x, 0.2, 24);
    circle.rotation.x = -Math.PI / 2;
    spill.add(circle);
  }
  spill.visible = false;
  root.add(spill);
  for (const mat of panes) mat.emissive.setHex(0xffb969);
  return { root, walls, glass: [glass, ...panes], lamps, sky, skyline, ring, spill };
}
