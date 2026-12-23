export function formatPostDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}
export function cleanArticle(html: string, title: string, image: string | null) {
  // Collect every editor widget, including text following forms, rather than truncating at a heading.
  const editors = Array.from(html.matchAll(/<div\b[^>]*class="[^"]*elementor-widget-text-editor[^"]*"[^>]*>/gi));
  if (editors.length) {
    html = editors
      .map((m) => {
        const start = m.index! + m[0].length;
        let depth = 1;
        for (const tag of html.slice(start).matchAll(/<\/?div\b[^>]*>/gi)) {
          depth += tag[0][1] === "/" ? -1 : 1;
          if (!depth) return html.slice(start, start + tag.index!);
        }
        throw new Error("Unclosed editor in " + title);
      })
      .join("\n");
  } else if (html.includes("elementor-widget-theme-post-title") && html.includes("Load More")) return "";
  return html
    .replace(/\[3d-flip-book[^\]]*\]\[\/3d-flip-book\]/gi, "")
    .replace(/<h[1-6]\b[^>]*>([^<]*)<\/h[1-6]>/gi, (all, t) =>
      t.trim() === title || /^(Enquiry Form|Related Blogs|Related Videos|Sample)$/i.test(t.trim()) ? "" : all,
    )
    .replace(/<img\b[^>]*>/gi, (tag) => (image && tag.includes('src="' + image + '"') ? "" : tag))
    .replace(/<li>\s*<a [^>]+>Home<\/a>\s*<\/li>/gi, "")
    .replace(/Name\s+Email\s+Message\s+Send|Read More »\s*Load More/g, "")
    .trim();
}
// NEEDS LEGAL REVIEW. Simple interest, never reinvest the payments.
export function illustration(amount: number, quarterly: boolean) {
  if (!Number.isFinite(amount) || amount < 50000) return null;
  const series = amount >= 400000 ? 3 : amount >= 200000 ? 2 : 1;
  const annual = (amount * (11 + series)) / 100;
  return { series, annual, payment: quarterly ? annual / 4 : annual, total: annual * 5 };
}
