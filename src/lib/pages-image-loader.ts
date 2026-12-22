import { withBase } from "./base-path";

import manifest from "./pages-images.json";

// The Pages build supplies candidate widths in ascending order. Zero denotes native resolution.
const variants = manifest as unknown as Record<string, [number, string][]>;
export default function pagesImageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  // Unsplash stock photos are resized by Unsplash's own image CDN.
  if (src.startsWith("https://images.unsplash.com/")) return `${src}?w=${width}&q=${quality ?? 75}&auto=format&fit=crop`;
  const match = variants[src]?.find(([w]) => !w || w >= width);
  return withBase(match?.[1] ?? src);
}
