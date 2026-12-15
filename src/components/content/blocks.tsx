import Image from "next/image";
import Link from "next/link";
import type { Block } from "@/lib/content";
import { localImage, mapHref } from "@/lib/links";

/** Renders verbatim content blocks captured from the old site. */
export function Blocks({ blocks, className }: { blocks: Block[]; className?: string }) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = (k: number) => {
    if (list.length) {
      out.push(
        <ul key={`ul-${k}`} className="my-4 space-y-2.5">
          {list.map((t, i) => (
            <li key={i} className="flex gap-3">
              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-orange" />
              <LabelledText text={t} />
            </li>
          ))}
        </ul>,
      );
      list = [];
    }
  };
  blocks.forEach((b, i) => {
    if (b.type === "li") {
      list.push(b.text);
      return;
    }
    flush(i);
    if (b.type === "p") out.push(<p key={i} className="my-4 leading-relaxed"><LabelledText text={b.text} /></p>);
    else if (b.type === "h") {
      const H = (b.level <= 2 ? "h2" : "h3") as "h2" | "h3";
      out.push(<H key={i} className="mt-8 mb-3 text-xl font-semibold text-ink">{b.text}</H>);
    } else if (b.type === "link") {
      const href = mapHref(b.href);
      out.push(
        <p key={i} className="my-3">
          <Link href={href} className="font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900">{b.text}</Link>
        </p>,
      );
    } else if (b.type === "img") {
      const src = localImage(b.src);
      // WordPress placeholder icons (e.g. the neighbourhood map pins) carry no content.
      if (src && !/placeholder/i.test(src))
        out.push(
          <div key={i} className="relative my-6 aspect-[16/10] overflow-hidden rounded-xl bg-paper">
            <Image src={src} alt={b.alt || ""} fill sizes="(min-width: 1024px) 720px, 100vw" className="object-contain" />
          </div>,
        );
    }
  });
  flush(blocks.length);
  return <div className={className}>{out}</div>;
}

/** "Label: value" lines get a bold label, exactly as written. */
function LabelledText({ text }: { text: string }) {
  const m = text.match(/^([^:]{2,40}?)\s?:\s([\s\S]+)$/);
  if (!m) return <span>{text}</span>;
  return (
    <span>
      <strong className="font-semibold text-ink">{m[1]}:</strong> {m[2]}
    </span>
  );
}
