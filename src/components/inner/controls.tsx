"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { withBase } from "@/lib/base-path";
import { mediaKind, type MediaKind } from "@/lib/media-kind";
import { ArrowLeft, ArrowRight, X, Expand, ZoomIn, ZoomOut } from "lucide-react";
export function SectionNav({ items }: { items: string[][] }) {
  const [active, set] = useState(items[0]?.[0]);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    function update() {
      let id = items[0]?.[0];
      for (const [key] of items) {
        const el = document.getElementById(key);
        if (el && el.getBoundingClientRect().top < 180) id = key;
      }
      set(id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [items]);
  useEffect(() => {
    const el = ref.current,
      a = el?.querySelector<HTMLAnchorElement>("[aria-current]");
    if (a && el) el.scrollLeft = a.offsetLeft - el.clientWidth / 2 + a.clientWidth / 2;
  }, [active]);
  return (
    <nav ref={ref} className="ri-nav" aria-label="On this page">
      <strong>On this page</strong>
      {items.map(([key, label]) => (
        <a key={key} href={"#" + key} aria-current={key === active ? "location" : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}
export function Lightbox({
  images,
  name,
  captions,
  kind,
  wall = false,
}: {
  images: string[];
  captions?: string[];
  name: string;
  kind?: MediaKind;
  wall?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    [index, set] = useState(0);
  const [zoom, zoomTo] = useState(false);
  if (!images.length) return null;
  const move = (step: number) => {
    zoomTo(false);
    set((i) => (i + step + images.length) % images.length);
  };
  return (
    <div className={wall ? "ri-wall" : "ri-gallery"}>
      {images.map((src, i) => {
        const type = kind ?? mediaKind(src);
        return (
          <a
            href={withBase(src)}
            className={"ri-media " + type}
            key={src}
            onClick={(e) => {
              if (e.ctrlKey || e.metaKey || e.shiftKey || !dialog.current?.showModal) return;
              e.preventDefault();
              zoomTo(false);
              set(i);
              dialog.current.showModal();
            }}
          >
            <Image
              fill
              src={src}
              alt={name + " · " + (i + 1)}
              sizes={wall ? "(min-width:900px) 29vw, 88vw" : i ? "110px" : "(min-width:900px) 45vw, 90vw"}
              loading={!i && !wall ? "eager" : "lazy"}
            />
            {type === "rendering" && <small>Rendering</small>}
            {captions && <small>{captions[i]}</small>}
            <Expand size={17} />
          </a>
        );
      })}
      <dialog
        ref={dialog}
        aria-label={name}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <div
          className="ri-viewport"
          key={String(zoom) + index}
          tabIndex={zoom ? 0 : undefined}
          aria-label={zoom ? "Zoomed image, scroll to pan" : undefined}
          role={zoom ? "region" : undefined}
        >
          <div className="ri-view" data-zoom={zoom}>
            <Image fill src={images[index]} alt={captions?.[index] ?? name} sizes={zoom ? "200vw" : "100vw"} />
          </div>
        </div>
        <div className="ri-actions">
          {images.length > 1 && (
            <button aria-label="Previous" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
          )}
          <span aria-live="polite">
            {index + 1} / {images.length} {(kind ?? mediaKind(images[index])) === "rendering" ? "Rendering" : ""}
          </span>
          {images.length > 1 && (
            <button aria-label="Next" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          )}
          <button aria-label={zoom ? "Zoom out" : "Zoom in"} onClick={() => zoomTo(!zoom)}>
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </button>
          <a href={withBase(images[index])}>Original</a>
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
      </dialog>
    </div>
  );
}
