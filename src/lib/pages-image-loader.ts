import { withBase } from "./base-path";

/**
 * next/image loader for the GitHub Pages demo build only (static export, no image optimizer).
 * Serves the original file, prefixed with the base path. The width is ignored on purpose.
 */
export default function pagesImageLoader({ src }: { src: string; width: number; quality?: number }) {
  return withBase(src);
}
