import type * as THREE from "three";

/** Axis-aligned rectangle on the ground (metres). x runs along the frontage, z away from the street. */
export type Rect = { x0: number; x1: number; z0: number; z1: number };

export type MapShape = Rect & { kind: "building" | "paseo" | "parking" | "road" | "walk" | "green"; label?: string };

/** What a site builder hands to the tour engine. */
export type BuiltSite = {
  root: THREE.Group;
  /** Rectangles a walking visitor cannot enter (buildings). */
  colliders: Rect[];
  /** Where a visitor may walk. */
  walkBounds: Rect;
  /** Shapes for the mini-map. */
  map: MapShape[];
  /** Materials that glow at night (storefront glass, sconces, lamp heads), with their night intensity. */
  nightGlow: { mat: THREE.MeshStandardMaterial; night: number; dusk: number }[];
  /** Ground light pools, shown at night. */
  lightPools: THREE.Object3D[];
  /** Where walk mode starts, and the point it faces. */
  spawn: { x: number; z: number; lookX: number; lookZ: number };
  /** Overview ("dollhouse") camera. */
  overview: { pos: [number, number, number]; target: [number, number, number] };
  /** Ground rectangle used for click-to-walk raycasts. */
  floor: THREE.Mesh;
};
