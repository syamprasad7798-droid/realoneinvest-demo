// Node 24. Exercise real motion math without a renderer, browser or timer drift.
import assert from "node:assert/strict";
import * as THREE from "three";
import { planWalk, followWalk } from "../../src/components/showcase/tour/walk-route.ts";
import { walkingControls } from "../../src/components/showcase/tour/walking.ts";

globalThis.window = new EventTarget();
globalThis.document = new EventTarget();
const motion = { matches: false };
globalThis.matchMedia = () => motion;

function harness(walls = []) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(65, 1, 0.1, 500);
  camera.position.set(0, 1.75, 0);
  const aim = new THREE.Vector3(0, 1.75, -8);
  const canvas = new EventTarget();
  canvas.getBoundingClientRect = () => ({ left: 0, top: 0, width: 800, height: 800 });
  const controller = new AbortController();
  const control = walkingControls(
    canvas,
    camera,
    aim,
    scene,
    { x0: -12, x1: 12, z0: -19, z1: 12 },
    walls,
    controller.signal,
    () => true,
    () => {},
    () => {},
  );
  function tap() {
    camera.lookAt(aim);
    camera.updateMatrixWorld();
    for (const name of ["pointerdown", "pointerup"]) {
      canvas.dispatchEvent(Object.assign(new Event(name), { clientX: 400, clientY: 600, isPrimary: true, button: 0 }));
    }
  }
  function close() {
    controller.abort();
    assert.equal(scene.children.length, 0);
  }
  return { control, eye: camera.position, aim, tap, close };
}
function run(hz) {
  const { control, eye, aim, close } = harness();
  control.press("forward");
  const t = performance.now();
  const frame = (i) => control.tick(t + (1000 * i) / hz);
  for (let i = 0; i <= hz; i++) frame(i);
  const before = eye.z;
  control.release("forward");
  for (let i = hz + 1; i <= hz * 2; i++) frame(i);
  const after = eye.z;
  assert.ok(after < before && before - after < 0.18);
  assert.equal(eye.y, 1.75);
  assert.ok(Math.abs(aim.z - eye.z + 8) < 1e-6);
  frame(hz * 3);
  assert.equal(eye.z, after);
  close();
  return after;
}
const distances = [30, 60, 120].map(run);
assert.ok(Math.max(...distances) - Math.min(...distances) < 0.04);
{
  const { control, eye, close } = harness([{ x0: 0.3, x1: 2, z0: -4, z1: -0.3 }]);
  control.step(0.9, 0.9);
  assert.ok(eye.x < 0.3 || eye.z > -0.3);
  control.step(0, 50);
  assert.ok(eye.z >= -19);
  close();
}
for (const blocked of [false, true]) {
  const { control, eye, tap, close } = harness(blocked ? [{ x0: -1, x1: 1, z0: -2, z1: -1 }] : []);
  tap();
  const start = performance.now();
  for (let i = 0; i <= 90; i++) control.tick(start + (i * 1000) / 60);
  const destination = eye.z;
  if (blocked) assert.equal(destination, 0);
  else assert.ok(destination < -4 && destination > -6);
  control.press("right");
  control.tick(performance.now() + 16);
  window.dispatchEvent(new Event("blur"));
  const paused = eye.clone();
  control.tick(performance.now() + 64);
  assert.ok(eye.equals(paused));
  close();
}
motion.matches = true;
{
  const { eye, tap, close } = harness();
  tap();
  assert.ok(eye.z < -4);
  close();
}
console.log("Walking speed, deceleration, clear and blocked taps, bounds, focus loss, reduced motion and cleanup passed.");

// Walk both ways around a parked vehicle, with the two approaches joined
// by a sidewalk. Check the entire track, including turns and the final yaw.
for (const reverse of [true, false]) {
  const wall = { x0: -9, x1: -5, z0: -2, z1: 2 };
  const bounds = { x0: -22, x1: 22, z0: -9, z1: 9 };
  const east = new THREE.Vector2(18, 0),
    west = new THREE.Vector2(-18, 0);
  const [start, end] = reverse ? [west, east] : [east, west];
  const points = planWalk(
    start,
    end,
    [
      [5, 5],
      [-3, 5],
    ],
    bounds,
    [wall],
  );
  assert.ok(points);
  const eye = new THREE.Vector3(start.x, 1.75, start.y);
  const aim = eye.clone().add(new THREE.Vector3(0, 0, -10));
  const dest = [end.x, 1.75, end.y];
  const run = followWalk(points, eye, aim, { eye: dest, aim: [end.x, 3, -10] });
  let arrived = false;
  for (let frame = 0; frame < 1800; frame++) {
    const before = eye.clone();
    const { done } = run(1 / 60, frame > 200 && frame < 420);
    assert.ok(eye.distanceTo(before) < 0.2);
    assert.ok(Math.abs(eye.y - 1.75) < 1e-9);
    assert.ok(eye.x <= wall.x0 || eye.x >= wall.x1 || eye.z <= wall.z0 || eye.z >= wall.z1);
    if (done) {
      arrived = true;
      break;
    }
  }
  assert.ok(arrived && eye.distanceTo(new THREE.Vector3(...dest)) < 0.001);
  assert.equal(planWalk(start, end, [], bounds, [{ ...wall, z0: -12, z1: 12 }]), null);
}
console.log("Bidirectional sidewalk routes, obstacle avoidance, pace changes and unreachable destinations passed.");
