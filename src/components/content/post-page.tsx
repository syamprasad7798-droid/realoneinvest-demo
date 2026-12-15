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
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/brand/realoneinvest-logo.png` } },
    mainEntityOfPage: site.url + postHref(p),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <article>
        <header className="bg-paper pb-10 pt-10 sm:pt-14">
          <Container className="max-w-3xl">
            <nav aria-label="Breadcrumb" className="text-sm text-muted-ink">
              <ol className="flex flex-wrap gap-1.5">
                <li><Link href="/" className="hover:text-brand-700">Home</Link> /</li>
                <li><Link href={`/${section}`} className="hover:text-brand-700">{SECTION_LABEL[section]}</Link> /</li>
                <li aria-current="page" className="line-clamp-1 text-ink">{p.title}</li>
              </ol>
            </nav>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">
              <time dateTime={p.date}>{formatDate(p.date)}</time>
              {p.categories[0] && p.categories[0] !== "Uncategorized" && <> · {p.categories[0]}</>}
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">{p.title}</h1>
          </Container>
        </header>
        {img && (
          <Container className="max-w-4xl">
            <div className="relative -mt-2 aspect-[16/9] overflow-hidden rounded-2xl bg-paper-2">
              <Image src={img} alt={p.imageAlt ?? ""} fill priority sizes="(min-width: 1024px) 896px, 100vw" className="object-cover" />
            </div>
          </Container>
        )}
        <Container className="max-w-3xl pb-16">
          <PostBody html={p.bodyHtml} />
          <aside aria-labelledby="enquiry" className="mt-14 rounded-2xl bg-paper p-6 sm:p-8">
            <h2 id="enquiry" className="text-2xl font-semibold">Enquiry Form</h2>
            <div className="mt-4 rounded-xl bg-white p-1.5">
              <LeadForm src={site.forms.enquiry} title="Enquiry Form" height={640} />
            </div>
          </aside>
        </Container>
      </article>
      {more.length > 0 && (
        <section className="bg-paper py-16">
          <Container>
            <h2 className="text-3xl font-semibold">More from {SECTION_LABEL[section]}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((m) => <PostCard key={m.slug} p={m} />)}
            </div>
          </Container>
        </section>
      )}
      <ConnectBlock />
    </>
  );
}
