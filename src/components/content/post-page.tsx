import { formatPostDate, cleanArticle } from "@/lib/inner";
import { PageHero, ConnectBand } from "../inner/parts";
import { Lightbox } from "../inner/controls";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Post } from "@/lib/content";
import { post, posts } from "@/lib/content";
import { articleMedia, eventPhotos, editorialCover } from "@/lib/editorial";
import { VideoFacade } from "./video-facade";
import { Gallery } from "./gallery";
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
  const img = editorialCover(p);
  return {
    title: p.title,
    description: p.seo.description || p.excerpt || p.title,
    alternates: { canonical: postHref(p) },
    openGraph: { type: "article", title: p.title, publishedTime: p.date, modifiedTime: p.modified, images: img ? [img] : undefined },
  };
}

export function PostPage({ section, slug }: { section: Post["section"]; slug: string }) {
  const p = post(section, slug);
  if (!p) notFound();
  const img = editorialCover(p);
  const { video, body } = articleMedia(p);
  const photos = eventPhotos(p).sort((a, b) => Number(b === img) - Number(a === img));
  const affinity = (other: Post) =>
    other.tags.filter((tag) => p.tags.includes(tag)).length * 2 + Number(other.categories.some((c) => p.categories.includes(c)));
  const more = posts(section)
    .filter((x) => x.slug !== p.slug)
    .sort((a, b) => affinity(b) - affinity(a))
    .slice(0, 3);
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
    description: p.seo.description || p.excerpt || p.title,
    mainEntityOfPage: site.url + postHref(p),
  };
  if (section === "community")
    return (
      <div className="ri">
        <JsonLd data={ld} />
        <PageHero
          variant="split"
          title={p.title}
          eyebrow={formatPostDate(p.date)}
          lead={p.categories[0]}
          crumbs={[{ label: "Community", href: "/community" }, { label: p.title }]}
          side={p.image && <Lightbox kind="poster" images={[p.image]} name={p.title} />}
        />
        <section className="ri-frame ri-section">
          <PostBody html={cleanArticle(p.bodyHtml, p.title, p.image)} />
          {photos.length > 0 && (
            <>
              <h2>Event Gallery</h2>
              <Lightbox wall images={photos} name={p.title} kind="photo" />
            </>
          )}
          <details className="inquiry">
            <summary>Open inquiry form</summary>
            <LeadForm src={site.forms.enquiry} title="Contact our team" height={640} />
          </details>
          <h2>More from Community</h2>
          <div className="ri-grid">
            {more.map((x) => (
              <PostCard key={x.slug} p={x} />
            ))}
          </div>
        </section>
        <ConnectBand title="Talk with Our Team" />
      </div>
    );
  return (
    <>
      <JsonLd data={ld} />
      <article>
        <header className="story-heading relative isolate overflow-hidden bg-brand-990 pt-12 pb-10 text-white sm:pt-20 sm:pb-20">
          <Crosshairs />
          <Container className="fx-load max-w-4xl">
            <JsonLd data={breadcrumbJsonLd([{ label: SECTION_LABEL[section], href: `/${section}` }, { label: p.title }])} />
            <nav aria-label="Breadcrumb">
              <ol className="lux-eyebrow flex flex-wrap items-center gap-3 text-white/80">
                <li>
                  <Link href="/" className="hover:underline">
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-3">
                  <span aria-hidden className="h-px w-6 bg-white/50" />
                  <Link href={`/${section}`} className="hover:underline">
                    {SECTION_LABEL[section]}
                  </Link>
                </li>
              </ol>
            </nav>
            <p className="lux-eyebrow mt-10 flex flex-wrap items-center gap-3 text-orange-soft" data-reveal="">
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
        {video ? (
          <Container className="mt-10 max-w-5xl">
            <VideoFacade id={video} title={p.title} />
          </Container>
        ) : photos.length ? (
          <Container className="mt-10 max-w-5xl">
            <Gallery event images={photos} name={p.title} />
          </Container>
        ) : (
          img && (
            <Container className="mt-10 max-w-5xl">
              <div className="relative aspect-[16/9] overflow-hidden bg-paper-2">
                <Image src={img} alt={p.imageAlt || p.title} fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-contain" />
              </div>
            </Container>
          )
        )}
        <Container className="max-w-3xl py-10">
          {body && <PostBody html={body} />}
          <aside aria-labelledby="enquiry" className="mt-12 border-y border-line py-8">
            <p className="lux-eyebrow text-orange-ink">Questions about this article?</p>
            <h2 id="enquiry" className="display-3 mt-2">
              Contact our team
            </h2>
            <details className="inquiry">
              <summary>Open inquiry form</summary>
              <LeadForm src={site.forms.enquiry} title="Contact our team" height={640} />
            </details>
          </aside>
        </Container>
      </article>
      {more.length > 0 && (
        <section className="relative bg-paper py-16 sm:py-20">
          <Crosshairs />
          <Container>
            <SectionHead eyebrow="Keep reading" title={`More from ${SECTION_LABEL[section]}`} />
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((m) => (
                <PostCard key={m.slug} p={m} />
              ))}
            </div>
          </Container>
        </section>
      )}
      <ConnectBlock />
    </>
  );
}
