import type { Metadata } from "next";
import { Hub } from "@/components/content/hub";

export const metadata: Metadata = {
  title: "Invest",
  description: "Commercial real estate offerings, the RealOne Fixed Income Fund and EB-5 opportunities in Dallas–Fort Worth.",
  alternates: { canonical: "/invest" },
};

export default function Page() {
  return <Hub group="Invest" title="Invest with RealOne" />;
}
