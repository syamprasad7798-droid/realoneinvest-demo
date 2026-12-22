import type { Group, MeshStandardMaterial, Mesh, MeshBasicMaterial } from "three";
import type { Point } from "./geometry";
export type Rect = { x0: number; x1: number; z0: number; z1: number };
export type View = {
  name: string;
  eye: Point;
  aim: Point;
  fov: number;
  photo?: string;
  detail: string;
  pin?: Point;
  portraitAim?: Point;
  walk?: boolean;
  plan?: boolean;
  origin?: number;
  phase?: number;
  /** Menu section: 1–3 for a phase, 0 for views of the whole site. */
  group?: 0 | 1 | 2 | 3;
  /** Index into Property.tenants for a tenant viewpoint. */
  tenant?: number;
  span?: number;
  wide?: boolean;
  frontAerial?: boolean;
};
export type Property = {
  id: string;
  name: string;
  location: string;
  assets: string;
  poster?: string;
  phase?: string;
  showPins?: boolean;
  tenants?: { name: string; tone: string; at: Point }[];
  route?: [number, number][];
  views: View[];
  intro: Point[];
  sun: Point;
  bounds: Rect;
};
export type Site = {
  root: Group;
  walls: Rect[];
  glass: MeshStandardMaterial[];
  lamps: MeshStandardMaterial;
  sky: MeshBasicMaterial;
  ring: Mesh;
  skyline: MeshBasicMaterial;
  spill: Group;
};
