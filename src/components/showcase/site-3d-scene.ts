/**
 * Approximate 3D massing model of Realone Square, built by hand from the two architect's renderings
 * (view-1-1 is used as the plan). Positions are traced in that image's pixels and scaled to metres;
 * heights are estimates (1–2 storeys, the mid-rise 4). It is a stand-in until the architect's own
 * 3D model (glTF) is supplied: see open-questions.md #50.
 *
 * Plain three.js (no React) so it can be imported on demand and disposed cleanly.
 */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Sky } from "three/examples/jsm/objects/Sky.js";

export type Mood = "day" | "golden" | "night";
export type View = "aerial" | "street" | "lakeside";

// Image pixels (1536 × 864) → metres. The rendering is slightly oblique, so depth is stretched a little.
const X = (px: number) => (px - 768) * 0.42;
const Z = (py: number) => (py - 432) * 0.6;
const SX = (pw: number) => pw * 0.42;
const SZ = (pd: number) => pd * 0.6;

type Kind = "retail" | "office" | "anchor" | "midrise";
type B = { x: number; y: number; w: number; d: number; h: number; rot?: number; kind?: Kind };

const BUILDINGS: B[] = [
  { x: 1110, y: 135, w: 250, d: 100, h: 10, kind: "anchor" },
  { x: 455, y: 268, w: 120, d: 70, h: 17, kind: "midrise" },
  { x: 345, y: 380, w: 130, d: 105, h: 10, kind: "office" },
  { x: 390, y: 205, w: 270, d: 45, h: 8, rot: 0.34 },
  { x: 300, y: 122, w: 95, d: 35, h: 8 },
  { x: 445, y: 118, w: 95, d: 35, h: 8 },
  { x: 583, y: 113, w: 70, d: 40, h: 9, kind: "office" },
  { x: 622, y: 212, w: 55, d: 50, h: 8 },
  { x: 652, y: 350, w: 60, d: 140, h: 9, kind: "office" },
  { x: 825, y: 165, w: 60, d: 95, h: 8, rot: -0.4 },
  { x: 905, y: 278, w: 110, d: 38, h: 8 },
  { x: 1060, y: 262, w: 85, d: 40, h: 8 },
  { x: 1170, y: 262, w: 95, d: 40, h: 8 },
  { x: 260, y: 522, w: 200, d: 45, h: 8 },
  { x: 430, y: 525, w: 110, d: 55, h: 8 },
  { x: 515, y: 520, w: 55, d: 55, h: 8 },
  { x: 582, y: 525, w: 55, d: 55, h: 8 },
  { x: 655, y: 525, w: 75, d: 45, h: 8 },
  { x: 948, y: 520, w: 60, d: 85, h: 9, kind: "office" },
  { x: 1140, y: 487, w: 150, d: 100, h: 10, kind: "office" },
  { x: 1395, y: 548, w: 80, d: 90, h: 9, kind: "office" },
];
const POND = { x: 1090, y: 368, rx: 225, ry: 36 };
const SITE = { x0: 150, x1: 1480, y0: 70, y1: 670 };
const BOULEVARD_X = 800;

const VIEWS: Record<View, { pos: [number, number, number]; target: [number, number, number] }> = {
  aerial: { pos: [170, 140, 230], target: [0, 0, 0] },
  street: { pos: [X(BOULEVARD_X) + 4, 4.5, Z(720)], target: [X(BOULEVARD_X) - 10, 6, Z(380)] },
  lakeside: { pos: [X(940), 14, Z(450)], target: [X(1120), 4, Z(330)] },
};

/** Deterministic random so the model looks the same on every visit. */
function rng(seed = 7) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

