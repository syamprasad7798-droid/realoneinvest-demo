import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export type Point = [number, number, number];
type Surface = T.Material & { userData: { tile?: number[] } };
export function surface(options: T.MeshStandardMaterialParameters = {}, tile?: number[]) {
  const mat = new T.MeshStandardMaterial({ vertexColors: true, ...options });
  mat.userData.tile = tile;
  return mat;
}

// Bake local transforms, world-scale UVs and vertex tint into one static batch per surface.
export class Model {
  root = new T.Group();
  private batches = new Map<Surface, T.BufferGeometry[]>();
  private transform = new T.Matrix4();
  private seed = 931;
  random = () => (this.seed = (this.seed * 16807) % 2147483647) / 2147483647;
  at(position: Point, yaw: number, build: () => void) {
    const prev = this.transform;
    this.transform = prev.clone().multiply(new T.Matrix4().makeRotationY(yaw).setPosition(...position));
    build();
    this.transform = prev;
  }
  add(geo: T.BufferGeometry, mat: Surface, tint: number, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) {
    const { position, normal, uv } = geo.attributes;
    const color = new T.Color(tint);
    const rgb = new Float32Array(position.count * 3);
    const tile = mat.userData.tile;
    for (let i = 0; i < position.count; i++) {
      color.toArray(rgb, i * 3);
      if (tile) {
        const side = Math.abs(normal.getX(i)) > 0.9;
        const top = Math.abs(normal.getY(i)) > 0.9;
        uv.setXY(i, (side ? position.getZ(i) + z : position.getX(i) + x) / tile[0], (top ? position.getZ(i) + z : position.getY(i) + y) / (tile[1] ?? tile[0]));
      }
    }
    geo.setAttribute("color", new T.BufferAttribute(rgb, 3));
    geo.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz)).setPosition(x, y, z)).applyMatrix4(this.transform);
    if (!this.batches.has(mat)) this.batches.set(mat, []);
    this.batches.get(mat)!.push(geo);
  }
  box = (mat: Surface, color: number, x: number, y: number, z: number, w: number, h: number, d: number, rx = 0, ry = 0, rz = 0) =>
    this.add(new T.BoxGeometry(w, h, d), mat, color, x, y, z, rx, ry, rz);
  sheet = (mat: Surface, color: number, x: number, y: number, z: number, w: number, h: number, rx = 0, ry = 0, rz = 0) =>
    this.add(new T.PlaneGeometry(w, h), mat, color, x, y, z, rx, ry, rz);
  floor = (mat: Surface, color: number, x: number, z: number, w: number, d: number, y = 0.016, angle = 0) =>
    this.sheet(mat, color, x, y, z, w, d, -Math.PI / 2, 0, angle);
  pole = (mat: Surface, color: number, x: number, y: number, z: number, r: number, h: number, tilt = 0) =>
    this.add(new T.CylinderGeometry(r * 0.93, r, h, 10), mat, color, x, y, z, 0, 0, tilt);
  finish() {
    for (const [material, parts] of this.batches) {
      const mesh = new T.Mesh(mergeGeometries(parts), material);
      mesh.receiveShadow = true;
      mesh.castShadow = material.userData.shadow !== false;
      this.root.add(mesh);
      for (const g of parts) g.dispose();
    }
    this.batches.clear();
    return this.root;
  }
}
