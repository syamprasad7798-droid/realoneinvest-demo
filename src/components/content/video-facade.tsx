"use client";
import { useState } from "react";
import { Play } from "lucide-react";

/** YouTube facade: a thumbnail until clicked, then the privacy-enhanced player. */
export function VideoFacade({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink">
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="size-full border-0"
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} className="group size-full" aria-label={`Play video: ${title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="size-full object-cover opacity-90 transition group-hover:opacity-100" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-orange text-ink shadow-lg transition group-hover:scale-105">
              <Play className="size-7 translate-x-0.5" aria-hidden />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

