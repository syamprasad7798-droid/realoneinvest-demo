import type { Post } from "./content";
import { localImage, youTubeId } from "./links";

// The archive stores Elementor lightbox originals on anchors, not on img elements.
export function eventPhotos(post: Post) {
  if (post.section !== "community") return [];
  const gallery = post.bodyHtml.split("Event Gallery")[1]?.split("Enquiry Form")[0] ?? "";
  // Four SABA "originals" are HTML error pages. Use their verified image derivatives.
  const originals = Array.from(new Set(Array.from(gallery.matchAll(/href="(\/media\/[^"]+\.(?:webp|jpe?g|png))"/gi), (m) => m[1])));
  if (post.slug === "saba-catalyst-2025") return originals.map((src) => src.replace("-scaled.jpg", "-2048x1152.jpg").replace("-5556.jpg", "-5556-768x768.jpg"));
  return originals;
}
export function editorialCover(post: Post) {
  if (post.slug === "platinum-ranch-project-set-to-break-ground-in-late-2025")
    return "/media/2025/12/Screenshot-2024-12-16-213348.png-2024-12-16-09-34-11-2193.png";
  const photos = eventPhotos(post);
  const pick: Record<string, number> = { "school-event": 6, "saba-catalyst-2025": 1, "ganesh-utsav-2025": 15, "dara-picnic-2025": 2, "it-serv-2k25": 3 };
  return photos[pick[post.slug]] ?? localImage(post.image);
}
export function articleMedia(post: Post) {
  const html = post.bodyHtml;
  if (!html.includes("elementor-widget-theme-post-title") || !html.includes("Load More")) return { body: html, video: null };
  const video = youTubeId(html.replaceAll("\\/", "/"));
  const start = html.indexOf("elementor-widget-text-editor");
  const stop = html.search(/>(?:Event Gallery|Enquiry Form|Related Videos|Related Blogs)<\/h[1-6]>/i);
  if (stop < 0) return { body: html, video };
  const body = start < 0 || start >= stop ? "" : html.slice(html.indexOf(">", start) + 1, html.lastIndexOf("<", stop));
  return { body, video };
}
