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
    // Normalize imported article text without modifying links, image paths or source records.
    textFilter: (text) =>
      text
        .replace(/\bneighbour/gi, (word) => word.replace("ou", "o"))
        .replace(/\bfavourable\b/g, "favorable")
        .replace(/\brecognise\b/g, "recognize")
        .replace(/\bcentres\b/gi, (word) => word[0] + "enters")
        .replace(/\bfulfil(s?)\b/g, "fulfill$1"),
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
      img: ["src", "alt", "width", "height", "loading", "decoding"],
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
      className="article-copy prose prose-lg mt-6 max-w-none prose-headings:font-serif prose-a:text-brand-700 prose-img:rounded-xl"
      dangerouslySetInnerHTML={{ __html: cleanWpHtml(html) }}
    />
  );
}
function outline(html: string) {
  const headings: string[] = [];
  let level = 1;
  const content = cleanWpHtml(html).replace(/<h([2-6])>([\s\S]*?)<\/h\1>/gi, (_, n, text) => {
    const label = text.replace(/<[^>]*>/g, "").trim();
    if (!label) return "";
    level = Math.min(level + 1, Number(n));
    return `<h${level} id="section-${headings.push(label)}">${text}</h${level}>`;
  });
  return { headings, content };
}
export function ReadingBody({ html }: { html: string }) {
  const { headings, content } = outline(html);
  return (
    <>
      {headings.length >= 4 && (
        <nav className="ri-index" aria-label="On this page">
          <strong>On this page</strong>
          {headings.map((label, i) => (
            <a key={i} href={"#section-" + (i + 1)} dangerouslySetInnerHTML={{ __html: label }} />
          ))}
        </nav>
      )}
      <div className="article-copy prose" dangerouslySetInnerHTML={{ __html: content }} />
    </>
  );
}
