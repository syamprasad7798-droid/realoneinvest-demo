"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Expand, Footprints, Loader2, Map as MapIcon, Moon, Move3d, Shrink, Sun, Sunset } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Mode, Mood, Tour } from "./engine";

const moods: { id: Mood; label: string; Icon: typeof Sun }[] = [
  { id: "day", label: "Day", Icon: Sun },
  { id: "sunset", label: "Sunset", Icon: Sunset },
  { id: "night", label: "Night", Icon: Moon },
];

/** Click-to-load 3D tour. `site` picks the builder; three.js downloads only when the visitor starts the tour. */
export function SiteTour({ site, poster, note }: { site: "realone-plaza"; poster: string; note: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLCanvasElement>(null);
  const tour = useRef<Tour | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [mood, setMood] = useState<Mood>("day");
  const [mode, setMode] = useState<Mode>("overview");
  const [full, setFull] = useState(false);
  const [showMap, setShowMap] = useState(true);

  async function start() {
    setState("loading");
    try {
      const [{ mountTour }, builder] = await Promise.all([import("./engine"), import("./realone-plaza")]);
      if (!stage.current) return;
      void site;
      tour.current = mountTour(stage.current, builder.buildRealonePlaza, { onMode: setMode });
      setState("ready");
    } catch (e) {
      console.error(e);
      setState("error");
    }
  }

  useEffect(() => () => tour.current?.dispose(), []);
  useEffect(() => {
    const onFs = () => setFull(document.fullscreenElement === wrap.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  // Mini-map refresh (~12 fps).
  useEffect(() => {
    if (state !== "ready" || !showMap) return;
    const id = window.setInterval(() => {
      const c = mapRef.current;
      const t = tour.current;
      if (!c || !t) return;
      const dpr = Math.min(window.devicePixelRatio, 2);
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (c.width !== w * dpr) {
        c.width = w * dpr;
        c.height = h * dpr;
      }
      const ctx = c.getContext("2d")!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      t.drawMap(ctx, w, h);
    }, 80);
    return () => window.clearInterval(id);
  }, [state, showMap]);

  // Touch joystick for walk mode.
  const stickBase = useRef<HTMLDivElement>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const moveStick = (e: React.PointerEvent) => {
    const b = stickBase.current!.getBoundingClientRect();
    let x = (e.clientX - (b.left + b.width / 2)) / (b.width / 2);
    let y = (e.clientY - (b.top + b.height / 2)) / (b.height / 2);
    const l = Math.hypot(x, y);
    if (l > 1) {
      x /= l;
      y /= l;
    }
    setKnob({ x, y });
    tour.current?.setStick(x, y);
  };
  const endStick = () => {
    setKnob({ x: 0, y: 0 });
    tour.current?.setStick(0, 0);
  };

  const pill = "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors";
  const glass = "rounded-full bg-brand-950/70 backdrop-blur-md";

  return (
    <div
      ref={wrap}
      className={cn("relative overflow-hidden bg-brand-950 shadow-2xl shadow-brand-950/30", full ? "h-full" : "h-[78svh] min-h-[460px] rounded-3xl")}
    >
      <div ref={stage} className="absolute inset-0" />

      {state !== "ready" && (
        <div className="absolute inset-0">
          <Image src={poster} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/50 to-brand-950/10" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center text-white">
            {state === "error" ? (
              <p className="max-w-sm">This device couldn&rsquo;t start the 3D tour. Try a recent version of Chrome, Safari or Edge.</p>
            ) : (
              <>
                <button
                  type="button"
                  onClick={start}
                  disabled={state === "loading"}
                  className="inline-flex items-center gap-2 rounded-full bg-orange px-7 py-4 text-lg font-semibold text-ink shadow-xl transition hover:bg-orange-soft disabled:opacity-80"
                >
                  {state === "loading" ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Move3d className="size-5" aria-hidden />}
                  {state === "loading" ? "Building the plaza…" : "Start the 3D tour"}
                </button>
                <p className="max-w-sm text-sm text-white/85">Fly over the plaza, then click anywhere to drop in and walk it at eye level.</p>
              </>
            )}
          </div>
        </div>
      )}

      {state === "ready" && (
        <>
          {/* Top bar */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-wrap items-start justify-between gap-2 p-3 sm:p-4">
            <div className={cn("pointer-events-auto flex p-1", glass)} role="group" aria-label="View">
              <button
                type="button"
                aria-pressed={mode === "overview"}
                onClick={() => tour.current?.enterOverview()}
                className={cn(pill, mode === "overview" ? "bg-white text-ink" : "text-white/85 hover:text-white")}
              >
                <Move3d className="size-3.5" aria-hidden /> Overview
              </button>
              <button
                type="button"
                aria-pressed={mode === "walk"}
                onClick={() => tour.current?.enterWalk()}
                className={cn(pill, mode === "walk" ? "bg-white text-ink" : "text-white/85 hover:text-white")}
              >
                <Footprints className="size-3.5" aria-hidden /> Walk
              </button>
            </div>
            <div className="pointer-events-auto flex gap-2">
              <button
                type="button"
                onClick={() => setShowMap((v) => !v)}
                aria-pressed={showMap}
                aria-label="Mini-map"
                className={cn("flex size-9 items-center justify-center text-white hover:bg-brand-950", glass)}
              >
                <MapIcon className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => (full ? document.exitFullscreen() : wrap.current?.requestFullscreen?.())}
                aria-label={full ? "Exit full screen" : "Full screen"}
                className={cn("flex size-9 items-center justify-center text-white hover:bg-brand-950", glass)}
              >
                {full ? <Shrink className="size-4" /> : <Expand className="size-4" />}
              </button>
            </div>
          </div>

          {/* Mini-map */}
          {showMap && (
            <canvas
              ref={mapRef}
              aria-label="Mini-map: click to go there"
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                tour.current?.mapClick(e.clientX - r.left, e.clientY - r.top, r.width, r.height);
              }}
              className="absolute top-16 right-3 h-24 w-32 cursor-pointer rounded-xl ring-1 ring-white/20 sm:right-4 sm:h-40 sm:w-56"
            />
          )}

          {/* Hint */}
          <p
            className={cn(
              "pointer-events-none absolute top-16 left-3 max-w-[9.5rem] px-3 py-1.5 text-[11px] text-white/90 sm:left-4 sm:max-w-[14rem]",
              "rounded-xl bg-brand-950/60 backdrop-blur-md",
            )}
          >
            {mode === "overview" ? (
              <>
                <span className="sm:hidden">Drag to orbit · tap the ground to drop in</span>
                <span className="hidden sm:inline">Drag to orbit · click the ground to drop in</span>
              </>
            ) : (
              <>
                <span className="sm:hidden">Drag to look · joystick or tap to walk</span>
                <span className="hidden sm:inline">Drag to look · WASD / arrows or click to walk</span>
              </>
            )}
          </p>

          {/* Joystick (touch / walk) */}
          {mode === "walk" && (
            <div
              ref={stickBase}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                moveStick(e);
              }}
              onPointerMove={(e) => e.buttons && moveStick(e)}
              onPointerUp={endStick}
              onPointerCancel={endStick}
              aria-hidden
              className="absolute bottom-16 left-4 size-28 touch-none rounded-full border border-white/30 bg-brand-950/40 backdrop-blur-sm sm:bottom-20"
            >
              <span
                className="absolute top-1/2 left-1/2 size-12 rounded-full bg-white/85 shadow-lg"
                style={{ transform: `translate(calc(-50% + ${knob.x * 34}px), calc(-50% + ${knob.y * 34}px))` }}
              />
            </div>
          )}

          {/* Bottom bar */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-3 sm:p-4">
            <p className="rounded-full bg-brand-950/70 px-3 py-1.5 text-[11px] text-white/85 backdrop-blur-md">{note}</p>
            <div className={cn("pointer-events-auto flex p-1", glass)} role="group" aria-label="Lighting">
              {moods.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={mood === id}
                  onClick={() => {
                    setMood(id);
                    tour.current?.setMood(id);
                  }}
                  className={cn(pill, mood === id ? "bg-white text-ink" : "text-white/85 hover:text-white")}
                >
                  <Icon className="size-3.5" aria-hidden /> {label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
