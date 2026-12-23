import { UserRound, Search, FileText, Landmark, ClipboardCheck, ChartLine } from "lucide-react";
import Link from "next/link";
import { cmsMetadata } from "@/components/content/cms-page";
import { PageHero, ConnectBand } from "@/components/inner/parts";
import { SectionNav } from "@/components/inner/controls";
import { site } from "@/lib/site";

export const metadata = cmsMetadata("how-it-works", "/invest/how-it-works", "How It Works");

// The archive repeats the final review paragraph under Access. Use the published
// six step labels, portal instructions and payment timing in their intended order.
export default function HowItWorksPage() {
  const list = [
    ["Registration", "Create your account", "Register for free in the RealOne investor portal to start comparing properties."],
    [
      "Review",
      "Review the documents",
      "Shortlist properties and download their offering documents. Review the terms, project details and risks before deciding whether to invest.",
    ],
    [
      "Signature",
      "Sign the investment agreement",
      "Select “Invest Now” and enter your details. Review the agreement and sign it electronically through DocuSign.",
    ],
    ["Final review", "RealOne reviews your submission", "After receiving your signed agreement, the team completes its review and due diligence."],
    [
      "Funding",
      "Fund your investment",
      "You’ll receive instructions for a direct wire transfer. RealOne acknowledges a successful transfer within three working days.",
    ],
    ["Access", "Track your investments", "Sign in to the investor portal to monitor your investments online at any time."],
  ].map(([label, title, text], i) => ({ label, title, text, n: i + 1 }));
  const icons = [UserRound, Search, FileText, Landmark, ClipboardCheck, ChartLine];
  if (list.length !== 6) throw Error("Missing investment step");
  return (
    <div className="ri">
      <PageHero
        variant="split"
        image="/media/home/analysis.webp"
        eyebrow="Invest"
        title="How Investing Works"
        lead="Follow an investment from your first property review to ongoing access through the investor portal."
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "How It Works" }]}
      />
      <SectionNav items={list.map((x) => ["step-" + x.n, x.n + " · " + x.label])} />
      <section className="ri-frame ri-section">
        <h2>Six steps to invest</h2>
        {list.map((s, i) => {
          const Icon = icons[i];
          return (
            <div key={s.n} id={"step-" + s.n} className="ri-walk">
              <div className="ri-label">
                <Icon aria-hidden className="ri-step-icon" />
                {s.n} · {s.label}
              </div>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </div>
          );
        })}
        <div className="ri-actions">
          <a className="ri-btn" href={site.portalLogin}>
            Invest Now
          </a>
          <Link href="/invest/offerings">View Offerings</Link>
        </div>
      </section>
      <ConnectBand title="Questions about the investment process?" />
    </div>
  );
}
