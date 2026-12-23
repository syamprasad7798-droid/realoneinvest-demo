"use client";
import Link from "next/link";
import { useQuery } from "./filter";
import type { Faq } from "@/lib/content";
const groups = [
  ["General", "general", "General"],
  ["Tax Related", "tax-related", "Tax Questions"],
  ["eb5", "eb5", "EB-5"],
];
export function Questions({ all }: { all: Faq[] }) {
  const { params, update } = useQuery();
  const query = params?.get("q") ?? "";
  const shown = all
    .map((q, i) => ({ ...q, id: "question-" + (i + 1) }))
    .filter((q) => (q.question + " " + q.answer).toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className="ri-frame ri-section ri-detail">
      <div>
        <div className="ri-filter">
          <label>
            Search questions
            <input type="search" value={query} onChange={(e) => update({ q: e.target.value })} />
          </label>
        </div>
        <p className="ri-count" role="status">
          {shown.length} questions
        </p>
        {!shown.length && (
          <div className="ri-sheet">
            <h2>No questions found</h2>
            <p>
              Try another keyword or <Link href="/contact">ask our team</Link>.
            </p>
            <button className="ri-btn" onClick={() => update({ q: "" })}>
              Clear search
            </button>
          </div>
        )}
        {groups.map(([group, id, title]) => (
          <section key={group} id={id} hidden={!shown.some((x) => x.group === group)}>
            <h2>{title}</h2>
            {shown
              .filter((x) => x.group === group)
              .map((q) => (
                <details className="ri-question" key={q.id} id={q.id}>
                  <summary>{q.question}</summary>
                  {[q.answer].flat().map((text, i) => (
                    <p key={i}>{text}</p>
                  ))}
                  <a href={"#" + q.id}>Link to question</a>
                </details>
              ))}
            {id === "eb5" && <Link href="/invest/eb5">More about EB-5 →</Link>}
          </section>
        ))}
      </div>
      <nav aria-label="FAQ topics" className="ri-sticky ri-sheet">
        <div className="ri-label">{shown.length ? "Topics" : "Need help?"}</div>
        {!shown.length && <Link href="/contact">Contact the team</Link>}
        {groups
          .filter(([group]) => shown.some((x) => x.group === group))
          .map(([, id, title]) => (
            <a key={id} href={"#" + id}>
              {title} ↓
            </a>
          ))}
      </nav>
    </div>
  );
}
