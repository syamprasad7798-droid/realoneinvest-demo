"use client";

import { useEffect } from "react";
import { site } from "@/lib/site";

/**
 * Third-party scripts (GA4, LeadConnector chat) load only after the visitor interacts
 * or the browser is idle, so they never slow the first paint.
 * The old site loaded two chat widgets; we keep the WordPress-plugin one (open-questions §H).
 */
const CHAT_WIDGET_ID = "6a6a11d826a343b92b53f7c2";

function inject(src: string, attrs: Record<string, string> = {}) {
  const s = document.createElement("script");
  s.src = src;
  s.async = true;
  Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v));
  document.body.appendChild(s);
}

export function DeferredWidgets() {
  useEffect(() => {
    let done = false;
    const load = () => {
      if (done) return;
      done = true;
      events.forEach((e) => window.removeEventListener(e, load));
      const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
      w.dataLayer = w.dataLayer || [];
      w.gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        w.dataLayer.push(arguments);
      };
      w.gtag("js", new Date());
      w.gtag("config", site.ga4);
      inject(`https://www.googletagmanager.com/gtag/js?id=${site.ga4}`);
      inject("https://widgets.leadconnectorhq.com/loader.js", {
        "data-resources-url": "https://widgets.leadconnectorhq.com/chat-widget/loader.js",
        "data-widget-id": CHAT_WIDGET_ID,
      });
    };
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    events.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }));
    const idle = window.setTimeout(load, 6000);
    return () => {
      window.clearTimeout(idle);
      events.forEach((e) => window.removeEventListener(e, load));
    };
  }, []);
  return null;
}
