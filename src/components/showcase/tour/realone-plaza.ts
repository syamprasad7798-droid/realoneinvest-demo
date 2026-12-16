/**
 * RealOne Plaza (Lexington), Phase 1: Coit Rd, Frisco, TX (addresses 9964–10050).
 * Modelled by hand from RealOne's own Phase 1 photos (3 drone views, 17 street-level views, Jan 2025):
 * six single-storey retail buildings in two columns either side of a paver paseo, cream stucco bays with
 * red striped awnings, dark brick towers with dark cantilevered caps and a red band, and two tall cream
 * corner towers at the paseo entrance. Dimensions are estimated from the photos (not survey drawings).
 */
import * as THREE from "three";
import * as T from "./textures";
import type { BuiltSite, MapShape, Rect } from "./site-types";

type Seg = { kind: "bay" | "pilaster" | "tower" | "corner"; w: number; addr?: string };
type Spec = { x0: number; z: number; depth: number; segs: Seg[]; addr?: string };

const BAY_H = 6.4;
const TOWER_H = 8.4;
const CORNER_H = 10;

const bay = (w: number): Seg => ({ kind: "bay", w });
const pil: Seg = { kind: "pilaster", w: 1.4 };
const tower = (w: number): Seg => ({ kind: "tower", w });
const corner = (w: number, addr: string): Seg => ({ kind: "corner", w, addr });
const len = (s: Seg[]) => s.reduce((a, b) => a + b.w, 0);

// Paseo between x = -7 and 7. Left buildings end at the paseo; right ones start there.
const LEFT = (segs: Seg[]) => -7 - len(segs);
const ROWS = { front: 0, middle: 40, back: 76 };

const SPECS: Spec[] = [
  // Front row (facing Coit Rd)
  (() => {
    const s = [tower(12), bay(8), pil, bay(8), tower(10), bay(13), corner(16, "10010")];
    return { x0: LEFT(s), z: ROWS.front, depth: 22, segs: s };
  })(),
  { x0: 7, z: ROWS.front, depth: 22, segs: [corner(16, "9964"), bay(9), pil, bay(9), pil, bay(9), tower(13)] },
  // Middle row
  (() => {
    const s = [tower(10), bay(9), pil, bay(9), pil, bay(9), pil, bay(9), tower(10)];
    return { x0: LEFT(s), z: ROWS.middle, depth: 20, segs: s, addr: "10030" };
  })(),
  { x0: 7, z: ROWS.middle, depth: 20, segs: [tower(12), bay(10), pil, bay(10), pil, bay(10)] },
  // Back row
  (() => {
    const s = [bay(9), pil, bay(9), tower(12), bay(9), pil, bay(9)];
    return { x0: LEFT(s), z: ROWS.back, depth: 20, segs: s, addr: "10050" };
  })(),
  { x0: 7, z: ROWS.back, depth: 20, segs: [tower(11), bay(9), tower(11), bay(9), tower(11)] },
];

function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

