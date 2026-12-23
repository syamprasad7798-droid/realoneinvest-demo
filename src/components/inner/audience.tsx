"use client";
import { useQuery } from "./filter";
import type { ReactNode } from "react";
export function Audience({ buyers, sellers }: { buyers: ReactNode; sellers: ReactNode }) {
  const { params, update } = useQuery();
  const current = params?.get("audience") === "sellers" ? "sellers" : "buyers";
  return (
    <>
      <div className="ri-actions">
        {["buyers", "sellers"].map((a) => (
          <button key={a} aria-pressed={current === a} onClick={() => update({ audience: a })}>
            {a === "buyers" ? "For Buyers" : "For Sellers"}
          </button>
        ))}
      </div>
      <p className="ri-count" role="status">
        5 points for {current}
      </p>
      <div hidden={!!params && current === "sellers"}>{buyers}</div>
      <div hidden={!!params && current === "buyers"}>{sellers}</div>
    </>
  );
}
export function Topic() {
  const { params } = useQuery();
  const text = params?.get("topic")?.trim();
  const services: Record<string, string> = { buyer: "Buying a property", seller: "Selling a property", "investment-advice": "Investment advice" };
  return text ? <p className="ri-topic">{Object.hasOwn(services, text) ? services[text] : text}</p> : null;
}
