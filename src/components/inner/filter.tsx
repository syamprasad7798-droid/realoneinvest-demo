"use client";
import { useEffect, useState, type ReactNode } from "react";
export function useQuery() {
  const [params, set] = useState<URLSearchParams | null>(null);
  useEffect(() => {
    const sync = () => set(new URLSearchParams(location.search));
    const id = requestAnimationFrame(sync);
    window.addEventListener("popstate", sync);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("popstate", sync);
    };
  }, []);
  function update(changes: Record<string, string>) {
    const url = new URL(location.href);
    for (const [k, v] of Object.entries(changes))
      if (v) url.searchParams.set(k, v);
      else url.searchParams.delete(k);
    history.replaceState(null, "", url);
    set(url.searchParams);
  }
  return { params, update };
}
type Entry = { key: string; fields: Record<string, string>; card: ReactNode; row?: ReactNode };
export function Browser({
  items,
  filters,
  columns,
  initial = "",
  noun = "results",
}: {
  items: Entry[];
  filters: Record<string, string>;
  columns?: string[];
  initial?: string;
  noun?: string;
}) {
  const { params, update } = useQuery();
  const table = columns && params?.get("view") === "table";
  const options = (key: string) => Array.from(new Set(items.map((i) => i.fields[key]).filter(Boolean)));
  function current(k: string) {
    const val = params?.get(k) ?? (k === "kind" ? initial : "");
    return options(k).includes(val) ? val : "";
  }
  const shown = items.filter((i) => Object.keys(filters).every((k) => !current(k) || current(k) === i.fields[k]));
  return (
    <>
      <div className="ri-filter">
        {Object.entries(filters).map(([key, label]) => (
          <label key={key}>
            {label}
            <select value={current(key)} onChange={(e) => update({ [key]: e.target.value || (key === "kind" ? "all" : "") })}>
              <option value="">All</option>
              {options(key).map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
        ))}
        <button onClick={() => update(Object.fromEntries(Object.keys(filters).map((k) => [k, k === "kind" ? "all" : ""])))}>Clear filters</button>
        {columns && (
          <div className="ri-actions">
            {["Grid", "Table"].map((v) => (
              <button key={v} aria-pressed={v === "Table" ? !!table : !table} onClick={() => update({ view: v.toLowerCase() })}>
                {v}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="ri-count" role="status">
        {shown.length} {noun}
        {columns && (table ? " · Table" : " · Grid")}
      </p>
      {table ? (
        <table className="ri-table">
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>{shown.map((i) => i.row)}</tbody>
        </table>
      ) : (
        <div className="ri-grid">{shown.map((i) => i.card)}</div>
      )}
    </>
  );
}
