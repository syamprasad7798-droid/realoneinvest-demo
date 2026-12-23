"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { useRef, useState } from "react";
import { isRendering } from "@/lib/media-kind";
import { withBase } from "@/lib/base-path";

type Props = { images: string[]; name: string; event?: boolean };
export function Gallery({ images, name, event = false }: Props) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = Array.from(new Set(images.filter((src) => src.startsWith("/media/"))));
  if (!list.length) return null;
  function move(step: number) {
    setIndex((i) => (i + step + list.length) % list.length);
  }
  const alt = (i: number) =>
    isRendering(list[i])
      ? name + " architectural rendering " + (i + 1)
      : event
        ? `${name} · event photograph ${i + 1}`
        : `${name} · project image ${i + 1} of ${list.length}`;
  return (
    <div className="media-gallery" aria-label={name} role="group">
      <div className="gallery-view">
        <button type="button" className="gallery-open" onClick={() => dialog.current?.showModal()} aria-label={"Expand " + alt(index)}>
          <Image
            key={list[index]}
            src={list[index]}
            alt={alt(index)}
            fill
            loading={index === 0 ? "eager" : "lazy"}
            sizes="(min-width:1500px) 1350px,87vw"
            className="object-contain"
          />
          <span>
            <Expand size={16} />
            Full screen
          </span>
        </button>
        {list.length > 1 && (
          <>
            <button type="button" aria-label="Previous image" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button type="button" aria-label="Next image" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </>
        )}
      </div>
      <div className="gallery-bar">
        <span aria-live="polite">
          {index + 1} / {list.length}
          {isRendering(list[index]) ? " · Rendering" : ""}
        </span>
        <a href={withBase(list[index])} target="_blank" rel="noopener">
          Open original ↗
        </a>
      </div>
      {list.length > 1 && (
        <div className="gallery-rail">
          {list.map((src, i) => (
            <button type="button" key={src} onClick={() => setIndex(i)} aria-pressed={i === index} aria-label={"Show " + alt(i)}>
              <Image src={src} alt="" fill sizes="136px" className="object-contain" />
            </button>
          ))}
        </div>
      )}
      <dialog
        ref={dialog}
        aria-label={name}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <button aria-label="Close gallery" onClick={() => dialog.current?.close()}>
          <X />
        </button>
        <div className="gallery-large">
          <Image src={list[index]} alt={alt(index)} fill sizes="100vw" className="object-contain" />
        </div>
        <div className="gallery-bar">
          {list.length > 1 && (
            <button aria-label="Previous image" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
          )}
          <span aria-live="polite">
            {index + 1} / {list.length}
            {isRendering(list[index]) ? " · Rendering" : ""}
          </span>
          <a href={withBase(list[index])} target="_blank" rel="noopener">
            Open original ↗
          </a>
          {list.length > 1 && (
            <button aria-label="Next image" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          )}
        </div>
      </dialog>
    </div>
  );
}
export function ImageStrip(props: Props) {
  return <Gallery {...props} />;
}
