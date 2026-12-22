import { Navigation } from "@/components/home/navigation";
import type { Metadata, Viewport } from "next";
import { Montserrat, Inter } from "next/font/google";
import { SiteHeader } from "@/components/site/header";
import { OrgJsonLd } from "@/components/site/org-jsonld";
import { SiteFooter } from "@/components/site/footer";
import { DeferredWidgets } from "@/components/site/deferred-widgets";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], display: "swap", weight: ["500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://realoneinvest.com"),
  title: { default: "RealOne Invest | Commercial Real Estate Investing in Frisco, TX", template: "%s | RealOne Invest" },
  description:
    "RealOne Invest: commercial real estate investment, EB-5, a Fixed Income Fund, and commercial properties for lease and sale in Dallas–Fort Worth.",
  openGraph: { siteName: "RealOne Invest", type: "website", locale: "en_US" },
};

export const viewport: Viewport = { themeColor: "#06201d" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-ink">
        <a href="#main" className="sr-only z-50 rounded bg-white p-3 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <OrgJsonLd />
        <Navigation>
          <SiteHeader />
        </Navigation>
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <DeferredWidgets />
      </body>
    </html>
  );
}
