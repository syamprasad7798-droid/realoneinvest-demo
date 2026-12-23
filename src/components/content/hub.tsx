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
      <PageHero
        image="/media/showcase/realone-plaza/drone-side.jpg"
        eyebrow="Investment solutions"
        title={title}
        lead={lead ?? g?.blurb}
        crumbs={[{ label: group }]}
      />
      <section className="relative py-16 sm:py-20">
        <Crosshairs />
        <Container className={g?.image ? "grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20" : ""}>
          <ul className="grid content-start gap-x-9 gap-y-4 sm:grid-cols-2">
            {g?.items?.map((it, i) => (
              <Reveal as="li" key={it.href} i={i} className="h-full">
                <Link href={it.href} className="group flex h-full flex-col gap-5 border-t border-line py-6 hover:border-brand-700">
                  <span className="flex items-center justify-between">
                    <span className="section-index text-orange-ink">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex size-10 items-center justify-center rounded-full border border-line transition group-hover:border-brand-900 group-hover:bg-brand-900 group-hover:text-white">
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </span>
                  <span>
                    <span className="block font-serif text-3xl text-ink">{it.label}</span>
                    {it.description && <span className="mt-1.5 block text-[15px] text-muted-ink">{it.description}</span>}
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
          {g?.image && (
            <Reveal className="relative hidden aspect-[4/3] overflow-hidden bg-paper-2 lg:sticky lg:top-28 lg:block lg:self-start">
              <Image src={g.image} alt="" fill sizes="40vw" className="object-cover" />
              <span className="absolute bottom-0 left-0 bg-brand-990 px-4 py-2 text-xs text-white">RealOne Square · Architectural rendering</span>
            </Reveal>
          )}
        </Container>
      </section>
      {children}
      <ConnectBlock />
    </>
  );
}
