import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { nav } from "@/lib/site";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { Container } from "@/components/site/container";

/** Index page for a nav group: one card per page in the group. */
export function Hub({ group, title, lead, children }: { group: string; title: string; lead?: string; children?: React.ReactNode }) {
  const g = nav.find((n) => n.label === group);
  return (
    <>
      <PageHero eyebrow={group} title={title} lead={lead} crumbs={[{ label: group }]} />
      <section className="py-14 sm:py-20">
        <Container>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {g?.items?.map((it) => (
              <li key={it.href}>
                <Link href={it.href} className="group flex h-full flex-col rounded-2xl bg-white p-6 ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-md">
                  <span className="font-serif text-2xl font-semibold group-hover:text-brand-700">{it.label}</span>
                  {it.description && <span className="mt-2 text-muted-ink">{it.description}</span>}
                  <ArrowRight className="mt-auto size-5 pt-0 text-brand-700" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      {children}
      <ConnectBlock />
    </>
  );
}
