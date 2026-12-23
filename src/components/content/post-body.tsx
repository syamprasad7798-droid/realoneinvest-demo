import sanitizeHtml from "sanitize-html";
import { withBase } from "@/lib/base-path";
import { mapHref } from "@/lib/links";

/** WordPress post HTML, sanitized at build time, with old links rewritten and missing images dropped. */
export function cleanWpHtml(html: string) {
  // Embedded PDF brochures become a download link (the files are re-hosted under /media).
  const withPdfLinks = html.replace(
    /<iframe[^>]*src="([^"]+\.pdf)"[^>]*>[\s\S]*?<\/iframe>/gi,
    (_m, src: string) => `<p><a href="${src}">Download the brochure (PDF)</a></p>`,
  );
  return sanitizeHtml(withPdfLinks, {
    allowedTags: [
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "p",
      "a",
      "ul",
      "ol",
      "li",
      "strong",
      "b",
      "em",
      "i",
      "blockquote",
      "figure",
      "figcaption",
      "img",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td",
      "br",
      "hr",
      "span",
      "iframe",
    ],
    allowedAttributes: {
      a: ["href", "title"],
      img: ["src", "alt", "width", "height"],
      iframe: ["src", "title", "allow", "allowfullscreen"],
      table: ["tabindex"],
      th: ["colspan", "rowspan"],
      td: ["colspan", "rowspan"],
    },
    allowedIframeHostnames: ["www.youtube.com", "www.youtube-nocookie.com"],
    transformTags: {
      table: () => ({ tagName: "table", attribs: { tabindex: "0" } }),
      h1: "h2",
      // WordPress posts skip levels (h2 → h4); keep the outline sequential.
      h4: "h3",
      h5: "h4",
      h6: "h4",
      a: (tagName, attribs) => ({ tagName, attribs: { ...attribs, href: withBase(mapHref(attribs.href ?? "")) } }),
      img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, src: withBase(attribs.src ?? ""), loading: "lazy", decoding: "async" } }),
      iframe: (tagName, attribs) => ({ tagName, attribs: { ...attribs, loading: "lazy", title: attribs.title || "Embedded video" } }),
    },
    exclusiveFilter: (frame) =>
      (frame.tag === "a" && !frame.text.trim() && !frame.mediaChildren.length) ||
      (frame.tag === "img" && !String(frame.attribs.src || "").startsWith(withBase("/media/"))) ||
      (frame.tag === "p" && !frame.text.trim() && !frame.mediaChildren.length),
  });
}

export function PostBody({ html }: { html: string }) {
  return (
    <div
      className="article-copy prose prose-lg mt-6 max-w-none prose-headings:font-serif prose-headings:font-semibold prose-a:text-brand-700 prose-img:rounded-xl"
      dangerouslySetInnerHTML={{ __html: cleanWpHtml(html) }}
    />
  );
}
