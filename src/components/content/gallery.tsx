import Image from "next/image";
import { withBase } from "@/lib/base-path";
import { localImage } from "@/lib/links";

export function Gallery({ images, name }: { images: string[]; name: string }) {
  const list = Array.from(new Set(images.map(localImage).filter(Boolean))) as string[];
  if (!list.length) return null;
  const [first, ...rest] = list;
  return (
    <div className="grid gap-3 sm:grid-cols-4 sm:grid-rows-2">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-paper-2 sm:col-span-3 sm:row-span-2 sm:aspect-auto sm:min-h-[420px]">
        <Image src={first} alt={`${name}`} fill priority sizes="(min-width: 1024px) 900px, 100vw" className="object-contain" />
      </div>
      {rest.slice(0, 2).map((src, i) => (
        <div key={src} className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl bg-paper-2 sm:block sm:aspect-auto">
          <Image src={src} alt={`${name}, image ${i + 2}`} fill sizes="300px" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

export function ImageStrip({ images, name }: { images: string[]; name: string }) {
  const list = Array.from(new Set(images.map(localImage).filter(Boolean))) as string[];
  if (!list.length) return null;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {list.map((src, i) => (
        <a key={src} href={withBase(src)} className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-paper-2">
          <Image src={src} alt={`${name}, image ${i + 1}`} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-contain" />
        </a>
      ))}
    </div>
  );
}
