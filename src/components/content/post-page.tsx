import { Share } from "../inner/experience";
import { formatPostDate, cleanArticle } from "@/lib/inner";
import { PageHero, ConnectBand } from "../inner/parts";
import { Lightbox } from "../inner/controls";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Post } from "@/lib/content";
import { post, posts } from "@/lib/content";
import { articleMedia, eventPhotos, editorialCover } from "@/lib/editorial";
import { VideoFacade } from "./video-facade";
import { site } from "@/lib/site";
import { LeadForm } from "@/components/content/lead-form";
import { PostBody, ReadingBody } from "@/components/content/post-body";
import { PostCard, postHref } from "@/components/content/post-card";
import { JsonLd } from "@/components/site/jsonld";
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
    other.tags.filter((tag) => p.tags.includes(tag)).length * 2 + 1000 * Number(other.categories.some((c) => p.categories.includes(c)));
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
  const minutes = Math.max(
    1,
    Math.ceil(
      body
        .replace(/<[^>]*>/g, " ")
        .trim()
        .split(/\s+/).length / 220,
    ),
  );
  return (
    <div className="ri">
      <JsonLd data={ld} />
      <article className="ri-article">
        <div className="ri-progress" aria-hidden />
        <PageHero
          title={p.title}
          eyebrow={p.categories[0] === "Uncategorized" ? "Insights" : p.categories[0]}
          crumbs={[{ label: "Insights", href: "/insights" }, { label: p.title }]}
          lead={
            <>
              <time dateTime={p.date}>{formatPostDate(p.date)}</time>
              {body && " · " + minutes + " min read"}
            </>
          }
        />
        <div className="ri-frame ri-section">
          <div className="ri-lead-art">
            {video ? <VideoFacade id={video} title={p.title} /> : img && <Image src={img} alt={p.imageAlt || p.title} width={1040} height={545} priority />}
          </div>
          <div className="ri-reading">
            <Share />
            <ReadingBody html={body} />
            <h2>Questions about this article?</h2>
            <details className="inquiry">
              <summary>Open inquiry form</summary>
              <LeadForm src={site.forms.enquiry} title="Contact our team" height={640} />
            </details>
          </div>
        </div>
      </article>
      <section className="ri-frame ri-section">
        <h2>More from Insights</h2>
        <div className="ri-grid">
          {more.map((m) => (
            <PostCard key={m.slug} p={m} />
          ))}
        </div>
      </section>
      <ConnectBand title="Talk with Our Team" />
    </div>
  );
}