function facadeTextures(kind: Kind) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const e = document.createElement("canvas");
  e.width = e.height = 128;
  const ge = e.getContext("2d")!;
  ge.fillStyle = "#000";
  ge.fillRect(0, 0, 128, 128);
  const wall = kind === "anchor" ? "#d9d6cf" : kind === "office" ? "#e9e7e2" : "#f1efea";
  g.fillStyle = wall;
  g.fillRect(0, 0, 128, 128);
  // One floor per tile: a parapet band, then glazing with mullions.
  const glassTop = kind === "anchor" ? 70 : 34;
  g.fillStyle = "#2b3a44";
  g.fillRect(10, glassTop, 108, 128 - glassTop - 10);
  ge.fillStyle = "#ffcf8a";
  ge.fillRect(10, glassTop, 108, 128 - glassTop - 10);
  g.fillStyle = "rgba(160,200,230,0.35)";
  g.fillRect(10, glassTop, 108, 12);
  g.fillStyle = "#1b2329";
  for (let x = 10; x <= 118; x += 27) g.fillRect(x, glassTop, 3, 128 - glassTop - 10);
  g.fillStyle = "#c9c5bc";
  g.fillRect(0, 0, 128, 6);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;
  const emissiveMap = new THREE.CanvasTexture(e);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.wrapS = emissiveMap.wrapT = THREE.RepeatWrapping;
  return { map, emissiveMap };
}

function stripesTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  g.fillStyle = "#7a7d80";
  g.fillRect(0, 0, 64, 64);
  g.fillStyle = "rgba(255,255,255,0.75)";
  for (let x = 0; x < 64; x += 16) g.fillRect(x, 0, 1.5, 26);
  for (let x = 0; x < 64; x += 16) g.fillRect(x, 38, 1.5, 26);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

/** Box whose side UVs repeat once per bay (6 m) and floor (4 m), so the facade texture tiles at real scale. */
function buildingGeometry(w: number, h: number, d: number) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const uv = geo.getAttribute("uv") as THREE.BufferAttribute;
  // BoxGeometry faces in order: +x, -x, +y, -y, +z, -z; 4 vertices each.
  const faces: [number, number][] = [
    [d, h],
    [d, h],
    [w, d],
    [w, d],
    [w, h],
    [w, h],
  ];
  faces.forEach(([fw, fh], f) => {
    if (f === 2 || f === 3) return;
    for (let i = 0; i < 4; i++) {
      const k = f * 4 + i;
      uv.setXY(k, uv.getX(k) * Math.max(1, Math.round(fw / 6)), uv.getY(k) * Math.max(1, Math.round(fh / 4)));
    }
  });
  return geo;
}

