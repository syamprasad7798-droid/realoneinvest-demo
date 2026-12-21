import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { nav } from "@/lib/site";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/fx/reveal";
import { Crosshairs } from "@/components/fx/ornaments";

/** Index page for a nav group: an editorial numbered list of the pages in the group. */
export function Hub({ group, title, lead, children }: { group: string; title: string; lead?: string; children?: React.ReactNode }) {
  const g = nav.find((n) => n.label === group);
  return (
    <>
      <PageHero eyebrow={group} title={title} lead={lead ?? g?.blurb} image={g?.image} crumbs={[{ label: group }]} />
      <section className="relative py-20 sm:py-28">
        <Crosshairs />
        <Container className={g?.image ? "grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20" : ""}>
          <ul className="border-t border-line">
            {g?.items?.map((it, i) => (
              <Reveal as="li" key={it.href} i={i}>
                <Link href={it.href} className="group grid grid-cols-[3.5rem_1fr_auto] items-center gap-4 border-b border-line py-7 transition-colors hover:bg-paper/60 sm:px-4">
                  <span className="section-index text-orange-ink">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-serif text-2xl text-ink transition group-hover:translate-x-1 sm:text-3xl">{it.label}</span>
                    {it.description && <span className="mt-1.5 block text-[15px] text-muted-ink">{it.description}</span>}
                  </span>
                  <span className="flex size-11 items-center justify-center rounded-full border border-line transition group-hover:border-brand-990 group-hover:bg-brand-990 group-hover:text-white">
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
          {g?.image && (
            <Reveal className="relative hidden aspect-[4/5] overflow-hidden rounded-[2rem] bg-paper-2 lg:sticky lg:top-28 lg:block lg:self-start">
              <Image src={g.image} alt="" fill sizes="40vw" className="object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-990/60 to-transparent" />
            </Reveal>
          )}
        </Container>
      </section>
      {children}
      <ConnectBlock />
    </>
  );
}