export function buildRealonePlaza(): BuiltSite {
  const rand = rng(21);
  const root = new THREE.Group();
  const colliders: Rect[] = [];
  const map: MapShape[] = [];
  const nightGlow: BuiltSite["nightGlow"] = [];
  const lightPools: THREE.Object3D[] = [];

  // ---------- materials ----------
  const tex = (t: THREE.Texture, rx: number, ry: number) => {
    const c = t.clone();
    c.needsUpdate = true;
    c.repeat.set(rx, ry);
    return c;
  };
  const stuccoT = T.stucco("#e6dac4");
  const brickT = T.brick();
  const mStucco = new THREE.MeshStandardMaterial({ map: stuccoT, roughness: 0.92 });
  const mStuccoTrim = new THREE.MeshStandardMaterial({ color: 0xd9cfbb, roughness: 0.9 });
  const mBrick = new THREE.MeshStandardMaterial({ map: brickT, roughness: 0.95 });
  const mCap = new THREE.MeshStandardMaterial({ color: 0x2a2a2c, roughness: 0.6, metalness: 0.2 });
  const mRedBand = new THREE.MeshStandardMaterial({ color: 0x8c1d28, roughness: 0.6 });
  const mRoof = new THREE.MeshStandardMaterial({ color: 0xeceae6, roughness: 0.85 });
  const mFrame = new THREE.MeshStandardMaterial({ color: 0x17191b, roughness: 0.4, metalness: 0.6 });
  const mGlass = new THREE.MeshPhysicalMaterial({
    color: 0x22313b,
    roughness: 0.04,
    metalness: 0.15,
    envMapIntensity: 1.6,
    emissive: 0xffd7a0,
    emissiveIntensity: 0,
  });
  nightGlow.push({ mat: mGlass, night: 0.85, dusk: 0.25 });
  const mUpperGlass = new THREE.MeshPhysicalMaterial({
    color: 0x1b252d,
    roughness: 0.03,
    metalness: 0.2,
    envMapIntensity: 1.8,
    emissive: 0xffe2b8,
    emissiveIntensity: 0,
  });
  nightGlow.push({ mat: mUpperGlass, night: 0.55, dusk: 0.1 });
  const mAwning = new THREE.MeshStandardMaterial({ map: T.awning(), roughness: 0.8, side: THREE.DoubleSide });
  const mSconce = new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0xffd59a, emissiveIntensity: 0 });
  nightGlow.push({ mat: mSconce, night: 4, dusk: 1.2 });
  const poolMatEarly = new THREE.MeshBasicMaterial({ map: T.glow(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const capMats = [mCap, mCap, mRoof, mCap, mCap, mCap];
  const mHvac = new THREE.MeshStandardMaterial({ color: 0xb9bcbf, roughness: 0.5, metalness: 0.5 });
  const mCanopy = new THREE.MeshStandardMaterial({ color: 0x9fa4a8, roughness: 0.35, metalness: 0.8 });

  const box = (w: number, h: number, d: number, mat: THREE.Material | THREE.Material[], x: number, y: number, z: number, parent: THREE.Object3D) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  /** Box with a tiled texture: repeats once per `tile` metres on each face. */
  const tiled = (
    w: number,
    h: number,
    d: number,
    base: THREE.MeshStandardMaterial,
    tileW: number,
    tileH: number,
    x: number,
    y: number,
    z: number,
    parent: THREE.Object3D,
  ) => {
    const front = base.clone();
    front.map = tex(base.map!, w / tileW, h / tileH);
    const side = base.clone();
    side.map = tex(base.map!, d / tileW, h / tileH);
    return box(w, h, d, [side, side, mRoof, mRoof, front, front], x, y, z, parent);
  };

  /** Storefront: recessed glass, mullions, transom and door, centred at local x, on the face at z (facing -z). */
  const storefront = (cx: number, w: number, h: number, z: number, g: THREE.Object3D) => {
    // z is the wall surface; glass and frames sit just proud of it so they are never buried in the wall.
    box(w, h, 0.04, mGlass, cx, 0.25 + h / 2, z - 0.03, g);
    box(w + 0.3, 0.18, 0.16, mFrame, cx, 0.25 + h + 0.05, z - 0.08, g);
    box(w + 0.3, 0.14, 0.16, mFrame, cx, 0.2, z - 0.08, g);
    box(w, 0.08, 0.1, mFrame, cx, 0.25 + h * 0.78, z - 0.07, g);
    const n = Math.max(2, Math.round(w / 1.6));
    for (let i = 0; i <= n; i++) box(0.08, h, 0.1, mFrame, cx - w / 2 + (w / n) * i, 0.25 + h / 2, z - 0.07, g);
  };

  // ---------- buildings ----------
  const addrMats: THREE.MeshBasicMaterial[] = [];
  for (const spec of SPECS) {
    const g = new THREE.Group();
    const L = len(spec.segs);
    const D = spec.depth;
    // Main body (stucco) sits behind the facade line.
    tiled(L, BAY_H, D, mStucco, 4, 4, L / 2, BAY_H / 2, D / 2, g);
    // Roof membrane, parapet trim and rooftop units.
    box(L - 0.6, 0.05, D - 0.6, mRoof, L / 2, BAY_H + 0.02, D / 2, g);
    box(L, 0.25, 0.3, mStuccoTrim, L / 2, BAY_H + 0.12, 0.15, g);
    box(L, 0.25, 0.3, mStuccoTrim, L / 2, BAY_H + 0.12, D - 0.15, g);
    for (let i = 0; i < Math.round(L / 14); i++) {
      box(2.2 + rand(), 1.2, 1.6, mHvac, 4 + rand() * (L - 8), BAY_H + 0.6, 5 + rand() * (D - 10), g);
    }

    let x = 0;
    for (const s of spec.segs) {
      const cx = x + s.w / 2;
      if (s.kind === "bay") {
        storefront(cx, s.w - 1.8, 3.1, 0, g);
        // Striped awning over the storefront.
        const aw = new THREE.Mesh(new THREE.PlaneGeometry(s.w - 1.4, 1.5), mAwning.clone());
        (aw.material as THREE.MeshStandardMaterial).map = tex(mAwning.map!, (s.w - 1.4) / 1, 1);
        aw.position.set(cx, 3.95, -0.6);
        aw.rotation.x = -Math.PI / 2 + 0.75;
        aw.castShadow = true;
        g.add(aw);
        box(s.w - 1.4, 0.22, 0.05, mRedBand, cx, 3.42, -1.12, g);
        // Wall sconces either side.
        box(0.18, 0.4, 0.18, mSconce, x + 0.45, 3.3, -0.12, g);
        box(0.18, 0.4, 0.18, mSconce, x + s.w - 0.45, 3.3, -0.12, g);
        // Simple service door on the back.
        box(1.1, 2.3, 0.08, mFrame, cx, 1.15, D + 0.04, g);
      } else if (s.kind === "pilaster") {
        tiled(s.w, BAY_H + 0.5, 1.2, mBrick, 1.2, 0.6, cx, (BAY_H + 0.5) / 2, 0.3, g);
        box(s.w + 0.3, 0.3, 1.5, mCap, cx, BAY_H + 0.65, 0.3, g);
      } else if (s.kind === "tower") {
        const td = Math.min(D, 12);
        tiled(s.w, TOWER_H, td + 0.8, mBrick, 1.2, 0.6, cx, TOWER_H / 2, td / 2, g);
        // Dark cantilevered cap (white membrane on top) with the red band below it.
        box(s.w + 1.6, 0.75, td + 2.4, capMats, cx, TOWER_H + 0.38, td / 2, g);
        box(s.w + 0.05, 0.2, td + 0.85, mRedBand, cx, TOWER_H - 0.1, td / 2, g);
        storefront(cx, s.w - 2.4, 3.3, -0.4, g);
        // Flat metal canopy over the entrance and a row of small upper windows.
        box(s.w - 1.2, 0.12, 1.4, mFrame, cx, 3.85, -1.1, g);
        const n = Math.max(2, Math.floor(s.w / 2.6));
        for (let i = 0; i < n; i++) box(0.9, 0.9, 0.06, mUpperGlass, cx - (s.w - 3) / 2 + ((s.w - 3) / (n - 1 || 1)) * i, 6.2, -0.44, g);
      } else {
        // Tall cream corner tower with two-storey glazing, sunshade and address.
        const cd = Math.min(D, 14);
        tiled(s.w, CORNER_H, cd + 1.2, mStucco, 4, 4, cx, CORNER_H / 2, cd / 2, g);
        box(s.w + 1.6, 0.8, cd + 2.8, capMats, cx, CORNER_H + 0.4, cd / 2, g);
        box(s.w - 3, 6.4, 0.08, mUpperGlass, cx, 4.2, -0.64, g);
        for (let i = 0; i <= 6; i++) box(0.1, 6.4, 0.16, mFrame, cx - (s.w - 3) / 2 + ((s.w - 3) / 6) * i, 4.2, -0.62, g);
        box(s.w - 3, 0.12, 0.16, mFrame, cx, 4.2, -0.62, g);
        box(s.w - 1.5, 0.1, 1.8, mCanopy, cx, 3.7, -1.5, g);
        for (let i = 0; i < 10; i++) box(s.w - 1.5, 0.05, 0.08, mCanopy, cx, 7.85, -0.9 - i * 0.12, g);
        if (s.addr) {
          const m = new THREE.MeshBasicMaterial({ map: T.label(s.addr), transparent: true });
          addrMats.push(m);
          const p = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1), m);
          p.position.set(cx + s.w / 2 - 2.4, 8.6, -0.66);
          p.rotation.y = Math.PI;
          g.add(p);
        }
      }
      x += s.w;
    }
    if (spec.addr) {
      const m = new THREE.MeshBasicMaterial({ map: T.label(spec.addr, "#2a2a2c"), transparent: true });
      const p = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.82), m);
      p.position.set(L - 2, 5.4, -0.03);
      p.rotation.y = Math.PI;
      g.add(p);
    }
    // The end that faces the paseo gets shopfronts too (as in the paseo photo): brick or stucco wall with
    // glazing, a flat canopy, sconces and two small upper windows. Built in a sub-group turned to face ±x.
    {
      const left = spec.x0 < 0;
      const end = new THREE.Group();
      end.rotation.y = left ? -Math.PI / 2 : Math.PI / 2;
      // Local x of `end` runs along +z for the left column and -z for the right one.
      end.position.set(left ? L : 0, 0, left ? 0 : D);
      const endSeg = left ? spec.segs[spec.segs.length - 1] : spec.segs[0];
      const span = endSeg.kind === "tower" ? Math.min(D, 12) : endSeg.kind === "corner" ? Math.min(D, 14) : D;
      // a0..a1 and b0..b1 are depths from the street face (world z offsets); lx/bl convert them to local x.
      const a0 = 1.2;
      const a1 = span - 1.2;
      const w = a1 - a0;
      const mid = (a0 + a1) / 2;
      const lx = left ? mid : D - mid;
      storefront(lx, w - 1.2, 3.2, 0, end);
      box(w - 0.4, 0.12, 1.4, mFrame, lx, 3.95, -0.75, end);
      box(0.18, 0.4, 0.18, mSconce, lx - w / 2 - 0.1, 3.3, -0.12, end);
      box(0.18, 0.4, 0.18, mSconce, lx + w / 2 + 0.1, 3.3, -0.12, end);
      if (endSeg.kind !== "bay" && endSeg.kind !== "pilaster") {
        for (const k of [-1, 1]) box(0.9, 0.9, 0.06, mUpperGlass, lx + k * w * 0.25, 6.2, -0.04, end);
      }
      // A second, smaller shopfront further back on long ends.
      if (D - span > 8) {
        const b0 = span + 1;
        const b1 = D - 1.5;
        const bl = left ? (b0 + b1) / 2 : D - (b0 + b1) / 2;
        storefront(bl, b1 - b0 - 1, 3, 0, end);
      }
      g.add(end);
      // Warm spill on the paseo in front of it at night.
      const spill = new THREE.Mesh(new THREE.PlaneGeometry(5, w + 2), poolMatEarly);
      spill.rotation.x = -Math.PI / 2;
      spill.position.set(left ? -7 + 2.2 : 7 - 2.2, 0.21, spec.z + mid);
      spill.visible = false;
      root.add(spill);
      lightPools.push(spill);
    }
    // Face the street (-z): the group is built facing -z already.
    g.position.set(spec.x0, 0, spec.z);
    root.add(g);
    colliders.push({ x0: spec.x0 - 0.8, x1: spec.x0 + L + 0.8, z0: spec.z - 0.9, z1: spec.z + spec.depth + 0.9 });
    map.push({ kind: "building", x0: spec.x0, x1: spec.x0 + L, z0: spec.z, z1: spec.z + spec.depth, label: spec.segs.find((s) => s.addr)?.addr ?? spec.addr });
  }
  void addrMats;

  // ---------- ground ----------
  const xMin = Math.min(...SPECS.map((s) => s.x0)) - 30;
  const xMax = Math.max(...SPECS.map((s) => s.x0 + len(s.segs))) + 30;
  const ground = (r: Rect, mat: THREE.Material, y: number, kind?: MapShape["kind"]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(r.x1 - r.x0, r.z1 - r.z0), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.set((r.x0 + r.x1) / 2, y, (r.z0 + r.z1) / 2);
    m.receiveShadow = true;
    root.add(m);
    if (kind) map.push({ kind, ...r });
    return m;
  };
  const texMat = (t: THREE.Texture, w: number, h: number, tile: number, tileH = tile, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
    new THREE.MeshStandardMaterial({ map: tex(t, w / tile, h / tileH), roughness: 0.95, ...extra });

  const grass = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshStandardMaterial({ color: 0x7c8f55, roughness: 1 }));
  grass.rotation.x = -Math.PI / 2;
  grass.position.y = -0.08;
  grass.receiveShadow = true;
  root.add(grass);

  const concreteT = T.concrete();
  const stallT = T.stalls();
  const site: Rect = { x0: xMin, x1: xMax, z0: -26, z1: 112 };
  ground(site, texMat(concreteT, site.x1 - site.x0, site.z1 - site.z0, 4.5), 0.02, "parking");

  // Coit Rd frontage road and the far lanes.
  const road: Rect = { x0: -600, x1: 600, z0: -46, z1: -30 };
  ground(road, texMat(T.asphalt(), 1200, 16, 8), 0.03, "road");
  const laneMat = new THREE.MeshBasicMaterial({ color: 0xf2f2ea });
  for (let x = -600; x < 600; x += 12) ground({ x0: x, x1: x + 4, z0: -38.1, z1: -37.9 }, laneMat, 0.04);
  ground({ x0: -600, x1: 600, z0: -30, z1: -27 }, texMat(concreteT, 1200, 3, 1.5), 0.05, "walk");

  // Parking stall rows (white lines), in front of each row and along the sides.
  const stallRow = (r: Rect, along: "x" | "z") => {
    const w = r.x1 - r.x0;
    const d = r.z1 - r.z0;
    const t = tex(stallT, along === "x" ? w / 2.75 : 1, along === "x" ? 1 : d / 2.75);
    if (along === "z") t.rotation = Math.PI / 2;
    ground(r, new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }), 0.03);
  };
  stallRow({ x0: xMin + 6, x1: xMax - 6, z0: -10, z1: -4.5 }, "x");
  stallRow({ x0: xMin + 6, x1: xMax - 6, z0: -23, z1: -17.5 }, "x");
  for (const z of [ROWS.middle - 11.5, ROWS.back - 11.5]) {
    stallRow({ x0: xMin + 6, x1: -9, z0: z, z1: z + 5.5 }, "x");
    stallRow({ x0: 9, x1: xMax - 6, z0: z, z1: z + 5.5 }, "x");
  }
  stallRow({ x0: xMin + 2, x1: xMin + 7.5, z0: 0, z1: 100 }, "z");
  stallRow({ x0: xMax - 7.5, x1: xMax - 2, z0: 0, z1: 100 }, "z");

  // Red fire-lane curbs and sidewalks in front of each row.
  const curb = new THREE.MeshStandardMaterial({ color: 0xa3262b, roughness: 0.7 });
  const walkMat = texMat(concreteT, 200, 4, 1.5, 1.5, { color: 0xf3f0ea });
  for (const spec of SPECS) {
    const L = len(spec.segs);
    const r = { x0: spec.x0 - 1, x1: spec.x0 + L + 1, z0: spec.z - 4.2, z1: spec.z };
    const m = ground(r, walkMat, 0.16, "walk");
    m.position.y = 0.15;
    box(L + 2, 0.15, 0.25, curb, spec.x0 + L / 2, 0.075, spec.z - 4.2, root);
  }

  // Paseo: herringbone pavers between the two columns, with planters, trees and benches.
  const paseo: Rect = { x0: -7, x1: 7, z0: -4.5, z1: ROWS.back + 20 };
  const pMat = texMat(T.pavers(), 14, paseo.z1 - paseo.z0, 1.4);
  const pm = ground(paseo, pMat, 0.17, "paseo");
  pm.position.y = 0.17;
  const mulchMat = new THREE.MeshStandardMaterial({ map: T.mulch(), roughness: 1 });
  const bench = new THREE.MeshStandardMaterial({ color: 0x5b4636, roughness: 0.7 });
  const treeSpots: [number, number, number][] = [];
  for (let z = 4; z < paseo.z1 - 4; z += 9) {
    for (const side of [-1, 1]) {
      const bx = side * 4.6;
      box(2.4, 0.45, 5, mStuccoTrim, bx, 0.38, z + 2.5, root);
      const bed = ground({ x0: bx - 1.05, x1: bx + 1.05, z0: z + 0.2, z1: z + 4.8 }, mulchMat, 0.62);
      bed.position.y = 0.61;
      treeSpots.push([bx, z + 2.5, 0.62]);
      // Uplight glow under each paseo tree at night.
      const up = new THREE.Mesh(new THREE.PlaneGeometry(5, 7), poolMatEarly);
      up.rotation.x = -Math.PI / 2;
      up.position.set(side * 3.2, 0.2, z + 2.5);
      up.visible = false;
      root.add(up);
      lightPools.push(up);
      if ((z / 9) % 2 < 1) box(0.6, 0.45, 2, bench, -side * 1.6, 0.45, z + 2.5, root);
    }
  }

  // Landscape strip and young trees along the street, and islands at row ends.
  ground({ x0: xMin, x1: xMax, z0: -27, z1: -23.5 }, mulchMat, 0.04, "green");
  for (let x = xMin + 8; x < xMax - 6; x += 11) treeSpots.push([x, -25.2, 0.04]);
  for (const z of [ROWS.middle - 6, ROWS.back - 6]) {
    for (const x of [xMin + 10, xMax - 10]) {
      ground({ x0: x - 3, x1: x + 3, z0: z - 1.5, z1: z + 1.5 }, mulchMat, 0.05, "green");
      treeSpots.push([x, z, 0.05]);
    }
  }

  // Trees (instanced): trunk + layered crowns, varied greens.
  const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.09, 0.14, 2.6, 6), new THREE.MeshStandardMaterial({ color: 0x5a4838 }), treeSpots.length);
  const crownGeo = new THREE.IcosahedronGeometry(1.25, 1);
  const crowns = new THREE.InstancedMesh(crownGeo, new THREE.MeshStandardMaterial({ roughness: 0.9, flatShading: true }), treeSpots.length * 3);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const col = new THREE.Color();
  let ci = 0;
  treeSpots.forEach(([x, z, y], i) => {
    const k = 0.9 + rand() * 0.3;
    m4.compose(new THREE.Vector3(x, y + 1.3 * k, z), q, new THREE.Vector3(k, k, k));
    trunk.setMatrixAt(i, m4);
    for (let j = 0; j < 3; j++) {
      const s = k * (0.8 + rand() * 0.35);
      m4.compose(
        new THREE.Vector3(x + (rand() - 0.5) * 0.9, y + (2.9 + j * 0.55) * k, z + (rand() - 0.5) * 0.9),
        q.setFromEuler(new THREE.Euler(rand(), rand() * 6, 0)),
        new THREE.Vector3(s, s * 0.9, s),
      );
      crowns.setMatrixAt(ci, m4);
      crowns.setColorAt(ci++, col.setHSL(0.23 + rand() * 0.06, 0.45 + rand() * 0.15, 0.2 + rand() * 0.07));
    }
  });
  trunk.castShadow = crowns.castShadow = true;
  root.add(trunk, crowns);

  // Shrubs along building fronts.
  const shrubSpots: [number, number][] = [];
  for (const spec of SPECS) {
    const L = len(spec.segs);
    for (let x = spec.x0 + 1; x < spec.x0 + L - 1; x += 2.2) if (rand() < 0.35) shrubSpots.push([x, spec.z - 3.6]);
  }
  const shrubs = new THREE.InstancedMesh(
    new THREE.IcosahedronGeometry(0.55, 1),
    new THREE.MeshStandardMaterial({ roughness: 1, flatShading: true }),
    shrubSpots.length,
  );
  shrubSpots.forEach(([x, z], i) => {
    m4.compose(new THREE.Vector3(x, 0.55, z), q, new THREE.Vector3(1, 0.75, 1));
    shrubs.setMatrixAt(i, m4);
    shrubs.setColorAt(i, col.setHSL(0.27 + rand() * 0.05, 0.42, 0.19 + rand() * 0.05));
  });
  shrubs.castShadow = true;
  root.add(shrubs);

  // Light poles with lamp heads and ground light pools for night.
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x1d1f21, roughness: 0.5, metalness: 0.6 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0x333333, emissive: 0xfff1d8, emissiveIntensity: 0 });
  nightGlow.push({ mat: headMat, night: 6, dusk: 1 });
  const poolTex = T.glow();
  const poolMat = new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const poles: [number, number][] = [];
  for (let x = xMin + 14; x < xMax - 10; x += 30) if (Math.abs(x) > 12) poles.push([x, -13.5]);
  for (const z of [ROWS.middle - 9, ROWS.back - 9]) for (let x = xMin + 14; x < xMax - 10; x += 32) if (Math.abs(x) > 10) poles.push([x, z]);
  for (const [x, z] of poles) {
    box(0.18, 9, 0.18, poleMat, x, 4.5, z, root);
    box(1.4, 0.18, 0.5, headMat, x + 0.5, 9, z, root);
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), poolMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(x + 0.5, 0.2, z);
    pool.visible = false;
    root.add(pool);
    lightPools.push(pool);
  }
  // Warm spill in front of every storefront at night.
  for (const spec of SPECS) {
    const L = len(spec.segs);
    for (let x = spec.x0 + 5; x < spec.x0 + L - 3; x += 9) {
      const pool = new THREE.Mesh(new THREE.PlaneGeometry(9, 6), poolMat);
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(x, 0.22, spec.z - 3);
      pool.visible = false;
      root.add(pool);
      lightPools.push(pool);
    }
  }

  // Parked cars (instanced, two-box shape).
  const carSpots: [number, number, number][] = [];
  const fill = (x0: number, x1: number, z: number, rot: number, p: number) => {
    for (let x = x0 + 1.4; x < x1 - 1.4; x += 2.75) if (rand() < p && Math.abs(x) > 8) carSpots.push([x, z, rot]);
  };
  fill(xMin + 6, xMax - 6, -7.3, 0, 0.45);
  fill(xMin + 6, xMax - 6, -20.2, Math.PI, 0.3);
  for (const z of [ROWS.middle - 8.7, ROWS.back - 8.7]) fill(xMin + 6, xMax - 6, z, 0, 0.35);
  const carCols = [0xf4f4f4, 0x1b1b1b, 0x8c9196, 0xa61e22, 0x24467a, 0xc6c9cc, 0x3a3f3b, 0xe0622a];
  const bodyGeo = new THREE.BoxGeometry(1.85, 0.75, 4.5);
  bodyGeo.translate(0, 0.62, 0);
  const cabGeo = new THREE.BoxGeometry(1.6, 0.6, 2.3);
  cabGeo.translate(0, 1.27, -0.2);
  const bodies = new THREE.InstancedMesh(bodyGeo, new THREE.MeshPhysicalMaterial({ roughness: 0.25, metalness: 0.7, clearcoat: 1 }), carSpots.length);
  const cabs = new THREE.InstancedMesh(cabGeo, new THREE.MeshPhysicalMaterial({ color: 0x1a2128, roughness: 0.05, metalness: 0.3 }), carSpots.length);
  carSpots.forEach(([x, z, r], i) => {
    m4.compose(new THREE.Vector3(x, 0, z), q.setFromEuler(new THREE.Euler(0, r, 0)), new THREE.Vector3(1, 1, 1));
    bodies.setMatrixAt(i, m4);
    cabs.setMatrixAt(i, m4);
    bodies.setColorAt(i, col.setHex(carCols[Math.floor(rand() * carCols.length)]));
  });
  bodies.castShadow = cabs.castShadow = true;
  root.add(bodies, cabs);

  // Neighbourhood context: rows of two-storey homes behind and beside the plaza (as in the drone photos).
  const homes: [number, number, number][] = [];
  for (let z = 130; z < 420; z += 26) for (let x = -360; x < 360; x += 16) if (rand() < 0.92) homes.push([x + (rand() - 0.5) * 2, z, rand()]);
  for (let z = -10; z < 120; z += 18)
    for (const side of [-1, 1]) for (let k = 0; k < 6; k++) homes.push([side * (xMax - xMin) * 0.5 + side * (60 + k * 22), z, rand()]);
  const houseGeo = new THREE.BoxGeometry(11, 6, 12);
  houseGeo.translate(0, 3, 0);
  const roofGeo = new THREE.ConeGeometry(9, 3.6, 4, 1);
  roofGeo.rotateY(Math.PI / 4);
  roofGeo.scale(1, 1, 1.05);
  roofGeo.translate(0, 7.8, 0);
  const houses = new THREE.InstancedMesh(houseGeo, new THREE.MeshStandardMaterial({ roughness: 0.9 }), homes.length);
  const roofs = new THREE.InstancedMesh(roofGeo, new THREE.MeshStandardMaterial({ roughness: 0.85 }), homes.length);
  const wallCols = [0xe9e3d6, 0xd6cbb8, 0xc9c3b8, 0xbfae98, 0xe5ddcf];
  const roofCols = [0x4a4b4e, 0x5d5148, 0x8a3b2c, 0x3d3f43, 0x6b6461];
  homes.forEach(([x, z, r], i) => {
    m4.compose(new THREE.Vector3(x, 0, z), q.setFromEuler(new THREE.Euler(0, r > 0.5 ? 0 : Math.PI / 2, 0)), new THREE.Vector3(1, 0.9 + r * 0.2, 1));
    houses.setMatrixAt(i, m4);
    roofs.setMatrixAt(i, m4);
    houses.setColorAt(i, col.setHex(wallCols[Math.floor(r * wallCols.length)]));
    roofs.setColorAt(i, col.setHex(roofCols[Math.floor(((r * 7) % 1) * roofCols.length)]));
  });
  houses.castShadow = roofs.castShadow = true;
  houses.receiveShadow = true;
  root.add(houses, roofs);
  // Masonry screen wall between the plaza and the homes.
  box(xMax - xMin, 2.4, 0.4, mBrick, (xMin + xMax) / 2, 1.2, 116, root);

  return {
    root,
    colliders,
    walkBounds: { x0: xMin - 10, x1: xMax + 10, z0: -44, z1: 114 },
    map,
    nightGlow,
    lightPools,
    spawn: { x: 0, z: -12, lookX: 0, lookZ: 40 },
    overview: { pos: [-115, 82, -100], target: [0, 0, 42] },
    floor: grass,
  };
}
