"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Play, X, Plus } from "lucide-react";
import { site } from "@/lib/site";
import { plaza } from "@/lib/plaza";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

const photos = ["north-corner", "phase-one", "evening"];
export function Hero() {
  const [index, change] = useState(0);
  const [requested, request] = useState(0);
  const [loaded, setLoaded] = useState([0]);
  function select(i: number) {
    request(i);
    if (loaded.includes(i)) change(i);
  }
  useEffect(() => {
    if (!matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)").matches) return;
    const controller = new AbortController();
    document.querySelectorAll<HTMLElement>(".roi .brand-button,.roi-nav .brand-button").forEach((button) => {
      button.addEventListener(
        "pointermove",
        (e) => {
          const rect = button.getBoundingClientRect();
          button.style.setProperty("--pull-x", ((e.clientX - rect.left) / rect.width - 0.5) * 8 + "px");
          button.style.setProperty("--pull-y", ((e.clientY - rect.top) / rect.height - 0.5) * 6 + "px");
        },
        { signal: controller.signal },
      );
    });
    return () => controller.abort();
  }, []);
  return (
    <section className="hero dark">
      <div className="scenery">
        {photos.map(
          (f, i) =>
            (loaded.includes(i) || requested === i) && (
              <Image
                key={f}
                fill
                sizes="100vw"
                src={"/media/home/" + f + ".webp"}
                alt=""
                loading="eager"
                onLoad={() => {
                  if (!loaded.includes(i)) setLoaded((prev) => [...prev, i]);
                  if (requested === i) change(i);
                }}
                fetchPriority={i === 0 ? "high" : "low"}
                className={index === i ? "current" : ""}
              />
            ),
        )}
      </div>
      <div className="frame">
        <div className="lead">
          <p className="label">Commercial Real Estate • Dallas–Fort Worth</p>
          <h1>
            <span>
              <b>Empowering Growth.</b>
            </span>{" "}
            <span>
              <b>
                Building <em>Legacies.</em>
              </b>
            </span>
          </h1>
          <p className="intro">Explore commercial real estate investment opportunities across Dallas–Fort Worth with RealOne Invest.</p>
          <div className="actions">
            <Link className="brand-button" href="/invest/offerings">
              Explore Investments <ArrowUpRight />
            </Link>
            <a href={site.bookCall} className="line-link">
              Book a Call <ArrowRight />
            </a>
          </div>
        </div>
        <div className="hero-end">
          <a href="#record">
            <ArrowDown size={18} />
            Scroll to explore
          </a>
          <Link href={plaza.path}>
            Lexington RealOne Plaza<small>Frisco, Texas · 3D illustration</small>
          </Link>
          <Controls label="project photo" index={requested} set={select} count={photos.length} />
        </div>
      </div>
    </section>
  );
}

function Controls({ label, index, set, count }: { label: string; index: number; set: (i: number) => void; count: number }) {
  return (
    <div className="controls">
      <button aria-label={"Previous " + label} onClick={() => set((index + count - 1) % count)}>
        <ArrowLeft size={18} />
      </button>
      <span aria-live="polite">
        0{index + 1} <span>/ 0{count}</span>
      </span>
      <button aria-label={"Next " + label} onClick={() => set((index + 1) % count)}>
        <ArrowRight size={18} />
      </button>
    </div>
  );
}

export function Count({ value, order }: { value: string; order: number }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const target = el.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now() + order * 85;
      function tick(now: number) {
        const t = Math.min(1, Math.max(0, (now - start) / 1050));
        target.textContent = String(Math.round(Number(value) * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    });
    observer.observe(target);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, order]);
  return (
    <>
      <span aria-hidden ref={el}>
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}

type Row = [string, string, string, string?];
export function Stories({ rows, why = false }: { rows: Row[]; why?: boolean }) {
  const [active, setActive] = useState("0");
  return (
    <div className="stories">
      <Accordion type="single" value={active} onValueChange={setActive}>
        {rows.map(([title, text, file, href], i) => (
          <AccordionItem
            key={title}
            value={String(i)}
            onPointerEnter={(e) => {
              if (!why && e.pointerType === "mouse" && matchMedia("(min-width: 900px) and (hover:hover)").matches) setActive(String(i));
            }}
          >
            <AccordionTrigger
              onFocus={(e) => {
                if (!why && e.target.matches(":focus-visible")) setActive(String(i));
              }}
            >
              <small>0{i + 1}</small>
              {title}
              {why ? <Plus /> : <ArrowUpRight />}
            </AccordionTrigger>
            <AccordionContent>
              <p>{text}</p>
              {href && (
                <Link className="line-link" href={href} aria-label={"Explore " + title}>
                  Explore <ArrowRight />
                </Link>
              )}
              <Image className="inline-photo" width={800} height={500} src={"/media/home/" + file + ".webp"} alt="" />
              <small className="render-label mobile-render">Lexington RealOne Plaza · 3D illustration</small>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <div className="story-photos">
        <small className="render-label">Lexington RealOne Plaza · 3D illustration</small>
        {rows.map(([title, , file], i) => (
          <Image fill sizes="43vw" key={title} className={active === String(i) ? "current" : ""} src={"/media/home/" + file + ".webp"} alt="" />
        ))}
      </div>
    </div>
  );
}

export function Portfolio({ children }: { children: React.ReactNode[] }) {
  const [current, set] = useState(0);
  return (
    <>
      <div className="filters">
        {["For Investment", "For Sale", "For Lease"].map((label, i) => (
          <button key={label} aria-pressed={current === i} onClick={() => set(i)}>
            {label}
          </button>
        ))}
      </div>
      <div className="properties" key={current}>
        {children[current]}
      </div>
      <div className="portfolio-end">
        <Link className="line-link" href={["/invest/offerings", "/properties/for-sale", "/properties/for-lease"][current]}>
          View All {["Offerings", "Properties for Sale", "Properties for Lease"][current]} <ArrowRight />
        </Link>
        <Link href="/properties" className="line-link">
          View All Properties <ArrowUpRight />
        </Link>
      </div>
    </>
  );
}

export function Perspectives({ videos }: { videos: { id: string; name: string; quote: string }[] }) {
  const [index, set] = useState(0);
  const [playing, play] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const { id, name, quote } = videos[index];
  return (
    <div className="voices">
      <button
        className="watch"
        aria-label={"Play testimonial from " + name}
        onClick={() => {
          play(true);
          modal.current?.showModal();
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          loading="lazy"
          src={"https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"}
          alt=""
          onError={(e) => (e.currentTarget.style.visibility = "hidden")}
          key={id}
        />
        <span>
          <Play />
        </span>
      </button>
      <div>
        <div aria-live="polite" key={index}>
          <blockquote>“{quote}”</blockquote>
          <p>{name} · Investor</p>
        </div>
        <div className="meter">
          <span style={{ width: ((index + 1) / videos.length) * 100 + "%" }} />
        </div>
        <Controls label="testimonial" index={index} set={set} count={videos.length} />
      </div>
      <dialog ref={modal} aria-label={name + " video testimonial"} onClose={() => play(false)}>
        <button aria-label="Close video" onClick={() => modal.current?.close()}>
          <X />
        </button>
        {playing && (
          <iframe
            title={name + " testimonial"}
            src={"https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0"}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}
      </dialog>
    </div>
  );
}
