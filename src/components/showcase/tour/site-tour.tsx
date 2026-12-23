"use client";

import Image from "next/image";
import { useRef, useEffect, useState } from "react";
import {
  ArrowUpRight,
  Footprints,
  Orbit,
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Expand,
  Shrink,
  Camera,
  MapPin,
  Play,
  Pause,
  SlidersHorizontal,
  RotateCcw,
  X,
  Plus,
  Minus,
  Box,
  LoaderCircle,
} from "lucide-react";
import type { Move } from "./walking";
import type { Tour, Mood, Quality } from "./engine";
import type { Property, Site } from "./site-types";
import styles from "./tour.module.css";
const builders: Record<string, () => Promise<(path: string, signal: AbortSignal) => Promise<Site>>> = {
  lexington: async () => (await import("./realone-plaza")).buildRealonePlaza,
};

// Every deploy replaces the lazy-loaded 3D files, so a page opened before one can
// no longer fetch them, however often it retries. Reload it once, then resume.
const resumeKey = "tour-resume";
async function reloadForUpdate(onFoot: boolean) {
  try {
    const last = JSON.parse(sessionStorage.getItem(resumeKey) ?? "null") as { at: number } | null;
    if (last && Date.now() - last.at < 60000) return false;
    // Only leave the page if the site can be reached.
    if (!(await fetch(location.href, { method: "HEAD", cache: "no-store" })).ok) return false;
    sessionStorage.setItem(resumeKey, JSON.stringify({ at: Date.now(), onFoot, pending: true }));
    location.reload();
    return true;
  } catch {
    return false;
  }
}
const has3D = () => !!document.createElement("canvas").getContext("webgl2");

const groups = ["Whole site", "Phase 1", "Phase 2", "Phase 3"];

