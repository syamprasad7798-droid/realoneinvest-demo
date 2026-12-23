"use client";
import { useState } from "react";
import { illustration } from "@/lib/inner";
const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 2 });
export function Illustration() {
  const [value, set] = useState("100000"),
    [quarterly, choose] = useState(true);
  const result = illustration(Number(value), quarterly);
  return (
    <div className="ri-sheet ri-calculator">
      <h3>Interest illustration</h3>
      <label>
        Investment amount ($)
        <input type="number" min="50000" step="any" value={value} onChange={(e) => set(e.target.value)} />
      </label>
      <div className="ri-actions">
        {[50000, 100000, 200000, 400000].map((n) => (
          <button key={n} aria-pressed={Number(value) === n} onClick={() => set(String(n))}>
            {money(n)}
          </button>
        ))}
      </div>
      <div className="ri-actions">
        {[true, false].map((q) => (
          <button key={String(q)} aria-pressed={q === quarterly} onClick={() => choose(q)}>
            {q ? "Quarterly" : "Annual"}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {result ? (
          <>
            <strong>
              Series {result.series} Notes · {result.series + 11}%
            </strong>
            <div className="ri-flow" aria-hidden>
              {[1, 2, 3, 4, 5].map((year) => (
                <div key={year}>
                  <i style={{ height: year * 18 + "%" }} />Y{year}
                </div>
              ))}
            </div>
            <p>Illustrated cumulative interest · {money(result.annual)} per year</p>
            <dl>
              {[
                ["Annual interest", money(result.annual)],
                ["Each payment", money(result.payment)],
                ["Total interest over 5 years", money(result.total)],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </>
        ) : (
          "The minimum investment is $50,000."
        )}
      </div>
      <small>Illustration only, based on the stated note terms</small>
    </div>
  );
}
