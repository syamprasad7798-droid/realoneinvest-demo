import { legal } from "@/lib/content";
import { ConnectBlock, PageHero } from "@/components/content/cta";
import { Container } from "@/components/site/container";

/** Legal text is a flat list of paragraphs; short lines without a full stop are its headings. */
export function LegalPage({ match, title }: { match: RegExp; title: string }) {
  const doc = legal().find((d) => match.test(d.sourceUrl));
  const items = doc?.text ?? [];
  const body = items[0] === title || /^(Privacy Policy|Terms of Use)$/.test(items[0] ?? "") ? items.slice(1) : items;
  return (
    <>
      <PageHero title={title} crumbs={[{ label: title }]} />
      <Container className="max-w-3xl py-14">
        <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-semibold">
          {body.map((t, i) =>
            t.length < 90 && !/[.:;]$/.test(t) ? <h2 key={i}>{t}</h2> : <p key={i}>{t}</p>,
          )}
        </div>
      </Container>
      <ConnectBlock />
    </>
  );
}
