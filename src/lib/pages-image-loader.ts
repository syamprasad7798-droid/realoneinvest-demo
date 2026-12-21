import { withBase } from "./base-path";

/**
 * next/image loader for the GitHub Pages demo build only (static export, no image optimizer).
 * Serves the original file, prefixed with the base path (the width is ignored), except Unsplash photos.
 */
export default function pagesImageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  // Unsplash stock photos are resized by Unsplash's own image CDN.
  if (src.startsWith("https://images.unsplash.com/")) return `${src}?w=${width}&q=${quality ?? 75}&auto=format&fit=crop`;
  return withBase(src);
}
