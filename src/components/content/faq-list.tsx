import type { Faq } from "@/lib/content";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

/** FAQ accordion. Answers are kept verbatim; multi-paragraph answers keep their breaks. */
export function FaqList({ items, className }: { items: Faq[]; className?: string }) {
  return (
    <Accordion type="single" collapsible className={cn("border-t border-line", className)}>
      {items.map((f, i) => (
        <AccordionItem key={f.question} value={f.question} className="border-line">
          <AccordionTrigger className="group/q gap-6 py-6 text-left hover:no-underline">
            <span className="flex items-baseline gap-5">
              <span className="section-index w-6 shrink-0 text-orange-ink">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-serif text-xl leading-snug text-ink transition-colors group-hover/q:text-brand-700 sm:text-[1.35rem]">
                {f.question.replace(/^\d+\.\s*/, "")}
              </span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="space-y-3 pb-6 pl-11 text-[15.5px] leading-relaxed text-muted-ink">
            {(Array.isArray(f.answer) ? f.answer : [f.answer]).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

/** schema.org FAQPage data for the same items. */
export function faqJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question.replace(/^\d+\.\s*/, ""),
      acceptedAnswer: { "@type": "Answer", text: (Array.isArray(f.answer) ? f.answer : [f.answer]).join("\n\n") },
    })),
  };
}
