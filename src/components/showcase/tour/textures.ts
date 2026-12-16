/** Procedural, tileable textures (canvas) for the 3D tours. Sizes are chosen so 1 texture repeat ≈ the metres noted. */
import * as THREE from "three";

function canvas(w: number, h = w) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!] as const;
}

function noise(g: CanvasRenderingContext2D, w: number, h: number, amount: number, seed = 1) {
  let s = seed;
  const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const img = g.getImageData(0, 0, w, h);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (r() - 0.5) * amount;
    img.data[i] += n;
    img.data[i + 1] += n;
    img.data[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
}

function finish(c: HTMLCanvasElement, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

/** Cream stucco, 1 repeat = 4 m. */
export function stucco(color = "#e8e0cf") {
  const [c, g] = canvas(256);
  g.fillStyle = color;
  g.fillRect(0, 0, 256, 256);
  noise(g, 256, 256, 14, 3);
  return finish(c);
}

/** Dark running-bond brick, 1 repeat = 1.2 m wide × 0.6 m tall. */
export function brick(base = [74, 62, 56]) {
  const [c, g] = canvas(256, 128);
  g.fillStyle = "#8a8378";
  g.fillRect(0, 0, 256, 128);
  let s = 9;
  const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const rows = 8;
  const bh = 128 / rows;
  const bw = 256 / 5;
  for (let y = 0; y < rows; y++) {
    const off = y % 2 ? bw / 2 : 0;
    for (let x = -1; x < 6; x++) {
      const k = 0.82 + r() * 0.3;
      g.fillStyle = `rgb(${base[0] * k},${base[1] * k},${base[2] * k})`;
      g.fillRect(x * bw + off + 1.5, y * bh + 1.5, bw - 3, bh - 3);
    }
  }
  noise(g, 256, 128, 18, 5);
  return finish(c);
}

/** Broom-finished concrete with saw-cut joints; 1 repeat = 4.5 m. */
export function concrete(color = "#cbc7be") {
  const [c, g] = canvas(256);
  g.fillStyle = color;
  g.fillRect(0, 0, 256, 256);
  noise(g, 256, 256, 16, 7);
  g.strokeStyle = "rgba(90,85,78,0.45)";
  g.lineWidth = 2;
  g.strokeRect(0, 0, 256, 256);
  return finish(c);
}

/** Red/brown clay pavers in herringbone; 1 repeat = 1.2 m. */
export function pavers() {
  const [c, g] = canvas(256);
  g.fillStyle = "#6e4a3e";
  g.fillRect(0, 0, 256, 256);
  let s = 4;
  const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const u = 32;
  for (let y = -2; y < 10; y++) {
    for (let x = -2; x < 10; x++) {
      const k = 0.85 + r() * 0.3;
      g.fillStyle = `rgb(${158 * k},${92 * k},${74 * k})`;
      const px = x * u + y * u;
      const py = y * u - x * 0;
      if ((x + y) % 2 === 0) g.fillRect(px % 256, py, u * 2 - 3, u - 3);
      else g.fillRect(px % 256, py, u - 3, u * 2 - 3);
    }
  }
  noise(g, 256, 256, 12, 8);
  return finish(c);
}

/** Red-and-white striped awning fabric; 1 repeat = 1 m across. */
export function awning(red = "#8f1f2c") {
  const [c, g] = canvas(64);
  g.fillStyle = red;
  g.fillRect(0, 0, 64, 64);
  g.fillStyle = "rgba(0,0,0,0.18)";
  for (let x = 0; x < 64; x += 16) g.fillRect(x, 0, 8, 64);
  return finish(c);
}

/** Parking-lot paving with white stall lines; 1 repeat = one 2.75 m stall, 5.5 m deep. */
export function stalls(color = "#c4c0b7") {
  const [c, g] = canvas(128, 256);
  g.fillStyle = color;
  g.fillRect(0, 0, 128, 256);
  noise(g, 128, 256, 14, 11);
  g.fillStyle = "rgba(255,255,255,0.92)";
  g.fillRect(0, 0, 4, 256);
  return finish(c);
}

/** Asphalt road; 1 repeat = 8 m. */
export function asphalt() {
  const [c, g] = canvas(256);
  g.fillStyle = "#55575a";
  g.fillRect(0, 0, 256, 256);
  noise(g, 256, 256, 26, 13);
  return finish(c);
}

/** Bark mulch for planting beds. */
export function mulch() {
  const [c, g] = canvas(128);
  g.fillStyle = "#4b3326";
  g.fillRect(0, 0, 128, 128);
  noise(g, 128, 128, 40, 17);
  return finish(c);
}

/** Soft round light pool, for fake lamp light on the ground at night. */
export function glow() {
  const [c, g] = canvas(128);
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, "rgba(255,214,160,0.9)");
  grd.addColorStop(0.4, "rgba(255,200,140,0.35)");
  grd.addColorStop(1, "rgba(255,200,140,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Big address numerals, white on transparent. */
export function label(text: string, color = "#f5f3ee") {
  const [c, g] = canvas(256, 96);
  g.clearRect(0, 0, 256, 96);
  g.fillStyle = color;
  g.font = "600 72px Inter, Helvetica, Arial, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, 128, 52);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
