// Build the actual plaza collision geometry under Node without decoding images or allocating a GPU context.
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { Vector2, Vector3 } from "three";
import { planWalk, followWalk } from "../../src/components/showcase/tour/walk-route.ts";

registerHooks({
  resolve(name, context, next) {
    if (name === "@/lib/lexington-tenants") name = new URL("../../src/lib/lexington-tenants.ts", import.meta.url).href;
    if (context.parentURL?.includes("/showcase/tour/") && /^\.\/[-\w]+$/.test(name)) name += ".ts";
    return next(name, context);
  },
});

const gradient = { addColorStop() {} };
const noop = () => {};
const drawing = {
  beginPath: noop,
  moveTo: noop,
  lineTo: noop,
  stroke: noop,
  fill: noop,
  quadraticCurveTo: noop,
  fillRect: noop,
  fillText: noop,
  drawImage: noop,
  putImageData: noop,
  createRadialGradient: () => gradient,
  createLinearGradient: () => gradient,
  getImageData: () => ({ data: [] }),
};
globalThis.document = { createElement: () => ({ getContext: () => drawing }) };
globalThis.Image = class {
  set src(url) {
    assert.ok(url.endsWith(".jpg"));
    queueMicrotask(() => this.onload?.());
  }
};
const { buildRealonePlaza } = await import("../../src/components/showcase/tour/realone-plaza.ts");
const { lexington } = await import("../../src/components/showcase/tour/lexington.ts");
const { walls } = await buildRealonePlaza(lexington.assets, new AbortController().signal);
const { views, bounds, route } = lexington;
const goals = views.filter((v) => v.phase);
assert.deepEqual(goals.map((v) => v.phase).sort(), [1, 2, 3]);
const clear = ({ x, z }) =>
  x >= bounds.x0 && x <= bounds.x1 && z >= bounds.z0 && z <= bounds.z1 && !walls.some((w) => x > w.x0 && x < w.x1 && z > w.z0 && z < w.z1);
let count = 0;
for (const v of views.filter((v) => v.walk))
  for (const goal of goals) {
    const name = v.name + " → " + goal.name;
    const eye = new Vector3(...v.eye),
      aim = new Vector3(...v.aim);
    const dest = new Vector3(...goal.eye);
    assert.ok(clear(eye), name + " has an obstructed start");
    const points = planWalk(new Vector2(eye.x, eye.z), new Vector2(dest.x, dest.z), route, bounds, walls);
    assert.ok(points, name + " is unreachable");
    const advance = followWalk(points, eye, aim, goal);
    let done = false;
    for (let i = 0; !done && i < 5000; i++) {
      done = advance(1 / 30).done;
      assert.ok(clear(eye), name + " crossed an obstacle");
    }
    assert.ok(done && eye.distanceTo(dest) < 0.001, name + " failed to arrive");
    count++;
  }
console.log(count, "walking routes passed against", walls.length, "modeled obstacles.");
