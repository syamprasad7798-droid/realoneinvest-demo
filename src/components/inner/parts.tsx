import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { JsonLd, breadcrumbJsonLd, type Crumb } from "@/components/site/jsonld";
import { type MediaKind, mediaKind } from "@/lib/media-kind";
import { withBase } from "@/lib/base-path";
import { mapHref } from "@/lib/links";
import type { RelatedPost } from "@/lib/content";
import { cleanArticle } from "@/lib/inner";
import { PostBody } from "../content/post-body";
import { ConnectBlock } from "../content/cta";
import { Reveal } from "../fx/reveal";
import type { ReactNode as Node } from "react";
type Pair = readonly [Node, Node];
export function MediaFrame({ src, alt, kind = mediaKind(src), eager = false }: { src: string; alt: string; kind?: MediaKind; eager?: boolean }) {
  return (
    <span className={"ri-media " + kind}>
      <Image src={src} alt={alt} fill sizes="(min-width:900px) 44vw, 90vw" loading={eager ? "eager" : "lazy"} />
      {kind === "rendering" && <small>Rendering</small>}
    </span>
  );
}
export function PageHero({
  variant = "compact",
  title,
  lead,
  image,
  eyebrow,
  summary,
  crumbs,
  children,
  side,
  action,
}: {
  variant?: "compact" | "cover" | "split" | "property";
  title: string;
  lead?: Node;
  image?: string;
  eyebrow?: string;
  summary?: string;
  crumbs?: Crumb[];
  children?: Node;
  side?: Node;
  action?: [string, string];
}) {
  const last = title.lastIndexOf(" ");
  const accent = variant === "cover" && last > 0;
  return (
    <>
      <header className={"ri-head " + variant + (image && variant === "split" ? " panorama" : "")}>
        {image && variant === "cover" && <Image fill preload fetchPriority="high" sizes="100vw" alt="" src={image} />}
        <div className="ri-frame">
          <div>
            {crumbs && (
              <>
                <JsonLd data={breadcrumbJsonLd(crumbs)} />
                <nav aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  {crumbs.map((c) => (
                    <span key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : c.label}</span>
                  ))}
                </nav>
              </>
            )}
            {eyebrow && <div className="ri-label">{eyebrow}</div>}
            <h1>
              {accent ? (
                <>
                  {title.slice(0, last)} <em>{title.slice(last + 1)}</em>
                </>
              ) : (
                title
              )}
            </h1>
            {lead && <p>{lead}</p>}
            {children}
            {action && (
              <div className="ri-actions">
                <Link className="ri-btn" href={action[1]}>
                  {action[0]} {action[1].startsWith("#") ? <ArrowDown size={17} /> : <ArrowUpRight size={17} />}
                </Link>
              </div>
            )}
          </div>
          {side ?? (image && variant !== "cover" && <MediaFrame src={image} eager alt="" />)}
        </div>
      </header>
      {summary && (
        <aside className="ri-short">
          <div className="ri-frame">
            <div className="ri-label">In short</div>
            <p className="speakable">{summary}</p>
          </div>
        </aside>
      )}
    </>
  );
}
export function FactStrip({ facts }: { facts: readonly Pair[] }) {
  return (
    <dl className="ri-facts">
      {facts.map(([k, v], i) => (
        <div key={i}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
export function SplitSection({ id, title, children, label }: { id?: string; title: Node; children: Node; label?: string }) {
  return (
    <section id={id} className="ri-frame ri-section ri-split">
      <div>
        {label && <div className="ri-label">{label}</div>}
        <h2>{title}</h2>
      </div>
      <div className="ri-copy">{children}</div>
    </section>
  );
}
export function HairlineList({ items, expandable = false }: { items: readonly Pair[]; expandable?: boolean }) {
  if (expandable)
    return (
      <div>
        {items.map(([title, body], i) => (
          <details key={i} className="ri-question">
            <summary>{title}</summary>
            <p>{body}</p>
          </details>
        ))}
      </div>
    );
  return (
    <dl className="ri-list">
      {items.map(([title, body], i) => (
        <div key={i}>
          <dt>{title}</dt>
          <dd>{body}</dd>
        </div>
      ))}
    </dl>
  );
}
export function ProcessSteps({ steps, expandable = false }: { steps: readonly Pair[]; expandable?: boolean }) {
  if (expandable)
    return (
      <div className="ri-sequence">
        {steps.map(([title, body], i) => (
          <details className="ri-question" key={i} open={i === 0}>
            <summary>
              <span>0{i + 1}</span>
              {title}
            </summary>
            {body}
          </details>
        ))}
      </div>
    );
  return (
    <ol className="ri-process">
      {steps.map(([title, body], i) => (
        <li key={i}>
          <span>{String(i + 1).padStart(2, "0")}</span>
          <h3>{title}</h3>
          {body}
        </li>
      ))}
    </ol>
  );
}
export function DataTable({ columns, rows }: { columns: string[]; rows: Node[][] }) {
  return (
    <table className="ri-table">
      <thead>
        <tr>
          {columns.map((c) => (
            <th scope="col" key={c}>
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([first, ...cells], i) => (
          <tr key={i}>
            <th scope="row">{first}</th>
            {cells.map((v, j) => (
              <td key={j}>
                <span>{columns[j + 1]}</span>
                <div>{v}</div>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export function PersonCard({ name, role, email }: { name: string; role: string; email: string }) {
  return (
    <div className="ri-person">
      <h3>{name}</h3>
      <p>{role}</p>
      <a href={"mailto:" + email}>{email}</a>
    </div>
  );
}
export function BrochurePanel({ posts }: { posts: RelatedPost[] }) {
  return posts.map((p) => {
    const pdf = p.bodyHtml.match(/(?:src|href)="([^"]+\.pdf)"/i)?.[1];
    if (!pdf) throw Error("Missing brochure for " + p.title);
    return (
      <div className="ri-sheet" key={pdf}>
        <a className="ri-btn" href={withBase(mapHref(pdf))}>
          Download brochure (PDF) <ArrowUpRight />
        </a>
        <PostBody html={cleanArticle(p.bodyHtml, p.title, null)} />
      </div>
    );
  });
}
export function RiskNote({ children }: { children: Node }) {
  return <aside className="ri-risk">{children}</aside>;
}
export function ConnectBand({ title, href, label, text }: { title: string; href?: string; label?: string; text?: string }) {
  return (
    <div className="ri-contact">
      <ConnectBlock title={title} text={text} primary={href && label ? { href, label } : undefined} />
    </div>
  );
}
export function Heading({ label, title }: { label?: string; title: string }) {
  return (
    <Reveal>
      {label && <div className="ri-label">{label}</div>}
      <h2>{title}</h2>
    </Reveal>
  );
}
