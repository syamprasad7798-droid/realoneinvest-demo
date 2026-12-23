"use client";
import { useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Share2 } from "lucide-react";

export function Stories({ children, labels, name }: { children: ReactNode[]; labels?: string[]; name: string }) {
  const [active, select] = useState(0);
  const count = children.length;
  if (!count) return null;
  return (
    <div className="ri-stories" role="region" aria-label={name} aria-roledescription="carousel">
      <div className="ri-actions">
        {labels?.map((label, i) => (
          <button key={label} aria-pressed={active === i} onClick={() => select(i)}>
            {label}
          </button>
        ))}
        {!labels && (
          <>
            <button aria-label="Previous story" onClick={() => select((active + count - 1) % count)}>
              <ArrowLeft size={18} />
            </button>
            <span>
              {active + 1} / {count}
            </span>
            <button aria-label="Next story" onClick={() => select((active + 1) % count)}>
              <ArrowRight size={18} />
            </button>
          </>
        )}
      </div>
      <div aria-live="polite">
        {children.map((item, i) => (
          <div key={i} hidden={i !== active}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Share() {
  const [notice, set] = useState("");
  async function share() {
    try {
      if (navigator.share) await navigator.share({ url: location.href, title: document.title });
      else {
        await navigator.clipboard.writeText(location.href);
        set("Link copied");
      }
    } catch (e) {
      if (!(e instanceof Error && e.name === "AbortError")) set(location.href);
    }
  }
  return (
    <div className="ri-actions">
      <button onClick={share}>
        <Share2 size={16} />
        Share article
      </button>
      <span role="status">{notice}</span>
    </div>
  );
}
