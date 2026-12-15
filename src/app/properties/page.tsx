import type { Metadata } from "next";
import { Hub } from "@/components/content/hub";

export const metadata: Metadata = {
  title: "Properties",
  description: "Commercial properties for lease and for sale from RealOne Invest in Dallas–Fort Worth.",
  alternates: { canonical: "/properties" },
};

export default function Page() {
  return <Hub group="Properties" title="Properties for Lease and Sale" />;
}
