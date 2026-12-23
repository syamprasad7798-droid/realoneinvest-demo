import { legal } from "@/lib/content";
import { ConnectBand, PageHero } from "@/components/inner/parts";

/** Legal text is a flat list of paragraphs; short lines without a full stop are its headings. */
export function LegalPage({ match, title }: { match: RegExp; title: string }) {
  const doc = legal().find((d) => match.test(d.sourceUrl));
  const items = doc?.text ?? [];
  const body = items[0] === title || /^(Privacy Policy|Terms of Use)$/.test(items[0] ?? "") ? items.slice(1) : items;
  const heading = (t: string) =>
    /^(?:[1-8]\. |Information Collection and Use$|Access and Control of Your Information$|Copyright Policy$|Infringement Claims$|Disclaimer$|USER’S OBLIGATIONS$)/i.test(
      t,
    ) && t.length < 90;
  return (
    <div className="ri">
      <PageHero title={title} crumbs={[{ label: title }]} />
      <section className="ri-reading ri-section">
        <nav className="ri-index" aria-label="On this page">
          <strong>On this page</strong>
          {body.map(
            (t, i) =>
              heading(t) && (
                <a key={i} href={"#section-" + i}>
                  {t}
                </a>
              ),
          )}
        </nav>
        {body.map((t, i) =>
          heading(t) ? (
            <h2 key={i} id={"section-" + i}>
              {t}
            </h2>
          ) : (
            <p key={i}>{t}</p>
          ),
        )}
      </section>
      <ConnectBand title="Talk with Our Team" />
    </div>
  );
}
