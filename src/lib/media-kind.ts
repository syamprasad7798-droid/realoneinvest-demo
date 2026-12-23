// Recognized architectural views in the original listing records.
export function isRendering(src: string) {
  return /(?:\/view-(?:1-1|5)-|Rendering-|Renderring-|Screenshot-26\.|Sheet-3D-View|phase-1-3\.png)/i.test(src);
}
export type MediaKind = "photo" | "rendering" | "plan" | "poster";
const kinds: Record<string, MediaKind> = {
  "towers.webp": "rendering",
  "north-aerial.webp": "rendering",
  "Lexington-Phase-1": "rendering",
  "Custer-Main-Park": "plan",
  "Custer-Main-park": "photo",
  "phase-1-3": "rendering",
  "custer.webp": "rendering",
};
export function mediaKind(src: string): MediaKind {
  const name = src.split("/").at(-1)!;
  return (
    kinds[name] ??
    kinds[name.split(/\.(png|jpg)/)[0]] ??
    (isRendering(src) ? "rendering" : src.includes("/showcase/") || src.includes("/home/") ? "photo" : "plan")
  );
}
