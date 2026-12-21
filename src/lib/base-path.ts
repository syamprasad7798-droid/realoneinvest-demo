/**
 * Base path for the GitHub Pages demo build (e.g. "/realoneinvest-demo"); empty everywhere else.
 * next/link adds the base path by itself; use withBase() for plain <a>, <img>, image loaders and
 * asset URLs built at runtime.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBase(path: string): string {
  if (!basePath || !path.startsWith("/") || path.startsWith("//")) return path;
  if (path === basePath || path.startsWith(`${basePath}/`)) return path;
  return `${basePath}${path}`;
}
