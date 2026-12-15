"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Box, Expand, Loader2, Moon, Move3d, Shrink, Sun, Sunset } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Mood, View } from "./site-3d-scene";

type Scene = { setMood: (m: Mood) => void; setView: (v: View) => void; dispose: () => void };

const moods: { id: Mood; label: string; Icon: typeof Sun }[] = [
  { id: "day", label: "Midday", Icon: Sun },
  { id: "golden", label: "Golden hour", Icon: Sunset },
  { id: "night", label: "Night", Icon: Moon },
];
const views: { id: View; label: string }[] = [
  { id: "aerial", label: "Aerial" },
  { id: "street", label: "Street level" },
  { id: "lakeside", label: "Lakeside" },
];

/** Click-to-load 3D model: three.js is only downloaded when the visitor asks for it. */
export function Site3D({ poster }: { poster: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<Scene | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [mood, setMood] = useState<Mood>("day");
  const [view, setView] = useState<View>("aerial");
  const [full, setFull] = useState(false);

  async function start() {
    setState("loading");
    try {
      const { mountScene } = await import("./site-3d-scene");
      if (!stage.current) return;
      scene.current = mountScene(stage.current);
      setState("ready");
    } catch {
      setState("error");
    }
  }

  useEffect(() => () => scene.current?.dispose(), []);
  useEffect(() => {
    const onFs = () => setFull(document.fullscreenElement === wrap.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const pill = "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors";

  return (
    <div
      ref={wrap}
      className={cn(
        "relative overflow-hidden rounded-3xl bg-brand-950 shadow-2xl shadow-brand-950/30",
        full ? "h-full rounded-none" : "h-[72svh] min-h-[420px]",
      )}
    >
      <div ref={stage} className="absolute inset-0" />

      {state !== "ready" && (
        <div className="absolute inset-0">
          <Image src={poster} alt="" fill sizes="100vw" className="object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/40 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center text-white">
            {state === "error" ? (
              <p className="max-w-sm">This device couldn&rsquo;t start the 3D view. Try a recent version of Chrome, Safari or Edge.</p>
            ) : (
              <>
                <button
                  type="button"
                  onClick={start}
                  disabled={state === "loading"}
                  className="inline-flex items-center gap-2 rounded-full bg-orange px-7 py-4 text-lg font-semibold text-ink shadow-xl transition hover:bg-orange-soft disabled:opacity-80"
                >
                  {state === "loading" ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Move3d className="size-5" aria-hidden />}
                  {state === "loading" ? "Building the model…" : "Enter the 3D view"}
                </button>
                <p className="text-sm text-white/80">Orbit, zoom and walk the site. Works on phones too.</p>
              </>
            )}
          </div>
        </div>
      )}

      {state === "ready" && (
        <>
          <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-wrap items-start justify-between gap-2 p-3 sm:p-4">
            <div role="group" aria-label="Camera" className="pointer-events-auto flex rounded-full bg-brand-950/70 p-1 backdrop-blur-md">
              {views.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={view === v.id}
                  onClick={() => {
                    setView(v.id);
                    scene.current?.setView(v.id);
                  }}
                  className={cn(pill, view === v.id ? "bg-white text-ink" : "text-white/85 hover:text-white")}
                >
                  {v.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => (full ? document.exitFullscreen() : wrap.current?.requestFullscreen?.())}
              aria-label={full ? "Exit full screen" : "Full screen"}
              className="pointer-events-auto flex size-9 items-center justify-center rounded-full bg-brand-950/70 text-white backdrop-blur-md hover:bg-brand-950"
            >
              {full ? <Shrink className="size-4" /> : <Expand className="size-4" />}
            </button>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-3 sm:p-4">
            <p className="flex items-center gap-1.5 rounded-full bg-brand-950/70 px-3 py-1.5 text-[11px] text-white/85 backdrop-blur-md">
              <Box className="size-3.5" aria-hidden />
              Approximate model from the renderings · not to scale
            </p>
            <div role="group" aria-label="Lighting" className="pointer-events-auto flex rounded-full bg-brand-950/70 p-1 backdrop-blur-md">
              {moods.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={mood === id}
                  onClick={() => {
                    setMood(id);
                    scene.current?.setMood(id);
                  }}
                  className={cn(pill, mood === id ? "bg-white text-ink" : "text-white/85 hover:text-white")}
                >
                  <Icon className="size-3.5" aria-hidden />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
