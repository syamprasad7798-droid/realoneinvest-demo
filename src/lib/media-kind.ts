// Recognized architectural views in the original listing records.
export function isRendering(src: string) {
  return /(?:\/view-(?:1-1|5)-|Rendering-|Renderring-|Screenshot-26\.|Sheet-3D-View|phase-1-3\.png)/i.test(src);
}
