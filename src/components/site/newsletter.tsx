"use client";

import { Mail } from "lucide-react";
import { site } from "@/lib/site";
import { LeadForm } from "@/components/content/lead-form";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

/** Newsletter sign-up: a footer button that opens the existing LeadConnector form in a side panel. */
export function Newsletter() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button type="button" className="inline-flex items-center gap-2 rounded-full border border-white/50 px-5 py-3 text-white transition hover:bg-white/10">
          <Mail className="size-4" aria-hidden /> Newsletter
        </button>
      </SheetTrigger>
      <SheetContent className="w-full bg-white sm:max-w-md">
        <SheetHeader className="border-b border-line p-6">
          <SheetTitle className="font-serif text-2xl font-semibold text-ink">Newsletter</SheetTitle>
          <SheetDescription className="text-[15px] text-muted-ink">Subscribe to our newsletter</SheetDescription>
        </SheetHeader>
        <div className="px-6">
          <LeadForm src={site.forms.newsletter} title="Newsletter" height={420} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
