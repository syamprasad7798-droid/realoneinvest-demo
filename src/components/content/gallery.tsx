import Image from "next/image";
import { Expand } from "lucide-react";
import { withBase } from "@/lib/base-path";
import { localImage } from "@/lib/links";
import { CursorLabel } from "@/components/fx/pointer-fx";

function unique(images: string[]) {
  return Array.from(new Set(images.map(localImage).filter(Boolean))) as string[];
}

/** Property gallery: one lead image plus up to two side tiles; every tile opens the full-size image. */
export function Gallery({ images, name, tone = "light" }: { images: string[]; name: string; tone?: "light" | "dark" }) {
  const list = unique(images);
  if (!list.length) return null;
  const [first, ...rest] = list;
  const side = rest.slice(0, 2);
  const more = rest.length - side.length;
  const tile = tone === "dark" ? "bg-white/[0.04] ring-1 ring-white/10" : "bg-paper-2 ring-1 ring-line";
  return (
    <div className={`grid gap-3 ${side.length ? "sm:grid-cols-4 sm:grid-rows-2" : ""}`}>
      <CursorLabel label="Open" className={`${side.length ? "sm:col-span-3 sm:row-span-2" : ""}`}>
        <a href={withBase(first)} className={`group relative block aspect-[16/10] overflow-hidden rounded-3xl sm:aspect-auto sm:h-full sm:min-h-[440px] ${tile}`}>
          <Image src={first} alt={name} fill priority sizes="(min-width: 1024px) 900px, 100vw" className="object-contain p-2 transition duration-700 group-hover:scale-[1.02]" />
          <span className="sr-only">Open full-size image</span>
        </a>
      </CursorLabel>
      {side.map((src, i) => (
        <a key={src} href={withBase(src)} className={`group relative hidden overflow-hidden rounded-3xl sm:block ${tile}`}>
          <Image src={src} alt={`${name}, image ${i + 2}`} fill sizes="300px" className="object-contain p-2 transition duration-700 group-hover:scale-[1.04]" />
          {i === side.length - 1 && more > 0 && (
            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-brand-990/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
              <Expand className="size-3.5" aria-hidden /> +{more}
            </span>
          )}
        </a>
      ))}
    </div>
  );
}

export function ImageStrip({ images, name }: { images: string[]; name: string }) {
  const list = unique(images);
  if (!list.length) return null;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {list.map((src, i) => (
        <a key={src} href={withBase(src)} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-paper-2 ring-1 ring-line">
          <Image src={src} alt={`${name}, image ${i + 1}`} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-contain p-2 transition duration-700 group-hover:scale-[1.03]" />
        </a>
      ))}
    </div>
  );
}
