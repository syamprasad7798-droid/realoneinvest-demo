import Link from "next/link";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

/** Short risk note attached to every metrics block. NEEDS LEGAL REVIEW (open-questions §F). */
export function MicroDisclaimer({ className }: { className?: string }) {
  return (
    <p className={cn("flex gap-2 text-xs leading-relaxed text-muted-ink", className)}>
      <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
      <span>
        Expected returns are projections, not guarantees. Investing involves risk, including loss of principal.{" "}
        <Link href="/disclosures" className="underline">Disclosures</Link>. <em>(Wording needs legal review.)</em>
      </span>
    </p>
  );
}

export function RiskDisclaimer({ text }: { text?: string }) {
  return (
    <aside aria-label="Risk disclaimer" className="rounded-xl border border-orange/40 bg-orange/5 p-5 text-sm leading-relaxed text-ink">
      <p className="font-semibold">Risk disclaimer · NEEDS LEGAL REVIEW</p>
      <p className="mt-2 text-muted-ink">
        {text?.replace(/^NEEDS LEGAL REVIEW\.\s*/, "") ??
          "TODO(content): risk disclaimer to be supplied by counsel. Projected or expected returns are not guaranteed. Investing in private real estate involves risk, including loss of principal."}
      </p>
    </aside>
  );
}
