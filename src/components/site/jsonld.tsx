import { site } from "@/lib/site";

/** Renders schema.org JSON-LD safely (no `</script>` break-out). */
export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export type Crumb = { label: string; href?: string };

/** schema.org BreadcrumbList for the visible breadcrumb trail. `path` is the current page. */
export function breadcrumbJsonLd(crumbs: Crumb[], path?: string) {
  const items = [{ label: "Home", href: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: c.href ? `${site.url}${c.href === "/" ? "" : c.href}` : path ? `${site.url}${path}` : undefined,
    })),
  };
}
