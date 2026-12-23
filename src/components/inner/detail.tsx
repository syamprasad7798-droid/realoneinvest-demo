import Link from "next/link";
import { headlineValue, propertyImages, type Block, type LabelValue, type Listing, type Offering } from "@/lib/content";
import { projectVideos } from "@/lib/project-videos";
import { site } from "@/lib/site";
import { Blocks } from "../content/blocks";
import { ProjectVideos } from "../content/project-videos";
import { LeadForm } from "../content/lead-form";
import { RiskDisclaimer, MicroDisclaimer } from "../content/disclaimer";
import { PageHero, FactStrip, ProcessSteps, BrochurePanel } from "./parts";
import { SectionNav, Lightbox } from "./controls";

function date(value: string) {
  return value.replace(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/, (_, d, m, y) =>
    new Date(Date.UTC(+y, +m - 1, +d)).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
  );
}
function Definitions({ rows }: { rows: LabelValue[] }) {
  return (
    <dl className="ri-def">
      {rows.map((r, i) => (
        <div key={i}>
          <dt>{r.label}</dt>
          <dd>{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}
function unique(blocks: Block[], facts: LabelValue[]) {
  const norm = (s: string) => s.toLowerCase().replace(/[\s:]+/g, "");
  const seen = new Set(facts.map((f) => norm(f.label + f.value)));
  return blocks.filter((b) => !("text" in b) || !seen.has(norm(b.text)));
}
function Copy({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, i) => {
    const pair = b.type === "li" && b.text.match(/^([^:]{1,55}):\s*(.+)/);
    return pair ? <Definitions key={i} rows={[{ label: pair[1], value: pair[2] }]} /> : <Blocks key={i} blocks={[b]} />;
  });
}
export function Detail({ record: r }: { record: Offering | Listing }) {
  const l = "kind" in r ? r : null,
    o = "investUrl" in r ? r : null;
  const label = l ? (l.kind === "lease" ? "For Lease" : "For Sale") : "Investment offering";
  const location = headlineValue(r.headline, "Location");
  const facts = r.headline.filter((f) => f.label !== "Location");
  const details = l?.details.filter((d) => d.value.trim() && !r.headline.some((f) => f.label === d.label && f.value === d.value)) ?? [];
  const desc = l ? unique(l.description, [...r.headline, ...l.details]) : [];
  const closed = o && ["Close", "Fully Funded"].includes(o.status ?? "");
  const portal = o?.investUrl ?? site.portalLogin;
  const primary = closed ? (
    <Link className="ri-btn" href="/invest/offerings">
      View open offerings
    </Link>
  ) : (
    <a className="ri-btn" href={portal}>
      {o?.status === "Open" ? "Invest Now" : "Investor Portal"}
    </a>
  );
  const videos = projectVideos(r.slug);
  const financial = o?.financialImages.filter((s) => !s.endsWith("phase-1-Financial.png")) ?? [];
  const sections: [string, string, React.ReactNode][] = [];
  if (o) {
    for (const [id, title, blocks] of [
      ["overview", "Overview", o.overview],
      ["business-plan", "Business Plan", o.businessPlan],
      ["entity-structure", "Entity Structure", o.entityStructure],
    ] as const) {
      const rest = unique(blocks, r.headline);
      if (rest.length) sections.push([id, title, <Copy key={id} blocks={rest} />]);
    }
    if (o.financialHighlights.length || financial.length)
      sections.push([
        "financial-highlights",
        "Financial Highlights",
        <div key="financial">
          <FactStrip facts={o.financialHighlights.map((f) => [f.label, f.value])} />
          <MicroDisclaimer />
          <Lightbox images={financial} name={r.name + " financials"} kind="plan" />
        </div>,
      ]);
    if (o.timeline.length) sections.push(["timeline", "Timeline", <ProcessSteps key="timeline" steps={o.timeline.map((t) => [t.label, date(t.date)])} />]);
  }
  if (l) {
    if (details.length) sections.push(["details", "Property Details", <Definitions key="details" rows={details} />]);
    if (desc.length) sections.push(["description", "Description", <Copy key="description" blocks={desc} />]);
    if (l.neighbourhood.length || l.mapQuery)
      sections.push([
        "neighborhood",
        "Neighborhood",
        <div key="map">
          <Blocks
            blocks={l.neighbourhood.map((block) =>
              "text" in block ? { ...block, text: block.text.replace("Stonebrair Centre", "Stonebriar Centre") } : block,
            )}
          />
          {l.mapQuery && (
            <a className="ri-btn" href={"https://www.google.com/maps/search/?api=1&query=" + l.mapQuery}>
              Open in Google Maps ↗
            </a>
          )}
        </div>,
      ]);
  }
  if (r.relatedPosts?.length) sections.push(["documents", "Brochure", <BrochurePanel key="pdf" posts={r.relatedPosts} />]);
  const items = sections.map(([id, title]) => [id, title]);
  if (l) items.push(["enquire", "Inquire"]);
  if (videos.length) items.push(["videos", "Videos"]);
  return (
    <>
      <PageHero
        variant="property"
        title={r.name}
        eyebrow={[label, r.status !== label && r.status].filter(Boolean).join(" · ")}
        lead={location}
        crumbs={[l ? { label, href: "/properties/for-" + l.kind } : { label: "Offerings", href: "/invest/offerings" }, { label: r.name }]}
        side={<Lightbox images={propertyImages(r)} name={r.name} />}
      >
        <div className="ri-actions">
          {l ? (
            <>
              <a className="ri-btn" href={site.bookCall}>
                Request a tour ↗
              </a>
              <a href="#enquire">Contact</a>
            </>
          ) : (
            primary
          )}
        </div>
        <FactStrip facts={facts.map((f) => [f.label, f.value])} />
        {o && (
          <div className="ri-risk">
            <MicroDisclaimer />
          </div>
        )}
        {(r.slug === "coit-380" || r.slug.startsWith("realone-square")) && <Link href="/showcase/realone-square">Explore RealOne Square in 3D ↗</Link>}
        {r.slug.startsWith("lexington") && <Link href="/properties/realone-plaza">Explore Lexington RealOne Plaza in 3D ↗</Link>}
      </PageHero>
      {items.length > 0 && <SectionNav items={items} />}
      <div className="ri-frame ri-section ri-detail">
        <div>
          {sections.map(([id, title, body]) => (
            <section key={id} id={id}>
              <h2>{title}</h2>
              {body}
            </section>
          ))}
          {o && <RiskDisclaimer text={o.disclaimer} />}
          {l && (
            <div className="ri-sheet">
              <h2>Interested in {l.name}?</h2>
              <div className="ri-actions">
                <a href={site.phoneHref}>Call {site.phone}</a>
                <a href={site.whatsappHref}>WhatsApp</a>
                <a href={"mailto:" + site.email + "?subject=" + encodeURIComponent(label + ": " + l.name)}>Email</a>
              </div>
            </div>
          )}
        </div>
        {o ? (
          <aside className="ri-sheet ri-sticky">
            <h2>Key terms</h2>
            <Definitions rows={facts} />
            <div className="ri-actions">
              {primary}
              <a href={site.bookCall}>Book a call</a>
              <Link href={"/contact?topic=" + encodeURIComponent(o.name)}>Request documents</Link>
              {closed && <a href={portal}>View in investor portal</a>}
            </div>
            <MicroDisclaimer className="mt-5" />
          </aside>
        ) : (
          <aside id="enquire">
            <h2>Ask about this property</h2>
            <p>Talk to the RealOne team about availability, pricing and tours.</p>
            <p>
              Include <strong>{r.name}</strong> in your message.
            </p>
            <LeadForm src={site.forms.contact} title={"Inquiry form for " + r.name} />
          </aside>
        )}
      </div>
      {videos.length > 0 && (
        <div id="videos">
          <ProjectVideos videos={videos} />
        </div>
      )}
      {o && <div className="ri-bottom">{primary}</div>}
    </>
  );
}
