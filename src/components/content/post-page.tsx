import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Post } from "@/lib/content";
import { post, posts } from "@/lib/content";
import { localImage } from "@/lib/links";
import { site } from "@/lib/site";
import { ConnectBlock } from "@/components/content/cta";
import { LeadForm } from "@/components/content/lead-form";
import { PostBody } from "@/components/content/post-body";
import { PostCard, formatDate, postHref } from "@/components/content/post-card";
import { Container } from "@/components/site/container";
import { JsonLd, breadcrumbJsonLd } from "@/components/site/jsonld";
import { SectionHead } from "@/components/site/section-head";
import { SplitHeading } from "@/components/fx/reveal";
import { Crosshairs } from "@/components/fx/ornaments";
import { ids } from "@/lib/schema";

const SECTION_LABEL = { insights: "Insights", community: "Community" } as const;

export function postMetadata(section: Post["section"], slug: string): Metadata {
  const p = post(section, slug);
  if (!p) return {};
  const img = localImage(p.image);
  return {
    title: p.title,
    description: p.seo.description ?? p.excerpt,
    alternates: { canonical: postHref(p) },
    openGraph: { type: "article", title: p.title, publishedTime: p.date, modifiedTime: p.modified, images: img ? [img] : undefined },
  };
}

export function PostPage({ section, slug }: { section: Post["section"]; slug: string }) {
  const p = post(section, slug);
  if (!p) notFound();
  const img = localImage(p.image);
  const more = posts(section).filter((x) => x.slug !== p.slug).slice(0, 3);
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    datePublished: p.date,
    dateModified: p.modified,
    image: img ? [site.url + img] : undefined,
    author: { "@type": "Organization", "@id": ids.org, name: site.name, url: site.url },
    publisher: { "@type": "Organization", "@id": ids.org, name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/brand/realoneinvest-logo.png` } },
    articleSection: SECTION_LABEL[section],
    keywords: [...p.categories, ...p.tags].filter((k) => k !== "Uncategorized").join(", ") || undefined,
    description: p.seo.description ?? p.excerpt,
    mainEntityOfPage: site.url + postHref(p),
  };
  return (
    <>
      <JsonLd data={ld} />
      <article>
        <header className="on-dark grain relative isolate overflow-hidden bg-brand-990 pt-14 pb-40 text-white sm:pt-20 sm:pb-48">
          <div aria-hidden className="absolute -top-48 -right-40 -z-10 h-[520px] w-[720px] rounded-full bg-brand-700/35 blur-[120px]" />
          <Crosshairs />
          <Container className="fx-load max-w-4xl">
            <JsonLd data={breadcrumbJsonLd([{ label: SECTION_LABEL[section], href: `/${section}` }, { label: p.title }])} />
            <nav aria-label="Breadcrumb">
              <ol className="lux-eyebrow flex flex-wrap items-center gap-3 text-white/55">
                <li>
                  <Link href="/" className="hover:text-white">Home</Link>
                </li>
                <li className="flex items-center gap-3">
                  <span aria-hidden className="h-px w-6 bg-white/30" />
                  <Link href={`/${section}`} className="hover:text-white">{SECTION_LABEL[section]}</Link>
                </li>
              </ol>
            </nav>
            <p className="lux-eyebrow mt-10 flex flex-wrap items-center gap-3 text-orange" data-reveal="">
              <time dateTime={p.date}>{formatDate(p.date)}</time>
              {p.categories[0] && p.categories[0] !== "Uncategorized" && (
                <>
                  <span aria-hidden className="h-px w-6 bg-orange/60" />
                  {p.categories[0]}
                </>
              )}
            </p>
            <SplitHeading as="h1" text={p.title} className="display-2 mt-5 text-white" />
          </Container>
        </header>
        {img && (
          <Container className="max-w-5xl">
            <div className="relative -mt-32 aspect-[16/9] overflow-hidden rounded-[2rem] bg-paper-2 shadow-[0_40px_100px_-40px_rgb(6_32_29/0.6)] sm:-mt-36">
              <Image src={img} alt={p.imageAlt ?? ""} fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
            </div>
          </Container>
        )}
        <Container className="max-w-3xl pt-14 pb-20">
          <PostBody html={p.bodyHtml} />
          <aside aria-labelledby="enquiry" className="mt-16 rounded-[2rem] border border-line bg-paper p-6 sm:p-10">
            <p className="lux-eyebrow text-orange-ink">Questions about this article?</p>
            <h2 id="enquiry" className="display-3 mt-2">Enquiry Form</h2>
            <div className="mt-4 rounded-xl bg-white p-1.5">
              <LeadForm src={site.forms.enquiry} title="Enquiry Form" height={640} />
            </div>
          </aside>
        </Container>
      </article>
      {more.length > 0 && (
        <section className="relative bg-paper py-24">
          <Crosshairs />
          <Container>
            <SectionHead eyebrow="Keep reading" title={`More from ${SECTION_LABEL[section]}`} />
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((m) => <PostCard key={m.slug} p={m} />)}
            </div>
          </Container>
        </section>
      )}
      <ConnectBlock />
    </>
  );
}
