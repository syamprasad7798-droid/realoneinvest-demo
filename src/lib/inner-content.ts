import { page, listings, propertyImages, type Listing, type Offering } from "./content";
export function source(key: string) {
  const blocks = page(key).blocks;
  function text(index: number, expected?: string) {
    const b = blocks[index];
    if (!b || !("text" in b) || !b.text.trim() || (expected && !b.text.toLowerCase().includes(expected.toLowerCase())))
      throw Error(`Missing ${key} block ${index} (${expected ?? "text"})`);
    return b.text;
  }
  function heading(label: string) {
    const index = blocks.findIndex((b) => "text" in b && b.text.trim() === label);
    if (index < 0) throw Error("Missing heading in " + key + ": " + label);
    return index;
  }
  const pairs = (...indices: number[]) => indices.map((i) => [text(i), text(i + 1)] as const);
  return { blocks, text, heading, pairs };
}
export function projectCover(record: Offering | Listing) {
  const covers: Record<string, string> = {
    "lexington-phase-1": "/media/home/towers.webp",
    "lexington-park_medical-office": "/media/home/north-aerial.webp",
    "custer-main-park": propertyImages(listings("lease").find((l) => l.slug === "custer-main-business-park")!)[0],
  };
  return covers[record.slug] ?? propertyImages(record)[0];
}
