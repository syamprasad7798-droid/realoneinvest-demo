import type { Metadata } from "next";
import { plaza } from "@/lib/plaza";

// The tour now lives on the project page. This URL stays for links already shared; search engines are
// pointed at the project page.
export { default } from "@/app/properties/realone-plaza/page";

export const metadata: Metadata = {
  title: "Lexington RealOne Plaza in 3D",
  alternates: { canonical: plaza.path },
  robots: { index: false, follow: true },
};
