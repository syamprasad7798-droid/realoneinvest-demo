import * as T from "three";
import * as tex from "./textures";
import { Model, surface } from "./geometry";
import { northDrive } from "./lexington-north";
import { coitRoad } from "./coit-road";
import { grounds } from "./grounds";
import type { Rect, Site } from "./site-types";

// Local +Z points towards Coit Road, +X south. Approximate modelling units only.
// Each tuple records left edge, front, width, depth and bays left-to-right.
// b = awning, B = flush brick, C = capped brick, T = punched-window tower,
// L/R = the two cream corners. The recessed patio wing is a separate run.
type Block = [number, number, number, number, string];
const original: Block[] = [
  [-38, 0, 36, 23, "CbBbL"],
  [2, 0, 22, 23, "RbB"],
  [24, -14, 12, 9, "bC"],
  [-37, -48, 32, 16, "bbbT"],
  [5, -48, 32, 16, "Tbbb"],
  [-37, -90, 34, 20, "bbTbb"],
  [3, -90, 39, 20, "TbTbT"],
];
// Nine independent footprints traced from the overhead photograph, with the
// drive at x=0. G/H are left/right glazed end towers, P a smaller corner.
const extension: Block[] = [
  [-95, 0, 12, 23, "bP"],
  [-69, 0, 55, 20, "GbBBbH"],
  [14, 0, 40, 19, "TbTbT"],
  [61, 0, 52, 18, "GbBBbH"],
  [-84, -48, 70, 17.5, "GbfBBfbH"],
  [18, -48, 36, 18, "bbTbb"],
  [61, -48, 36, 18, "bbTbb"],
  [-66, -91, 52, 18, "GbBBbH"],
  [12, -92, 21, 19, "Pfb"],
];

// Cancel outstanding image transfers on navigation, timeout or a failed sibling.
function loadPhoto(url: string, signal: AbortSignal) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    signal.throwIfAborted();
    const image = new Image();
    const release = () => {
      signal.removeEventListener("abort", cancel);
      image.onload = image.onerror = null;
    };
    function cancel() {
      release();
      image.removeAttribute("src");
      reject(signal.reason);
    }
    signal.addEventListener("abort", cancel, { once: true });
    image.onload = () => {
      release();
      resolve(image);
    };
    image.onerror = () => {
      release();
      reject(new Error("Tour image unavailable"));
    };
    image.src = url;
  });
}

