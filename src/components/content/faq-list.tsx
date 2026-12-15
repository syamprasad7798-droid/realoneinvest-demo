import type { Faq } from "@/lib/content";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

/** FAQ accordion. Answers are kept verbatim; multi-paragraph answers keep their breaks. */
export function FaqList({ items, className }: { items: Faq[]; className?: string }) {
  return (
    <Accordion type="single" collapsible className={cn("rounded-2xl bg-white px-6 ring-1 ring-border", className)}>
      {items.map((f) => (
        <AccordionItem key={f.question} value={f.question}>
          <AccordionTrigger className="text-left text-base font-semibold">{f.question}</AccordionTrigger>
          <AccordionContent className="space-y-3 text-[15px] leading-relaxed text-muted-ink">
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
