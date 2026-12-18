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

export function sample(photo: HTMLImageElement, x: number, y: number, w: number, h: number) {
  const [c, g] = canvas(w, h);
  g.drawImage(photo, x, y, w, h, 0, 0, w, h);
  return finish(c);
}

export function weathered(base: string, strength = 1) {
  const [c, g] = canvas(1024);
  g.fillStyle = base;
  g.fillRect(0, 0, 1024, 1024);
  for (const size of [8, 32, 128, 512]) {
    const [layer, ctx] = canvas(size);
    ctx.fillStyle = "#888";
    ctx.fillRect(0, 0, size, size);
    noise(ctx, size, size, 170, size * 13);
    g.globalAlpha = 0.18 * strength;
    g.globalCompositeOperation = "overlay";
    for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) g.drawImage(layer, 1024 * x - 512, 1024 * y - 512, 1024, 1024);
  }
  noise(g, 1024, 1024, 26 * strength, 13);
  return finish(c);
}
export function contact() {
  const [c, g] = canvas(128);
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(16,11,7,.78)");
  grad.addColorStop(0.52, "rgba(22,16,9,.44)");
  grad.addColorStop(1, "rgba(25,16,9,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return finish(c);
}

export function sign(text: string) {
  const [c, g] = canvas(256, 64);
  g.font = "500 54px Arial";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = "white";
  g.fillText(text, 128, 32);
  return finish(c);
}
// Crossed cutouts retain the branching silhouette at street level.
export function tree(seed: number, leaves: boolean) {
  const [c, g] = canvas(512, 640);
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function branch(x: number, y: number, length: number, a: number, depth: number) {
    const u = x + Math.sin(a) * length,
      v = y - Math.cos(a) * length;
    g.lineWidth = 0.46 + depth ** 2 * 0.185;
    g.strokeStyle = depth < 4 ? "#776250" : "#57463a";
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(u, v);
    g.stroke();
    if (depth > 0) {
      for (const k of [-1, 0, 1])
        if (depth > 4 || rand() > 0.12) branch(u, v, length * (0.6 + rand() * 0.24), a + k * (0.24 + rand() * 0.45) + rand() * 0.36 - 0.18, depth - 1);
    } else if (leaves && rand() > 0.23) {
      g.fillStyle = ["#777739", "#586128", "#3e4b25", "#9e9a50", "#87944e"][Math.floor(rand() * 5)];
      for (let i = 0; i < 5; i++) g.fillRect(u + rand() * 23 - 11, v + rand() * 21 - 10, 2 + rand() * 4, 2 + rand() * 3);
    }
  }
  branch(256, 640, 149, 0, 7);
  return finish(c);
}

export function sky(photo: HTMLImageElement) {
  const [c, g] = canvas(2048, 1024);
  const grad = g.createLinearGradient(0, 210, 0, 520);
  grad.addColorStop(0, "#184987");
  grad.addColorStop(0.5, "#367fc5");
  grad.addColorStop(0.92, "#84b8e6");
  grad.addColorStop(1, "#fff0dc");
  g.fillStyle = grad;
  g.fillRect(0, 0, c.width, c.height);
  const [wisps, ctx] = canvas(2048, 220);
  ctx.drawImage(photo, 0, 0, 1600, 71, 0, 0, 2048, 220);
  ctx.globalCompositeOperation = "destination-in";
  const fade = ctx.createLinearGradient(0, 0, 0, 220);
  fade.addColorStop(0, "transparent");
  fade.addColorStop(0.65, "rgba(0,0,0,.36)");
  fade.addColorStop(1, "transparent");
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 2048, 220);
  // Feather both edges so the sky meets itself at the sphere seam.
  const edges = ctx.createLinearGradient(0, 0, 2048, 0);
  edges.addColorStop(0, "transparent");
  edges.addColorStop(0.18, "white");
  edges.addColorStop(0.82, "white");
  edges.addColorStop(1, "transparent");
  ctx.fillStyle = edges;
  ctx.fillRect(0, 0, 2048, 220);
  g.drawImage(wisps, 0, 286);
  return finish(c);
}
export function spotlight() {
  const [c, g] = canvas(128);
  const gradient = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(255,255,225,.35)");
  gradient.addColorStop(1, "rgba(255,224,152,0)");
  g.fillStyle = gradient;
  g.fillRect(0, 0, 128, 128);
  return finish(c);
}

// Crossed sprays of winter grasses. Fine blades use an alpha cutout so
// the silhouettes cast shadows and render in the same batch in every bed.
export function grasses() {
  const [c, g] = canvas(256, 192);
  let seed = 72;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 320; i++) {
    const bend = (random() - 0.5) * 218;
    const x = 128 + (random() - 0.5) * 64;
    const y = 10 + random() * 98 + Math.abs(bend) * 0.42;
    const gradient = g.createLinearGradient(0, 192, 0, y);
    gradient.addColorStop(0, "#30291d");
    gradient.addColorStop(0.5, random() > 0.45 ? "#777440" : "#9d925a");
    gradient.addColorStop(1, random() > 0.45 ? "#c4b574" : "#aaa760");
    g.fillStyle = gradient;
    g.beginPath();
    g.moveTo(x, 192);
    g.quadraticCurveTo(x + bend * 0.25, y - 14, 128 + bend, y);
    g.quadraticCurveTo(x + bend * 0.25 + 4, y - 10, x + 4, 192);
    g.fill();
  }
  return finish(c);
}
