"use client";

import { site } from "@/lib/site";
import { useEffect, useRef, useState } from "react";

/**
 * LeadConnector form (kept from the old site), loaded only when it scrolls near the viewport.
 * Keep the direct form link accessible even if an embed is blocked.
 */
export function LeadForm({ src, title, height = 720 }: { src: string; title: string; height?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <>
      <div ref={ref} style={{ minHeight: height }} className="overflow-hidden rounded-2xl bg-white">
        {show ? (
          <iframe src={src} title={title} loading="lazy" className="h-full w-full border-0" style={{ height }} />
        ) : (
          <div className="flex h-full items-center justify-center p-10 text-sm text-muted-ink" style={{ height }}>
            Loading form…
          </div>
        )}
      </div>
      <p className="form-help">
        Trouble loading the form?{" "}
        <a href={src} target="_blank" rel="noopener">
          Open it separately
        </a>{" "}
        or <a href={"mailto:" + site.email}>email our team</a>.
      </p>
    </>
  );
}
