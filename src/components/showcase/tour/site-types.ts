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
};
export type Property = {
  id: string;
  name: string;
  location: string;
  assets: string;
  poster?: string;
  phase?: string;
  showPins?: boolean;
  otherTour?: { label: string; href: string; before?: boolean };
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