export function mountScene(container: HTMLElement) {
  const rand = rng(11);
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.55;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.touchAction = "none";
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xcfd8dc, 500, 1700);
  const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 1, 6000);
  // Portrait screens need the camera further back to fit the site.
  const fit = (v: View) => {
    const p = new THREE.Vector3(...VIEWS[v].pos);
    if (v !== "aerial") return p;
    const k = Math.max(1, 1.5 / (container.clientWidth / container.clientHeight));
    return new THREE.Vector3(...VIEWS[v].target).lerp(p, Math.min(k, 2.2));
  };
  camera.position.copy(fit("aerial"));

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(...VIEWS.aerial.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.maxPolarAngle = Math.PI / 2 - 0.04;
  controls.minDistance = 8;
  controls.maxDistance = 900;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.35;
  const stopAuto = () => (controls.autoRotate = false);
  controls.addEventListener("start", stopAuto);

  // Sky, sun and environment lighting.
  const sky = new Sky();
  sky.scale.setScalar(5000);
  scene.add(sky);
  const su = sky.material.uniforms;
  su.turbidity.value = 6;
  su.rayleigh.value = 1.6;
  su.mieCoefficient.value = 0.005;
  su.mieDirectionalG.value = 0.8;
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envRT: THREE.WebGLRenderTarget | null = null;

  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera;
  sc.left = -340;
  sc.right = 340;
  sc.top = 240;
  sc.bottom = -240;
  sc.near = 10;
  sc.far = 1600;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.6;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xdfefff, 0x4a5a3a, 0.6);
  scene.add(hemi);

  // Ground and site.
  const grass = new THREE.MeshStandardMaterial({ color: 0x6f9150, roughness: 1 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), grass);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);
  const lawn = new THREE.Mesh(
    new THREE.PlaneGeometry(SX(SITE.x1 - SITE.x0), SZ(SITE.y1 - SITE.y0)),
    new THREE.MeshStandardMaterial({ color: 0x7ea25a, roughness: 1 }),
  );
  lawn.rotation.x = -Math.PI / 2;
  lawn.position.set(X((SITE.x0 + SITE.x1) / 2), 0.02, Z((SITE.y0 + SITE.y1) / 2));
  lawn.receiveShadow = true;
  scene.add(lawn);

  const asphalt = new THREE.MeshStandardMaterial({ color: 0x3d4146, roughness: 0.92 });
  const stripes = stripesTexture();
  const parking = new THREE.MeshStandardMaterial({ map: stripes, roughness: 0.9 });
  const addPlane = (w: number, d: number, x: number, z: number, mat: THREE.Material, y = 0.06, rot = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
    m.rotation.x = -Math.PI / 2;
    m.rotation.z = -rot;
    m.position.set(x, y, z);
    m.receiveShadow = true;
    scene.add(m);
    return m;
  };
  // Perimeter road (north), boulevard (north–south) and the frontage road (south).
  addPlane(SX(SITE.x1 - SITE.x0) + 80, 14, X((SITE.x0 + SITE.x1) / 2), Z(SITE.y0) - 10, asphalt, 0.08);
  addPlane(16, SZ(864 - 40), X(BOULEVARD_X), Z(452), asphalt, 0.09);
  addPlane(1400, 16, 0, Z(SITE.y1) + 40, asphalt, 0.08);

  // Paved drive areas (the rendering is mostly paved between the buildings), inset from the site edge.
  const drive = new THREE.MeshStandardMaterial({ color: 0x5d6166, roughness: 0.95 });
  for (const [x0, y0, x1, y1] of [
    [185, 95, 770, 590],
    [830, 95, 1460, 625],
  ]) {
    addPlane(SX(x1 - x0), SZ(y1 - y0), X((x0 + x1) / 2), Z((y0 + y1) / 2), drive, 0.035);
  }

  // Parking around each building.
  for (const b of BUILDINGS) {
    const w = SX(b.w) + 44;
    const d = SZ(b.d) + 46;
    const p = addPlane(w, d, X(b.x), Z(b.y), parking, 0.05, b.rot ?? 0);
    const t = stripes.clone();
    t.needsUpdate = true;
    t.repeat.set(w / 20, d / 22);
    (p.material as THREE.MeshStandardMaterial) = parking.clone();
    (p.material as THREE.MeshStandardMaterial).map = t;
  }

  // Buildings.
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x2b2f33, roughness: 0.85 });
  const facade: Partial<Record<Kind, { mat: THREE.MeshStandardMaterial }>> = {};
  const facadeFor = (k: Kind) => {
    if (!facade[k]) {
      const { map, emissiveMap } = facadeTextures(k);
      facade[k] = {
        mat: new THREE.MeshStandardMaterial({ map, emissiveMap, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.55, metalness: 0.05 }),
      };
    }
    return facade[k]!.mat;
  };
  const accent = (color: number) => new THREE.MeshStandardMaterial({ color, roughness: 0.6 });
  const yellow = accent(0xe8c21a);
  const brick = accent(0xa5523f);
  const parapet = new THREE.MeshStandardMaterial({ color: 0x1f2326, roughness: 0.8 });
  const obstacles: { x: number; z: number; r: number }[] = [];

  for (const b of BUILDINGS) {
    const kind = b.kind ?? "retail";
    const w = SX(b.w);
    const d = SZ(b.d);
    const g = new THREE.Group();
    const wall = facadeFor(kind);
    const body = new THREE.Mesh(buildingGeometry(w, b.h, d), [wall, wall, roofMat, roofMat, wall, wall]);
    body.position.y = b.h / 2;
    body.castShadow = body.receiveShadow = true;
    g.add(body);
    // Dark roof blocks like the rendering (stepped parapets on retail and offices).
    if (kind !== "anchor") {
      const n = Math.max(1, Math.round(w / 14));
      for (let i = 0; i < n; i++) {
        const bw = (w / n) * 0.55;
        const blk = new THREE.Mesh(new THREE.BoxGeometry(bw, 1.6, d * 0.55), parapet);
        blk.position.set(-w / 2 + (w / n) * (i + 0.5), b.h + 0.8, -d * 0.1);
        blk.castShadow = true;
        g.add(blk);
      }
    } else {
      for (let i = 0; i < 4; i++) {
        const band = new THREE.Mesh(new THREE.BoxGeometry(w * 0.08, b.h * 0.5, 0.4), yellow);
        band.position.set(-w * 0.35 + i * w * 0.23, b.h * 0.25, d / 2 + 0.2);
        g.add(band);
      }
    }
    if (kind === "midrise") {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(6, b.h + 3, 6), brick);
      tower.position.set(-w / 2 + 3, (b.h + 3) / 2, d / 2 - 3);
      tower.castShadow = true;
      g.add(tower);
      const pool = new THREE.Mesh(
        new THREE.BoxGeometry(14, 0.3, 8),
        new THREE.MeshStandardMaterial({ color: 0x35c3e6, roughness: 0.1, metalness: 0.2, emissive: 0x0a6f8f, emissiveIntensity: 0.25 }),
      );
      pool.position.set(w / 2 + 10, 0.2, -d / 4);
      g.add(pool);
      const deck = new THREE.Mesh(new THREE.BoxGeometry(22, 0.15, 14), accent(0xd8cbb2));
      deck.position.set(w / 2 + 10, 0.1, -d / 4);
      deck.receiveShadow = true;
      g.add(deck);
    }
    g.position.set(X(b.x), 0, Z(b.y));
    g.rotation.y = -(b.rot ?? 0);
    scene.add(g);
    obstacles.push({ x: X(b.x), z: Z(b.y), r: Math.max(w, d) / 2 + 2 });
  }

  // Pond with a walking loop.
  const pondShape = new THREE.Shape();
  pondShape.absellipse(0, 0, SX(POND.rx), SZ(POND.ry), 0, Math.PI * 2, false, 0);
  const pathShape = new THREE.Shape();
  pathShape.absellipse(0, 0, SX(POND.rx) + 6, SZ(POND.ry) + 6, 0, Math.PI * 2, false, 0);
  const hole = new THREE.Path();
  hole.absellipse(0, 0, SX(POND.rx) + 3.5, SZ(POND.ry) + 3.5, 0, Math.PI * 2, true, 0);
  pathShape.holes.push(hole);
  const water = new THREE.Mesh(new THREE.ShapeGeometry(pondShape, 64), new THREE.MeshStandardMaterial({ color: 0x1f4a63, roughness: 0.05, metalness: 0.85 }));
  const path = new THREE.Mesh(new THREE.ShapeGeometry(pathShape, 64), new THREE.MeshStandardMaterial({ color: 0xd9d2c2, roughness: 0.9 }));
  for (const [m, y] of [
    [water, 0.12],
    [path, 0.1],
  ] as const) {
    m.rotation.x = -Math.PI / 2;
    m.position.set(X(POND.x), y, Z(POND.y));
    m.receiveShadow = true;
    scene.add(m);
  }
  obstacles.push({ x: X(POND.x), z: Z(POND.y), r: 0 });
  const inPond = (x: number, z: number) => ((x - X(POND.x)) / (SX(POND.rx) + 8)) ** 2 + ((z - Z(POND.y)) / (SZ(POND.ry) + 8)) ** 2 < 1;
  const blocked = (x: number, z: number) =>
    inPond(x, z) || obstacles.some((o) => o.r && Math.hypot(x - o.x, z - o.z) < o.r) || Math.abs(x - X(BOULEVARD_X)) < 10;

  // Trees (instanced): boulevard rows, site edge, pond edge and scattered outside.
  const treeSpots: [number, number, number][] = [];
  for (let z = Z(80); z < Z(860); z += 11) {
    treeSpots.push([X(BOULEVARD_X) - 12, z, 1], [X(BOULEVARD_X) + 12, z, 1]);
  }
  for (let x = X(SITE.x0); x < X(SITE.x1); x += 12) {
    treeSpots.push([x, Z(SITE.y0) + 4, 1], [x, Z(SITE.y1) + 22, 1.1]);
  }
  for (let z = Z(SITE.y0); z < Z(SITE.y1); z += 12) {
    treeSpots.push([X(SITE.x0) - 4, z, 1], [X(SITE.x1) + 4, z, 1]);
  }
  for (let a = 0; a < Math.PI * 2; a += 0.12) {
    treeSpots.push([X(POND.x) + Math.cos(a) * (SX(POND.rx) + 12), Z(POND.y) + Math.sin(a) * (SZ(POND.ry) + 12), 0.8]);
  }
  for (let i = 0; i < 260; i++) {
    const x = (rand() - 0.5) * 1400;
    const z = (rand() - 0.5) * 1000;
    if (x > X(SITE.x0) - 20 && x < X(SITE.x1) + 20 && z > Z(SITE.y0) - 30 && z < Z(SITE.y1) + 60) continue;
    treeSpots.push([x, z, 1.2 + rand() * 0.8]);
  }
  const spots = treeSpots.filter(([x, z]) => !inPond(x, z));
  const trunkGeo = new THREE.CylinderGeometry(0.25, 0.35, 3, 6);
  const crownGeo = new THREE.IcosahedronGeometry(3, 1);
  const trunks = new THREE.InstancedMesh(trunkGeo, new THREE.MeshStandardMaterial({ color: 0x5a4632 }), spots.length);
  const crowns = new THREE.InstancedMesh(crownGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, flatShading: true }), spots.length);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const col = new THREE.Color();
  spots.forEach(([x, z, s], i) => {
    const k = s * (0.85 + rand() * 0.35);
    m4.compose(new THREE.Vector3(x, 1.5 * k, z), q, new THREE.Vector3(k, k, k));
    trunks.setMatrixAt(i, m4);
    m4.compose(new THREE.Vector3(x, 4.6 * k, z), q.setFromEuler(new THREE.Euler(0, rand() * 6, 0)), new THREE.Vector3(k, k * 1.1, k));
    crowns.setMatrixAt(i, m4);
    crowns.setColorAt(i, col.setHSL(0.24 + rand() * 0.07, 0.42 + rand() * 0.2, 0.25 + rand() * 0.1));
  });
  crowns.castShadow = trunks.castShadow = true;
  scene.add(trunks, crowns);

  // Cars (instanced) on the parking around each building.
  const carColors = [0xf2f2f2, 0x1c1c1c, 0x8a8f95, 0xb3261e, 0x1f4e8c, 0xc9ccd0, 0x2f3a30];
  const cars: THREE.Matrix4[] = [];
  const carCols: number[] = [];
  for (const b of BUILDINGS) {
    const w = SX(b.w) + 40;
    const d = SZ(b.d) + 40;
    const rot = -(b.rot ?? 0);
    for (let u = -w / 2 + 3; u < w / 2 - 3; u += 2.8) {
      for (const v of [-d / 2 + 5, d / 2 - 5]) {
        if (rand() < 0.45) continue;
        const lx = u * Math.cos(rot) - v * Math.sin(rot);
        const lz = u * Math.sin(rot) + v * Math.cos(rot);
        const x = X(b.x) + lx;
        const z = Z(b.y) + lz;
        if (inPond(x, z) || Math.abs(x - X(BOULEVARD_X)) < 10) continue;
        cars.push(
          new THREE.Matrix4().compose(
            new THREE.Vector3(x, 0.75, z),
            new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rot, 0)),
            new THREE.Vector3(1, 1, 1),
          ),
        );
        carCols.push(carColors[Math.floor(rand() * carColors.length)]);
      }
    }
  }
  const carMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1.8, 1.4, 4.4),
    new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.6 }),
    cars.length,
  );
  cars.forEach((m, i) => {
    carMesh.setMatrixAt(i, m);
    carMesh.setColorAt(i, col.setHex(carCols[i]));
  });
  carMesh.castShadow = true;
  scene.add(carMesh);

  // Street lamps along the boulevard (glow at night).
  const lampSpots: [number, number][] = [];
  for (let z = Z(90); z < Z(850); z += 24) lampSpots.push([X(BOULEVARD_X) - 8, z], [X(BOULEVARD_X) + 8, z]);
  const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.12, 0.15, 7, 6), new THREE.MeshStandardMaterial({ color: 0x333333 }), lampSpots.length);
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xfff3d6, emissive: 0xffd28a, emissiveIntensity: 0 });
  const heads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.3, 8, 6), lampMat, lampSpots.length);
  lampSpots.forEach(([x, z], i) => {
    poles.setMatrixAt(i, m4.makeTranslation(x, 3.5, z));
    heads.setMatrixAt(i, m4.makeTranslation(x, 7.1, z));
  });
  scene.add(poles, heads);
  void blocked;

  // Stars for the night sky.
  const starGeo = new THREE.BufferGeometry();
  const starPos: number[] = [];
  for (let i = 0; i < 1500; i++) {
    const v = new THREE.Vector3().setFromSphericalCoords(2500, Math.acos(rand() * 0.95), rand() * Math.PI * 2);
    starPos.push(v.x, v.y, v.z);
  }
  starGeo.setAttribute("position", new THREE.Float32BufferAttribute(starPos, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false }));
  scene.add(stars);

  // Lighting moods.
  const sunDir = new THREE.Vector3();
  function setMood(m: Mood) {
    const elev = m === "day" ? 52 : m === "golden" ? 6 : -6;
    const azim = m === "day" ? 160 : 245;
    sunDir.setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - elev), THREE.MathUtils.degToRad(azim));
    su.sunPosition.value.copy(sunDir);
    su.rayleigh.value = m === "golden" ? 2.6 : m === "night" ? 0.4 : 1.6;
    su.turbidity.value = m === "golden" ? 9 : 6;
    sun.position.copy(sunDir).multiplyScalar(700);
    sun.color.set(m === "golden" ? 0xffb071 : m === "night" ? 0x8fa6d9 : 0xffffff);
    sun.intensity = m === "day" ? 3.4 : m === "golden" ? 2.4 : 0.35;
    hemi.intensity = m === "night" ? 0.3 : m === "golden" ? 0.45 : 0.35;
    stars.visible = m === "night";
    renderer.toneMappingExposure = m === "night" ? 0.85 : m === "golden" ? 0.6 : 0.55;
    const glow = m === "night" ? 0.9 : m === "golden" ? 0.12 : 0;
    for (const f of Object.values(facade)) f!.mat.emissiveIntensity = glow;
    lampMat.emissiveIntensity = m === "night" ? 3 : m === "golden" ? 0.8 : 0;
    scene.fog!.color.set(m === "night" ? 0x0b1422 : m === "golden" ? 0xe7b48a : 0xcfd8dc);
    sky.visible = m !== "night";
    scene.background = m === "night" ? new THREE.Color(0x0b1422) : null;
    envRT?.dispose();
    const envScene = new THREE.Scene();
    if (m === "night") envScene.background = new THREE.Color(0x101a2c);
    else envScene.add(sky.clone());
    envRT = pmrem.fromScene(envScene);
    scene.environment = envRT.texture;
    scene.environmentIntensity = m === "night" ? 0.35 : m === "golden" ? 0.6 : 0.3;
  }

  // Camera moves.
  let tween: { from: THREE.Vector3; to: THREE.Vector3; tFrom: THREE.Vector3; tTo: THREE.Vector3; t0: number } | null = null;
  function setView(v: View) {
    stopAuto();
    tween = {
      from: camera.position.clone(),
      to: fit(v),
      tFrom: controls.target.clone(),
      tTo: new THREE.Vector3(...VIEWS[v].target),
      t0: performance.now(),
    };
  }

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = container;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(container);

  let visible = true;
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(container);

  let raf = 0;
  const loop = (t: number) => {
    raf = requestAnimationFrame(loop);
    if (!visible) return;
    if (tween) {
      const k = Math.min(1, (t - tween.t0) / 1400);
      const e = k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2;
      camera.position.lerpVectors(tween.from, tween.to, e);
      controls.target.lerpVectors(tween.tFrom, tween.tTo, e);
      if (k === 1) tween = null;
    }
    controls.update();
    renderer.render(scene, camera);
  };

  setMood("day");
  raf = requestAnimationFrame(loop);

  return {
    setMood,
    setView,
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      controls.dispose();
      envRT?.dispose();
      pmrem.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
        mats.forEach((mat) => {
          (mat as THREE.MeshStandardMaterial).map?.dispose();
          (mat as THREE.MeshStandardMaterial).emissiveMap?.dispose();
          mat.dispose();
        });
      });
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