export async function buildRealonePlaza(path: string, signal: AbortSignal, includeVehicles = true): Promise<Site> {
  const [aerial, corner, north, south, gateway, entrance, skylinePhoto] = await Promise.all(
    ["drone-front", "corner-tower", "front-10030", "front-9984", "gateway", "entrance", "north-overview"].map((file) =>
      loadPhoto(path + file + ".jpg", signal),
    ),
  );
  signal.throwIfAborted();
  const model = new Model();
  const { box, sheet, pole, random } = model;

  const white = 0xffffff,
    dark = 0x252429,
    cream = 0xf2e7d3;
  const matte = surface({ roughness: 0.85 }),
    metal = surface({ roughness: 0.4, metalness: 0.36 });
  const brickMap = tex.brick([67, 61, 58]);
  const brick = surface({ map: brickMap, bumpMap: brickMap, bumpScale: 0.018, roughness: 0.88 }, [1.22, 0.62]);
  const plaster = tex.stucco("#fffdfb");
  const stucco = surface({ map: plaster, bumpMap: plaster, bumpScale: 0.022 }, [2]);
  const membrane = tex.weathered("#e0dfdc", 0.85);
  const roof = surface({ map: membrane, roughness: 0.8 }, [7]);
  const glass = surface({ roughness: 0.11, metalness: 0.55, envMapIntensity: 1.14, emissive: 0xffc083, emissiveIntensity: 0 });
  const lamps = surface({ emissive: 0xffdb9c, emissiveIntensity: 0 });
  // Keep individual reflection and interior patterns from each elevation. Texture
  // coordinates below refer to the original 1600px frames and the 1920px gateway.
  const panes = [
    tex.sample(corner, 365, 704, 235, 144),
    tex.sample(corner, 368, 555, 249, 93),
    tex.sample(north, 155, 641, 158, 129),
    tex.sample(north, 439, 642, 162, 129),
    tex.sample(south, 638, 619, 165, 123),
    tex.sample(south, 1227, 617, 161, 126),
    tex.sample(gateway, 1080, 490, 317, 128),
    tex.sample(north, 1148, 648, 216, 130),
    tex.sample(entrance, 1356, 575, 197, 415),
    tex.sample(entrance, 1321, 177, 189, 243),
  ].map((map) => surface({ map, metalness: 0.15, roughness: 0.1, envMapIntensity: 0.94, emissiveIntensity: 0, emissiveMap: map }));
  // Broad, soft contact shading remains visible on the shaded walkways.
  const shade = new T.MeshBasicMaterial({ map: tex.contact(), transparent: true, depthWrite: false, vertexColors: true, opacity: 0.69 });
  shade.userData.shadow = false;
  const address = (x: number, y: number, z: number, name: string) => {
    const mat = surface({ map: tex.sign(name), alphaTest: 0.35 });
    sheet(mat, dark, x, y, z, 2.25, 0.55);
  };
  let door = 0;
  function windows(cx: number, y: number, z: number, w: number, h: number, upper = false, pane = upper ? 1 : 2 + (door++ % 4)) {
    box(metal, 0x17171a, cx, y, z, w + 0.12, h + 0.1, 0.09);
    // Fit narrow source panels between mullions to avoid scaling a single image
    // across the full length of the walkway.
    const n = w < 1.4 ? 1 : Math.max(3, Math.round(w / 1.05));
    if (pane >= 8) {
      const panel = w / n;
      for (let i = 0; i < n; i++) {
        const geometry = new T.PlaneGeometry(panel, h);
        const uv = geometry.attributes.uv;
        // Sample clear areas on either side of the construction sticker.
        const [start, end] = i % 3 === 0 ? [0.04, 0.305] : i % 3 === 1 ? [0.95, 0.73] : [0.29, 0.015];
        for (let j = 0; j < uv.count; j++) uv.setX(j, start + uv.getX(j) * (end - start));
        model.add(geometry, panes[pane], [0xf5fbff, 0xe2f3ff, 0xffffff][i % 3], cx - w / 2 + panel * (i + 0.5), y, z + 0.053);
      }
    } else sheet(panes[pane], 0xf7f9ff, cx, y, z + 0.053, w, h);
    // Reveal, sill and recessed glass on both glazed levels.
    for (const k of [-1, 1]) box(metal, 0x29292b, cx + k * (w / 2 + 0.035), y, z + 0.077, 0.065, h + 0.1, 0.13);
    box(metal, 0x49494a, cx, y - h / 2, z + 0.093, w + 0.18, 0.064, 0.17);

    for (let i = 0; i <= n; i++) box(metal, 0x15171a, cx - w / 2 + (i * w) / n, y, z + 0.09, 0.052, h, 0.075);
    box(metal, 0x171819, cx, y + (upper ? 0 : 0.57), z + 0.09, w, 0.055, 0.075);
    if (!upper && n > 1) {
      const dx = cx + (n % 2 ? w / n / 2 : 0);
      box(metal, dark, dx, 2.35, z + 0.11, (w * 2) / n, 0.07, 0.08);
      for (const k of [-1, 1]) pole(metal, 0xa19884, dx + k * 0.106, 1.27, z + 0.17, 0.019, 0.54);
    }
  }
  function canopy(x: number, z: number, w: number, red: boolean, silver = false) {
    sheet(shade, white, x, 3.27, z + 0.022, w * 1.39, 1.32);
    if (red) {
      for (let i = -w / 2 + 0.08; i < w / 2; i += 0.92) {
        box(metal, dark, x + i, 3.298, z + 0.47, 0.047, 0.05, 0.93);
        box(metal, dark, x + i, 3.72, z + 0.019, 0.043, 0.889, 0.047);
        box(metal, dark, x + i, 3.695, z + 0.435, 0.038, 0.048, 1.18, 0.69);
      }
      box(metal, 0x82242b, x, 3.73, z + 0.45, w, 0.085, 1.21, 0.69);
      for (let i = -w / 2; i <= w / 2; i += 0.28) box(metal, 0x60171a, x + i, 3.78, z + 0.49, 0.029, 0.035, 1.2, 0.69);
      box(metal, 0x501419, x, 3.31, z + 0.92, w, 0.12, 0.07);
    } else {
      const edge = silver ? 0xadb8c0 : dark;
      box(metal, edge, x, 3.42, z + 0.68, w, 0.095, 1.36);
      for (const k of [-1, 1]) {
        box(metal, edge, x + k * (w / 2 - 0.035), 3.47, z + 0.68, 0.065, 0.17, 1.36);
        box(lamps, 0xf2efe4, x + k * w * 0.26, 3.365, z + 0.89, 0.21, 0.02, 0.12);
      }
      if (silver) {
        for (let i = -w / 2 + 0.07; i < w / 2; i += 0.92) {
          box(metal, 0x636969, x + i, 3.349, z + 0.66, 0.05, 0.06, 1.3);
        }
        for (let i = 0; i < 3; i++) box(metal, 0xc5cdd0, x, 3.43 + 0.107 * i, z + 1.35, w, 0.054, 0.084);
        for (let i = -w / 2 + 0.06; i < w / 2; i += 1.05) box(metal, 0x888f92, x + i, 3.55, z + 1.32, 0.044, 0.28, 0.056);
      }
      for (let i = -w / 2; i <= w / 2; i += 0.46) box(metal, 0x86878a, x + i, 3.48, z + 0.67, 0.034, 0.04, 1.3);
      if (!silver)
        for (const k of [-1, 0, 1]) {
          box(metal, dark, x + k * (w / 2 - 0.38), 3.89, z + 0.61, 0.038, 0.038, 1.53, 0.65);
          box(metal, dark, x + k * (w / 2 - 0.38), 4.36, z, 0.12, 0.12, 0.12);
        }
    }
  }
  function bay(x: number, z: number, w: number, rear = false) {
    box(brick, white, x, 0.65, z + 0.03, w, 1.3, 0.078);
    if (rear) {
      windows(x, 1.59, z + 0.14, 0.98, 2.86, false, 3);
      for (const k of [-1, 1]) {
        windows(x + k * 1.46, 2.13, z + 0.14, 0.92, 1.72, true, 5);
        box(stucco, cream, x + k * 0.735, 1.54, z + 0.078, 0.36, 2.98, 0.04);
      }
    } else windows(x, 1.65, z + 0.14, w * 0.59, 2.96);
    canopy(x, z + 0.1, w * 0.735, true);
    for (const k of [-1, 1]) {
      box(metal, dark, x + k * w * 0.455, 3.19, z + 0.12, 0.17, 0.22, 0.14);
      box(lamps, 0xc3b89f, x + k * w * 0.455, 3.08, z + 0.13, 0.13, 0.04, 0.11);
    }
  }
  const spill = new T.Group();
  const pool = new T.MeshBasicMaterial({ map: tex.spotlight(), transparent: true, blending: T.AdditiveBlending, depthWrite: false, color: 0xffbb66 });

  const walls: Rect[] = [];
  for (const [blocks, offset] of [
    [original, 0],
    [extension, northDrive],
  ] as const) {
    const expanded = blocks === extension;
    const local: Rect[] = [];
    model.at([offset, 0, 0], 0, () => {
      for (const [left, front, width, depth, run] of blocks) {
        const edge = expanded ? 1.05 : 0.55;
        local.push({ x0: left - edge, x1: left + width + edge, z0: front - depth - (expanded ? 1 : 0.6), z1: front + (expanded ? 1.85 : 1.25) });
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
              const endKind = run[side ? run.length - 1 : 0];
              const trimInset = expanded && endKind !== "b" ? Math.min(9.5, depth * 0.56) : 0;
              for (let i = 0; i < 3; i++) box(stucco, 0xd8cbb9, ((side ? 1 : -1) * trimInset) / 2, h - 0.09 - i * 0.18, 0.032, depth - trimInset, 0.16, 0.089);
              for (let i = -depth / 2 + 2.8; i < depth / 2; i += 4.5) {
                box(stucco, 0xcac0af, i, 2.75, 0.003, 0.014, 5.5, 0.017);
              }
              if (expanded) {
                const sign = side ? 1 : -1;
                // Recessed side service bays leave the corner glass unobstructed.
                box(brick, white, 0, 0.64, 0.02, depth, 1.28, 0.04);
                if (run === "bP") {
                  for (const u of [-0.24, 0.08, 0.36]) bay(u * depth, 0, 6);
                } else {
                  bay(sign * depth * 0.32, 0, 5.4);
                  for (const offset of [-0.31, 0.31]) {
                    pole(metal, 0x88847e, sign * 1.55 + offset, 1.18, 0.18, 0.046, 2.32);
                    box(metal, 0x948e84, sign * 1.55 + offset, 1.42, 0.21, 0.48, 0.66, 0.25);
                    box(metal, dark, sign * 1.55 + offset, 1.55, 0.35, 0.16, 0.07, 0.04);
                  }
                }
                return;
              }
              const towerSide = endKind !== "b";
              if (towerSide) {
                if (depth > 13) bay((side ? 1 : -1) * depth * 0.31, 0, depth * 0.29, front === -90);
                if (front === 0) {
                  box(brick, white, 0, 0.655, 0.019, depth, 1.31, 0.028);
                  box(metal, 0x817268, 0, 1.324, 0.043, depth, 0.043, 0.066);
                  const dir = side ? 1 : -1;
                  for (const dx of [-0.66, 0, 0.66]) {
                    const pos = dir * 3 + dx;
                    pole(metal, 0x79787b, pos, 0.88, 0.31, 0.036, 1.46);
                    box(metal, 0x807e79, pos, 1.4, 0.32, 0.45, 0.53, 0.28);
                    pole(metal, 0x898c8a, pos, 1.74, 0.32, 0.055, 0.18);
                    sheet(shade, white, pos, 1.25, 0.075, 1.45, 1.74);
                    box(metal, 0x514f4e, pos, 1.42, 0.474, 0.423, 0.48, 0.027);
                    box(metal, 0x8b8882, pos, 1.42, 0.496, 0.402, 0.459, 0.021);
                    model.add(new T.CylinderGeometry(0.099, 0.105, 0.081, 18), metal, 0x575456, pos, 1.49, 0.54, Math.PI / 2);
                    model.add(new T.CylinderGeometry(0.079, 0.08, 0.01, 18), matte, 0xd1cdbc, pos, 1.49, 0.586, Math.PI / 2);
                    box(metal, dark, pos, 1.49, 0.594, 0.09, 0.026, 0.009);
                    for (let j = 0; j < 4; j++) box(metal, 0x565555, pos, 1.255 + j * 0.029, 0.51, 0.26, 0.008, 0.014);
                  }
                  box(metal, 0x8c8c8c, dir * 3, 0.77, 0.33, 2.04, 0.063, 0.076);
                  const offset = (side ? 1 : -1) * depth * -0.046;
                  bay(offset, 0, depth * 0.235);
                }
              } else {
                if (front === -90 && side === 1) {
                  box(brick, white, 0, 0.66, 0.018, depth, 1.32, 0.03);
                  box(metal, 0x716662, 0, 1.33, 0.04, depth, 0.055, 0.083);
                  bay(-depth * 0.21, 0, depth * 0.34, true);
                  bay(depth * 0.21, 0, depth * 0.34, true);
                  for (const dx of [-0.4, 0.4]) {
                    pole(metal, 0x6c6a67, dx, 1.35, 0.16, 0.045, 2.37);
                    box(metal, 0x888880, dx, 1.55, 0.21, 0.59, 0.83, 0.21);
                    box(metal, dark, dx, 1.76, 0.32, 0.13, 0.09, 0.019);
                  }
                } else for (const k of [-1, 1]) bay(k * depth * 0.21, 0, depth * 0.34);
              }
            });
          }
          // The far elevations of 10030 and 9984 have single doors and
          // paired sidelights. The rear two buildings have a central brick portal.
          const middle = front === -48,
            back = front === -90;
          if (expanded || middle || back || run === "CbBbL" || run === "RbB") {
            model.at([width, 0, -depth], Math.PI, () => {
              const count = expanded ? Math.max(2, Math.round(width / 7.1)) : back ? 5 : run === "RbB" ? 3 : 4;
              const unit = width / count;
              for (let i = 0; i < count; i++) {
                const x = (i + 0.5) * unit;
                if (back && i === 2) {
                  box(brick, white, x, 3.64, 0.14, unit + 0.45, 7.28, 0.37);
                  box(metal, dark, x, 7.3, 0.14, unit + 0.55, 0.1, 0.44);
                  box(stucco, cream, x, 2.46, 0.36, unit * 0.68, 2.51, 0.11);
                  windows(x, 1.59, 0.49, 0.99, 2.88, false, 3);
                  for (const k of [-1, 1]) windows(x + k * 1.36, 2.13, 0.49, 0.91, 1.72, true, 5);
                  canopy(x, 0.42, unit * 0.8, false);
                  for (const k of [-1, 0, 1]) box(stucco, 0x928877, x + k * 1.48, 6.32, 0.39, 0.56, 0.56, 0.12);
                } else bay(x, 0, unit - 0.79, true);
                if (i && !back) box(brick, white, i * unit, 3.32, 0.1, 1.31, 6.64, 0.42);
              }
              if (!expanded && front !== 0)
                address(left < 0 ? width - 1.05 : 1.05, 5.56, 0.08, middle ? (left < 0 ? "10030" : "9984") : left < 0 ? "10050" : "10004");
            });
          }
          if (front === 0)
            for (let x = 2; x < width; x += 8) {
              box(metal, 0x969693, x, 2.95, -depth - 0.11, 0.11, 5.9, 0.14);
              box(metal, 0x989792, x + 0.4, 1.26, -depth - 0.17, 0.47, 0.64, 0.28);
            }
          for (let i = 2; i < width; i += 2) box(matte, 0xbdbbb8, i, 5.62, -depth / 2, 0.021, 0.012, depth - 0.4);
          for (let i = 0; i < Math.floor(width / (expanded ? 18 : 6.5)); i++) {
            const x = expanded ? 6 + i * 18 : 2.8 + i * 6.5,
              z = -depth + 1.9 + random() * 3;
            box(metal, 0x686765, x, 5.72, z, 1.67, 0.2, 1.25);
            box(matte, 0xc5c4be, x, 6.06, z, 1.58, 0.62, 1.18);
            pole(metal, 0x47484a, x, 6.4, z, 0.41, 0.066);
            for (let j = 0; j < 6; j++) box(metal, 0x626469, x, 5.88 + j * 0.065, z + 0.6, 1.41, 0.035, 0.025);
            if (run === "RbB") pole(metal, 0xb9c1c5, x, 6.95, z - 1, 0.34, 2.65);
          }
          const weight = (s: string) =>
            expanded && "GH".includes(s) ? 1.45 : expanded && s === "T" ? 1.28 : s === "b" ? 1 : s === "T" ? 1.52 : s === "L" || s === "R" ? 1.37 : 1.07;
          const unit = width / [...run].reduce((n, s) => n + weight(s), 0);
          let start = 0;
          for (const [index, kind] of [...run].entries()) {
            const w = unit * weight(kind),
              x = start + w / 2;
            if (kind === "b") {
              bay(x, 0, w);
            } else if (kind === "G" || kind === "H" || kind === "P") {
              const dir = index === 0 ? -1 : 1;
              const h = kind === "P" ? 7.58 : 8.46;
              const length = Math.min(9.4, w * 0.91);
              const center = 0.68 - length / 2;
              box(stucco, cream, x, h / 2, center, w, h, length);
              box(metal, 0x201f20, x, h + 0.52, center, w + 1.18, 1.04, length + 1.18);
              box(metal, 0x161519, x, h + 0.97, center, w + 1.3, 0.19, length + 1.3);
              box(roof, white, x, h + 1.075, center, w + 0.94, 0.045, length + 0.94);
              // The tall glazing turns the corner without a projecting canopy.
              const wrap = (span: number, side: number) => {
                const clear = span * 0.73;
                const dx = side * (span / 2 - clear / 2 - 0.12);
                windows(dx, 1.65, 0.06, clear, 3.08, false, 8);
                windows(dx, 4.62, 0.06, clear, 2.65, true, 9);
                box(metal, dark, dx, 3.25, 0.13, clear + 0.1, 0.15, 0.21);
                box(metal, dark, side * (span / 2 - 0.055), 3.01, 0.12, 0.16, 6, 0.26);
                box(metal, dark, -side * span * 0.39, 3.36, 0.09, 0.21, 0.27, 0.14);
                box(lamps, white, -side * span * 0.39, 3.23, 0.12, 0.16, 0.035, 0.12);
              };
              model.at([x, 0, 0.68], 0, () => wrap(w, dir));
              model.at([x + (dir * w) / 2, 0, center], (dir * Math.PI) / 2, () => wrap(length, -dir));
              if (left === -69 && dir === 1) address(x + w / 2 - 1.4, 7.98, 0.74, "10402");
            } else {
              const corner = kind === "L" || kind === "R",
                tall = kind === "T",
                cap = kind !== "B";
              const height = corner ? 9.45 : tall ? 8.13 : 7.65,
                d = Math.min(depth - 0.4, w * (corner ? 0.69 : 0.96));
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
                windows(cx, 1.6, face + 0.06, w * 0.63, 2.94, false, dir > 0 ? 8 : 0);
                windows(cx, 4.9, face + 0.06, w * 0.63, 2.25, true, dir < 0 ? 6 : 9);
                canopy(cx - dir * 0.35, face + 0.15, w * 0.82, false, true);
                box(metal, 0x20232a, x - dir * (w / 2 - 0.085), 3.72, face + 0.08, 0.19, 7.42, 0.2);
                model.at([x - (dir * w) / 2, 0, face - d / 2], (-dir * Math.PI) / 2, () => {
                  windows(0, 1.6, 0.06, d - 0.74, 2.94, false, 8);
                  windows(0, 4.9, 0.06, d - 0.74, 2.25, true, 9);
                  windows(0, 8.99, 0.05, d - 0.46, 0.7, true);
                  box(stucco, cream, 0, 7.93, 0.23, d, 1.32, 0.58);
                  canopy(0, 0.15, d + 0.18, false, true);
                });
              } else {
                if (tall) {
                  box(metal, 0x701922, x, height - 0.37, face - d / 2, w + 0.075, 0.73, d + 0.075);
                  box(metal, 0x282425, x, height - 0.76, face - d / 2, w + 0.14, 0.089, d + 0.14);
                  box(stucco, cream, x, 1.82, face + 0.045, w * 0.68, 3.64, 0.11);
                  box(brick, white, x, 0.65, face + 0.109, w * 0.68, 1.3, 0.037);
                  for (const k of [-1, 1]) box(brick, white, x + k * w * 0.418, 1.95, face + 0.11, w * 0.16, 3.9, 0.24);
                  box(brick, white, x, 3.8, face + 0.11, w * 0.69, 0.25, 0.24);
                  for (const k of [-1, 0, 1]) {
                    const dx = x + k * w * 0.19;
                    box(metal, 0x282526, dx, 6.38, face + 0.045, 0.65, 0.66, 0.12);
                    box(glass, 0x283742, dx, 6.38, face + 0.11, 0.53, 0.54, 0.03);
                    box(metal, 0x92887b, dx, 6.05, face + 0.11, 0.7, 0.048, 0.17);
                  }
                } else if (kind !== "f") windows(x, 4.83, face + 0.06, w * 0.65, 2.16, true);
                windows(x, 1.64, face + 0.14, w * (tall ? 0.49 : 0.65), 2.92, false, tall ? 7 : 0);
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
          if (expanded) return;
          if (run === "bbbT") address(1.04, 5.51, 0.09, "10030");
          if (run === "Tbbb") address(width - 1.04, 5.51, 0.09, "9984");
          if (run === "bbTbb") address(1.04, 5.51, 0.09, "10050");
          if (run === "TbTbT") {
            box(stucco, cream, width + 1, 5.76, -0.43, 2.07, 1.05, 1);
            box(stucco, cream, width + 1.8, 2.76, -0.43, 0.44, 5.52, 1);
            address(width + 1, 5.75, 0.09, "10004");
            local.push({ x0: left + width, x1: left + width + 2.3, z0: front - 1.6, z1: front + 0.4 });
          }
        });
      }

      grounds(model, lamps, local, expanded, includeVehicles);
    });
    // Each batch has world-space glass vertices and its own culling volume.
    model.finish();
    for (const wall of local) walls.push({ ...wall, x0: wall.x0 + offset, x1: wall.x1 + offset });
    for (const [left, z, width] of blocks)
      for (let i = 3; i < width; i += 6) {
        const plane = new T.Mesh(new T.PlaneGeometry(8, 6), pool);
        plane.rotation.x = -Math.PI / 2;
        plane.position.set(offset + left + i, 0.22, z + 1.35);
        spill.add(plane);
      }
    for (const x of expanded ? [-92, -49, -23, 30, 55, 94] : [-49, -23, 30, 55]) {
      const circle = new T.Mesh(new T.PlaneGeometry(19, 17), pool);
      circle.position.set(offset + x, 0.2, 24);
      circle.rotation.x = -Math.PI / 2;
      spill.add(circle);
    }
  }
  const { sky, skyline, ring } = coitRoad(model, aerial, skylinePhoto, lamps, walls);
  const root = model.finish();
  spill.visible = false;
  root.add(spill);
  for (const mat of panes) mat.emissive.setHex(0xffb969);
  return { root, walls, glass: [glass, ...panes], lamps, sky, skyline, ring, spill };
}
