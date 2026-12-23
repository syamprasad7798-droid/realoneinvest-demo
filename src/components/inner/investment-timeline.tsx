"use client";

import { useId, useState, useRef } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Landmark,
  Files,
  CalendarDays,
  FileCheck2,
  IdCard,
  UserRoundPlus,
  ArrowLeftRight,
  Building2,
  ChartNoAxesCombined,
  ChevronDown,
} from "lucide-react";
import styles from "./investment-timeline.module.css";

const symbols = { eb5: [Landmark, Files, CalendarDays, FileCheck2, IdCard], ira: [UserRoundPlus, ArrowLeftRight, Building2, ChartNoAxesCombined] };
type Step = { label: string; marker: string; title: string; detail: string; link: [string, string] };
export function InvestmentTimeline({ kind, title, caption, steps }: { kind: keyof typeof symbols; title: string; caption: string; steps: Step[] }) {
  const [active, select] = useState(0);
  const id = useId();
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const n = steps.length;
  function move(next: number) {
    const index = (next + n) % n;
    select(index);
    requestAnimationFrame(() => triggers.current[index]?.focus());
  }
  return (
    <section className={"ri-frame " + styles.timeline} id={kind === "eb5" ? "path" : "steps"} aria-labelledby={id}>
      <div className={styles.heading}>
        <div>
          <div className="ri-label">{kind === "eb5" ? "Immigration" : "Account"} timeline</div>
          <h2 id={id}>{title}</h2>
        </div>
        <div className={styles.arrows}>
          <button type="button" aria-label="Previous stage" onClick={() => move(active - 1)}>
            <ArrowLeft size={19} />
          </button>
          <span aria-live="polite">
            0{active + 1} / 0{n}
          </span>
          <button type="button" aria-label="Next stage" onClick={() => move(active + 1)}>
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
      <p className={styles.caption}>{caption}</p>
      <ol className={styles.track} style={{ gridTemplateColumns: "repeat(" + n + ", minmax(0, 1fr))" }}>
        {steps.map(({ label, marker, title, detail, link }, i) => {
          const Icon = symbols[kind][i];
          const current = active === i;
          return (
            <li key={label} className={styles.step} data-reached={i <= active} data-active={current}>
              <button
                className={styles.node}
                ref={(el) => {
                  triggers.current[i] = el;
                }}
                type="button"
                aria-expanded={current}
                aria-controls={id + i}
                onClick={(e) => {
                  select(i);
                  if (matchMedia("(max-width: 760px)").matches) {
                    const button = e.currentTarget;
                    requestAnimationFrame(() => button.scrollIntoView({ block: "nearest" }));
                  }
                }}
                onKeyDown={(e) => {
                  const target: Record<string, number> = { Home: 0, End: n - 1, ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1 };
                  if (Object.hasOwn(target, e.key)) {
                    e.preventDefault();
                    move(target[e.key]);
                  }
                }}
              >
                <span className={styles.symbol}>
                  <Icon size={23} strokeWidth={1.65} aria-hidden />
                </span>
                <span className={styles.name}>
                  <small>0{i + 1}</small> {label}
                </span>
                <span className={styles.marker}>{marker}</span>
                <ChevronDown className={styles.chevron} size={18} aria-hidden />
              </button>
              <div id={id + i} className={styles.panel} hidden={!current}>
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
                <Link className="ri-btn" href={link[1]}>
                  {link[0]}
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