export function SiteTour({ property: p }: { property: Property }) {
  const stage = useRef<HTMLDivElement>(null),
    wrap = useRef<HTMLElement>(null);
  const tour = useRef<Tour | null>(null);
  const loading = useRef<AbortController | null>(null);
  const launch = useRef<HTMLButtonElement>(null);
  const [state, status] = useState<"idle" | "loading" | "ready" | "fallback">("idle");
  const [index, select] = useState(0),
    [intro, fly] = useState(false),
    [auto, guide] = useState(false);
  const [menu, open] = useState<"" | "views" | "settings">("");
  const [compare, photo] = useState(false),
    [labels, pins] = useState(false),
    [full, expand] = useState(false);
  const [free, explore] = useState(false),
    [walking, walk] = useState(false);
  const [quality, preset] = useState<Quality>("High"),
    [light, mood] = useState<Mood>("Afternoon");
  const [route, setRoute] = useState<string | null>(null);
  const [area, setArea] = useState("Phase 1");
  const [group, setGroup] = useState(0);
  const [building, buildScene] = useState(false);
  const [unsupported, setUnsupported] = useState(false);
  const destinations = p.views.filter((v) => v.phase).sort((a, b) => a.phase! - b.phase!);
  const wide = p.views.findIndex((v) => v.wide);
  const [slow, setSlow] = useState(false);
  const northAerial = p.views.findIndex((v) => v.origin !== undefined && !v.walk);
  const northWalk = p.views.findIndex((v) => v.origin !== undefined && v.walk);
  const inNorth = walking ? area === "Phase 2" || area === "Phase 3" : p.views[index].origin !== undefined;
  const entrance = p.views.findIndex((v) => v.walk);
  const view = p.views[index];
  // The menu, and the arrows beside it, run phase by phase: tenants, then views.
  const sections = groups.map((name, id) => {
    const all = p.views.map((v, i) => ({ v, i })).filter(({ v }) => (v.group ?? 0) === id);
    return { name, tenants: all.filter(({ v }) => v.tenant !== undefined), views: all.filter(({ v }) => v.tenant === undefined) };
  });
  const order = [1, 2, 3, 0].flatMap((id) => [...sections[id].views, ...sections[id].tenants].map(({ i }) => i));
  const step = (by: number) => choose(order[(order.indexOf(index) + by + order.length) % order.length]);
  const directions: [Move, typeof ArrowUp, number, number][] = [
    ["forward", ArrowUp, 0, 0.48],
    ["left", ArrowLeft, -0.48, 0],
    ["right", ArrowRight, 0.48, 0],
    ["back", ArrowDown, 0, -0.48],
  ];
  function hold(move: Move) {
    const t = tour.current;
    if (!t) return;
    t.walking.press(move);
  }
  const ready = state === "ready";
  const choose = (i: number, instant = false) => {
    open("");
    photo(false);
    guide(false);
    setRoute(null);
    if (p.views[i].tenant !== undefined) pins(true);
    if (walking && p.views[i].phase && !instant && tour.current) tour.current.walkTo(i);
    else tour.current?.go(i, instant);
    stage.current?.querySelector("canvas")?.focus({ preventScroll: true });
  };
  function close() {
    loading.current?.abort();
    loading.current = null;
    if (document.fullscreenElement === wrap.current) void document.exitFullscreen().catch(() => expand(false));
    tour.current?.dispose();
    tour.current = null;
    expand(false);
    setRoute(null);
    setSlow(false);
    guide(false);
    photo(false);
    open("");
    pins(false);
    status("idle");
    requestAnimationFrame(() => launch.current?.focus({ preventScroll: true }));
  }
  // Start at once from a "?tour=3d" link, or continue into the tour after reloadForUpdate().
  const resume = useRef(start);
  useEffect(() => {
    const timer = setTimeout(() => {
      const url = new URL(window.location.href);
      if (url.searchParams.get("tour") === "3d") {
        // Drop the parameter so a refresh or Back does not start it again.
        url.searchParams.delete("tour");
        window.history.replaceState(window.history.state, "", url);
        void resume.current(false);
        return;
      }
      try {
        const saved = JSON.parse(sessionStorage.getItem(resumeKey) ?? "null") as { at: number; onFoot: boolean; pending: boolean } | null;
        if (!saved?.pending) return;
        sessionStorage.setItem(resumeKey, JSON.stringify({ ...saved, pending: false }));
        if (Date.now() - saved.at < 60000) void resume.current(saved.onFoot);
      } catch {
        /* Private browsing can disable storage. */
      }
    });
    return () => clearTimeout(timer);
  }, []);
  function fullscreen() {
    if (document.fullscreenElement === wrap.current) void document.exitFullscreen().catch(() => expand(false));
    else if (full) expand(false);
    else if (wrap.current?.requestFullscreen) wrap.current.requestFullscreen().catch(() => expand(true));
    else expand(true);
  }
  useEffect(() => {
    const change = () => expand(document.fullscreenElement === wrap.current);
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (compare) photo(false);
      else if (menu) open("");
      else if (intro) tour.current?.go(0, true);
      else if (auto) guide(false);
      else if (!document.fullscreenElement) expand(false);
    };
    document.addEventListener("fullscreenchange", change);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("fullscreenchange", change);
      document.removeEventListener("keydown", escape);
    };
  }, [menu, compare, intro, auto]);
  // Labels can only be measured, and so spaced apart, once they are visible.
  useEffect(() => {
    if (labels && !compare) tour.current?.redraw();
  }, [labels, compare, state]);
  useEffect(() => {
    if (!auto) return;
    const timer = setTimeout(() => {
      // The guided tour covers the site views; tenants are visited from the menu.
      const next = p.views.findIndex((v, i) => i > index && v.tenant === undefined);
      if (next < 0) guide(false);
      else tour.current?.go(next);
    }, 6400);
    return () => clearTimeout(timer);
  }, [index, auto, p]);
  useEffect(
    () => () => {
      loading.current?.abort();
      loading.current = null;
      tour.current?.dispose();
      tour.current = null;
    },
    [],
  );
  async function start(onFoot = false, destination?: number) {
    if (loading.current || tour.current) return;
    const controller = new AbortController();
    const { signal } = controller;
    loading.current = controller;
    buildScene(false);
    status("loading");
    wrap.current?.scrollIntoView({ block: "end", behavior: "instant" });
    const lost = () => {
      if (signal.aborted) return;
      close();
      setUnsupported(!has3D());
      status("fallback");
    };
    const timeout = window.setTimeout(lost, 60000);
    try {
      const code = await Promise.all([import("./engine"), builders[p.id]()]).catch(() => null);
      if (signal.aborted) return;
      if (!code) {
        if (!(await reloadForUpdate(onFoot))) lost();
        return;
      }
      const [engine, build] = code;
      if (signal.aborted || !stage.current) return;
      buildScene(true);
      const t = await engine.mountTour(stage.current, p, build, signal, {
        lost,
        area: setArea,
        route: setRoute,
        view: (i, intro) => {
          select(i);
          fly(intro);
          walk(!!p.views[i].walk);
          explore(false);
        },
        free: (walking) => {
          explore(true);
          fly(false);
          guide(false);
          walk(walking);
          open("");
        },
      });
      if (signal.aborted) {
        t.dispose();
        return;
      }
      tour.current = t;
      pins(!!p.showPins);
      preset(t.quality);
      mood("Afternoon");
      status("ready");
      stage.current?.querySelector("canvas")?.focus({ preventScroll: true });
      if (destination !== undefined) t.go(destination, true);
      else if (onFoot) t.go(entrance, true);
      try {
        const key = "tour:" + p.id;
        if (destination === undefined && !onFoot && !localStorage.getItem(key) && !matchMedia("(prefers-reduced-motion: reduce)").matches) t.go(0, false, true);
        localStorage.setItem(key, "seen");
      } catch {
        /* Private browsing can disable storage. */
      }
    } catch {
      lost();
    } finally {
      window.clearTimeout(timeout);
      if (loading.current === controller) loading.current = null;
    }
  }
  return (
    <section ref={wrap} className={styles.tour} data-full={full} data-active={ready} aria-label={p.name + " interactive tour"}>
      <div className="absolute inset-0" ref={stage} onPointerDown={() => open("")} />
      {!ready && (
        <>
          <Image
            src={p.assets + (p.poster ?? "drone-corner") + ".jpg"}
            alt="Oblique aerial of the plaza from Coit Road"
            fill
            unoptimized
            preload
            className="object-cover object-[54%_center]"
          />
          <div className={styles.cover}>
            <p className="mb-4 text-xs font-medium tracking-[.18em] uppercase">{p.location}</p>
            <h1 className="max-w-[14ch] text-[clamp(3rem,6vw,6.6rem)] leading-[.99] font-normal">{p.name}</h1>
            {p.route && (
              <p className={styles.phases}>
                <Footprints /> Walk all three phases along Coit Road
              </p>
            )}
            {state === "fallback" && (
              <p role="alert" className="mt-4 max-w-md">
                {unsupported
                  ? "3D graphics are turned off or not supported in this browser. Turn on hardware acceleration, try another browser, or explore the plaza in the "
                  : "We couldn’t load the 3D view. Try again or explore the plaza in the "}
                <a href="#photos" className="underline">
                  photo gallery
                </a>
                .
              </p>
            )}
            {state === "idle" && destinations.length > 0 && (
              <div className={styles.launchPhases} role="group" aria-label="Launch a phase">
                {destinations.map((v) => (
                  <button key={v.name} onClick={() => start(false, p.views.indexOf(v))}>
                    Phase {v.phase}
                  </button>
                ))}
              </div>
            )}
            {state === "loading" && (
              <div className={styles.loadStage} role="status">
                <progress aria-label="Tour loading stages" max={3} value={building ? 2 : 1} /> {building ? "Building the scene" : "Loading tour assets"}
              </div>
            )}
            <div className={styles.actions}>
              <button ref={launch} onClick={() => start()} disabled={state === "loading"} className={styles.start}>
                {state === "loading" ? (
                  <>
                    <LoaderCircle className="animate-spin" />
                    Preparing the tour…
                  </>
                ) : (
                  <>
                    <Box />
                    {state === "fallback" ? "Retry 3D" : "Explore in 3D"}
                    <ArrowUpRight />
                  </>
                )}
              </button>
              {state === "loading" && (
                <button className={styles.startWalk} onClick={close}>
                  Cancel
                </button>
              )}
              {state === "idle" && entrance >= 0 && (
                <button className={styles.startWalk} onClick={() => start(true)}>
                  <Footprints />
                  Start walking
                </button>
              )}
            </div>
          </div>
        </>
      )}
      <div hidden={!ready || !labels || compare} className={styles.pins}>
        {p.route && (
          <svg className={styles.path} aria-hidden="true">
            <polyline data-route="" />
          </svg>
        )}
        {p.tenants?.map((t, i) => (
          <span key={i} data-tenant={i} data-tone={t.tone} className={styles.tenant} hidden>
            {t.name}
          </span>
        ))}
        {p.views.map(
          (v, i) =>
            v.pin && (
              <button key={v.name} data-pin={i} onClick={() => choose(i)}>
                {v.name}
              </button>
            ),
        )}
      </div>
      {ready && (
        <>
          <h1 className="sr-only">{p.name}</h1>
          {compare && (
            <div className={styles.compare}>
              <Image src={p.assets + view.photo + ".jpg"} alt={view.detail} fill unoptimized className="object-contain" />
            </div>
          )}
          <div className={styles.shade} />
          <div className={styles.top}>
            <div>
              <p className="font-serif text-lg leading-tight sm:text-2xl">{p.phase ? "Lexington · " + (walking ? area : p.phase) : p.name}</p>
              <p className="mt-1 text-xs">{compare ? "RealOne reference photograph" : "3D illustration · Approximate layout"}</p>
            </div>
            <div className={styles.group}>
              {!compare && (
                <>
                  <button title="Reset view" aria-label="Reset view" onClick={() => choose(0)}>
                    <RotateCcw />
                  </button>
                  {!walking && (
                    <button title="Labels" aria-label="Labels" aria-pressed={labels} onClick={() => pins(!labels)}>
                      <MapPin />
                    </button>
                  )}
                  <button
                    title="Settings"
                    aria-label="Settings"
                    aria-expanded={menu === "settings"}
                    onClick={() => {
                      tour.current?.walking.clear();
                      open(menu === "settings" ? "" : "settings");
                    }}
                  >
                    <SlidersHorizontal />
                  </button>
                </>
              )}
              <button title="Exit tour" aria-label="Exit tour" onClick={close}>
                <X />
              </button>
              <button aria-label={full ? "Exit fullscreen" : "Fullscreen"} title="Fullscreen" onClick={fullscreen}>
                {full ? <Shrink /> : <Expand />}
              </button>
            </div>
          </div>
          {!compare && !intro && entrance >= 0 && (
            <div className={styles.modes} role="group" aria-label="Explore the property">
              {wide >= 0 && (
                <button
                  aria-pressed={!walking && index === wide}
                  onClick={() => {
                    pins(true);
                    choose(wide);
                  }}
                >
                  All phases
                </button>
              )}
              <button aria-pressed={!walking && index !== wide} onClick={() => choose(inNorth && northAerial >= 0 ? northAerial : 0)}>
                <Orbit />
                Aerial
              </button>
              <button
                aria-pressed={walking}
                onClick={() => {
                  if (!walking) choose(inNorth && northWalk >= 0 ? northWalk : entrance);
                }}
              >
                <Footprints />
                Walk
              </button>
            </div>
          )}
          {menu === "settings" && (
            <div className={styles.settings}>
              <label>
                Lighting
                <select
                  value={light}
                  onChange={(e) => {
                    const v = e.target.value as Mood;
                    mood(v);
                    tour.current?.mood(v);
                  }}
                >
                  {["Day", "Afternoon", "Evening"].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
              <label>
                Quality
                <select
                  value={quality}
                  onChange={(e) => {
                    const v = e.target.value as Quality;
                    preset(v);
                    tour.current?.preset(v);
                  }}
                >
                  {["Ultra", "High", "Balanced", "Mobile"].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
              <p>
                In Walk, drag to look around. Tap the chevron or clear ground to move. Hold the arrows or WASD to walk, and use the mouse wheel for small steps.
                Choose a phase under Walk to for a continuous street-level route. Drag or tap to take over. The connecting path is approximate. In Aerial, drag
                to orbit and pinch or scroll to zoom.
              </p>
              <button
                onClick={() => {
                  open("");
                  guide(false);
                  tour.current?.go(0, false, true);
                }}
              >
                <Play /> Replay introduction
              </button>
            </div>
          )}
          {!compare &&
            !intro &&
            (!walking ? (
              <div className={styles.zoom}>
                <button aria-label="Zoom in" onClick={() => tour.current?.input(0, 0, 0.84)}>
                  <Plus />
                </button>
                <button aria-label="Zoom out" onClick={() => tour.current?.input(0, 0, 1.16)}>
                  <Minus />
                </button>
              </div>
            ) : (
              !menu && (
                <div className={styles.pad} role="group" aria-label="Walking controls">
                  {directions.map(([move, Icon, right, ahead]) => (
                    <button
                      key={move}
                      data-step={move}
                      aria-label={"Step " + move}
                      onPointerDown={(e) => {
                        if (e.button !== 0) return;
                        e.preventDefault();
                        e.currentTarget.setPointerCapture(e.pointerId);
                        stage.current?.querySelector("canvas")?.focus({ preventScroll: true });
                        hold(move);
                      }}
                      onPointerUp={() => tour.current?.walking.release(move)}
                      onPointerCancel={() => tour.current?.walking.clear()}
                      onLostPointerCapture={() => tour.current?.walking.release(move)}
                      onContextMenu={(e) => e.preventDefault()}
                      onClick={(e) => {
                        if (e.detail === 0) tour.current?.input(right, ahead, 1, true);
                      }}
                    >
                      <Icon />
                    </button>
                  ))}
                  <Footprints aria-hidden />
                </div>
              )
            ))}
          {walking && !intro && !menu && !compare && !auto && destinations.length > 0 && (
            <div className={styles.routes} role="group" aria-label="Walk between phases">
              {route && route !== "blocked" ? (
                <>
                  <span aria-live="polite">To {route}</span>
                  <div className={styles.stop}>
                    <button
                      aria-label="Slow pace"
                      aria-pressed={slow}
                      onPointerDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setSlow(!slow);
                        tour.current?.pace(!slow);
                        stage.current?.querySelector("canvas")?.focus({ preventScroll: true });
                      }}
                    >
                      Slow
                    </button>
                    <button onPointerDown={(e) => e.preventDefault()} onClick={() => tour.current?.stopWalk()} aria-label="Stop walking">
                      <Pause />
                      Stop
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <span>{route === "blocked" ? "Move to open ground" : "Walk to"}</span>
                  <div>
                    {destinations.map((v) => (
                      <button
                        key={v.name}
                        aria-label={"Walk to " + v.name}
                        title={"Walk to " + v.name}
                        aria-current={area === v.name ? "location" : undefined}
                        onClick={() => choose(p.views.indexOf(v))}
                      >
                        {v.phase}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
          {menu === "views" && (
            <div className={styles.views}>
              <div className={styles.tabs} role="group" aria-label="Viewpoints by phase">
                {[1, 2, 3, 0].map((id) => (
                  <button key={id} aria-pressed={group === id} onClick={() => setGroup(id)}>
                    {groups[id]}
                  </button>
                ))}
              </div>
              <div key={group} className={styles.list}>
                {(["tenants", "views"] as const).map(
                  (part) =>
                    sections[group][part].length > 0 && (
                      <div key={part} role="group" aria-label={groups[group] + " " + part}>
                        <p>{part === "tenants" ? "Tenants" : "Views"}</p>
                        {sections[group][part].map(({ v, i }) => (
                          <button key={i} aria-label={"Go to " + v.name} aria-pressed={!free && i === index} onClick={() => choose(i)}>
                            <i data-tone={v.tenant === undefined ? undefined : p.tenants?.[v.tenant].tone} aria-hidden />
                            {v.name}
                          </button>
                        ))}
                      </div>
                    ),
                )}
              </div>
            </div>
          )}
          <div className={styles.bottom} aria-live="polite">
            {walking && !intro && !compare && !auto && !free && !menu && <p className={styles.hint}>Drag to look · Tap clear ground to move</p>}
            {!intro && !free && !compare && (!walking || auto) && <p className="mb-4 max-w-lg text-center text-sm max-sm:px-5 max-sm:text-xs">{view.detail}</p>}
            <div className={styles.group}>
              {intro ? (
                <button onClick={() => choose(0, true)}>
                  Skip intro <ChevronRight />
                </button>
              ) : compare ? (
                <button onClick={() => photo(false)}>
                  <X />
                  Return to 3D
                </button>
              ) : (
                <>
                  <button aria-label="Previous view" onClick={() => step(-1)}>
                    <ChevronLeft />
                  </button>
                  <button
                    aria-expanded={menu === "views"}
                    onClick={() => {
                      tour.current?.walking.clear();
                      setGroup(view.group ?? 0);
                      open(menu === "views" ? "" : "views");
                    }}
                    className={styles.switcher}
                  >
                    <span>{free ? "Viewpoints" : view.name}</span>
                    <ChevronDown />
                  </button>
                  <button aria-label="Next view" onClick={() => step(1)}>
                    <ChevronRight />
                  </button>
                  {view.photo && !free && (
                    <button
                      title="Compare photograph"
                      aria-label="Compare photograph"
                      onClick={() => {
                        choose(index, true);
                        photo(true);
                      }}
                    >
                      <Camera />
                      <span className="max-sm:hidden">Photo</span>
                    </button>
                  )}
                  <button
                    title="Guided tour"
                    aria-label={auto ? "Pause tour" : "Guided tour"}
                    onClick={() => {
                      open("");
                      if (!auto) tour.current?.go(0);
                      guide(!auto);
                    }}
                  >
                    {auto ? <Pause /> : <Play />}
                    <span className="max-sm:hidden">{auto ? "Pause" : "Guided tour"}</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
