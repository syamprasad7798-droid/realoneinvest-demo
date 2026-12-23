import { stock } from "./home";

/** Site-wide facts, copied verbatim from the current site's header/footer (research/content/_global-header-footer.md). */
export const site = {
  name: "RealOne Invest",
  url: "https://realoneinvest.com",
  phone: "+1 (469)-649-1614",
  phoneHref: "tel:+14696491614",
  whatsappDisplay: "+1 (469) 430-1699",
  whatsappHref: "https://wa.me/14694301699",
  email: "info@realoneinvest.com",
  address: "10030 Coit Rd, Suite 200, Frisco, TX 75035",
  mapsHref: "https://maps.app.goo.gl/doLSyKJJeGSHyuqNA",
  portalLogin: "https://realoneinvest.cashflowportal.com/accounts/login",
  bookCall: "https://go.realoneinvest.com/book-now/",
  founder: {
    name: "Srinivasulu Mupparaju",
    title: "Founder & Visionary CEO, RealOneInvest",
    line: "Building structured pathways to lasting financial freedom through strategic real estate investing.",
  },
  social: [
    { network: "Facebook", href: "https://www.facebook.com/RealoneInvest/" },
    { network: "Instagram", href: "https://www.instagram.com/realoneinvest/?igsh=bjhjdmUxdHloMzJw" },
    { network: "X", href: "https://x.com/RealOneInvest?t=71EiKBGIjVNKRW03lw6QAg&s=08" },
    { network: "LinkedIn", href: "https://www.linkedin.com/company/realoneinvest/?viewAsMember=true" },
    { network: "YouTube", href: "https://www.youtube.com/@realoneinvest" },
    { network: "WhatsApp", href: "https://wa.me/14694301699" },
  ],
  /** LeadConnector forms (kept from the current site). */
  forms: {
    contact: "https://api.leadconnectorhq.com/widget/form/zMKCoj7GjVOvKfCtNItE",
    newsletter: "https://api.leadconnectorhq.com/widget/form/Hc3yxusjWOPRIC3zR6Pw",
    /** "Enquiry Form" shown on every blog post. */
    enquiry: "https://api.leadconnectorhq.com/widget/form/OfSHZszwTctELCerwTYd",
  },
  ga4: "G-2KKPQXEN5J",
  /** New on this site (Srini, 2026-12-15). Details still TODO(content): research/open-questions.md #43. */
  plaza: {
    name: "RealOne Plaza",
    address: "10202–10426 Coit Rd, Frisco, TX 75035",
    lat: 33.16214,
    lng: -96.767962,
    lookAround: "https://maps.apple/la/kxDuVmU8swpVE6",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=33.162140,-96.767962",
  },
} as const;

/** Names of the menu icons drawn in components/site/nav.tsx. */
export type NavIcon =
  | "offerings"
  | "fund"
  | "eb5"
  | "overview"
  | "steps"
  | "benefits"
  | "ira"
  | "faq"
  | "lease"
  | "sale"
  | "tour"
  | "buyer"
  | "seller"
  | "advice"
  | "about"
  | "testimonials"
  | "community";
/** `icon` and `image` are presentation only; `section` groups the links in larger menus. */
export type NavItem = { label: string; href: string; description: string; icon: NavIcon; image: string; section?: string };
/** `image`, `blurb` and `cta` feed the mega-menu's intro and preview (presentation only). */
export type NavGroup = {
  label: string;
  href?: string;
  items?: NavItem[];
  image?: string;
  blurb?: string;
  cta?: { label: string; href: string };
};

/** Proposed IA (research/05-proposed-sitemap.md). Every old menu link is reachable here.
 *  Order follows realoneinvest.com: About, Properties, Services, Resources (now Invest and Insights), Contact.
 *  Descriptions only restate what each page already says. */
export const nav: NavGroup[] = [
  {
    label: "About",
    href: "/about",
    image: stock.dallas,
    blurb: "A Frisco, Texas real estate investment firm serving investors across Dallas–Fort Worth.",
    cta: { label: "Contact us", href: "/contact" },
    items: [
      { label: "About RealOne", href: "/about", description: "Our mission, values and founder", icon: "about", image: stock.dallas },
      {
        label: "Testimonials",
        href: "/about/testimonials",
        description: "What our investors say, in writing and on video",
        icon: "testimonials",
        image: stock.services,
      },
      {
        label: "Community (RealOne Hub)",
        href: "/community",
        description: "Events and gatherings in Dallas–Fort Worth",
        icon: "community",
        image: "/media/hero/drone-corner.jpg",
      },
    ],
  },
  {
    label: "Properties",
    href: "/properties",
    image: "/media/hero/drone-front.jpg",
    blurb: "Retail, restaurant, office and mixed-use space for lease and sale.",
    cta: { label: "All properties", href: "/properties" },
    items: [
      {
        label: "For Lease",
        href: "/properties/for-lease",
        description: "Commercial and retail space to lease",
        icon: "lease",
        image: "/media/hero/front-10030.jpg",
      },
      {
        label: "For Sale",
        href: "/properties/for-sale",
        description: "Commercial investment property to buy",
        icon: "sale",
        image: "/media/hero/gateway.jpg",
      },
      {
        label: "RealOne Plaza in 3D",
        href: "/properties/realone-plaza",
        description: "Fly over and walk the Coit Road plaza",
        icon: "tour",
        image: "/media/hero/drone-front.jpg",
      },
    ],
  },
  {
    label: "Services",
    image: stock.services,
    blurb: "Buyer and seller representation and investment advice for commercial property.",
    cta: { label: "Contact us", href: "/contact" },
    items: [
      {
        label: "Buyer Services",
        href: "/services/buyer",
        description: "Consultation, analysis and a custom strategy",
        icon: "buyer",
        image: stock.opportunities,
      },
      {
        label: "Seller Services",
        href: "/services/seller",
        description: "Listing and marketing for your property",
        icon: "seller",
        image: stock.trust,
      },
      {
        label: "Investment Advice",
        href: "/services/investment-advice",
        description: "Property investment and portfolio analysis",
        icon: "advice",
        image: stock.guidance,
      },
    ],
  },
  {
    label: "Invest",
    href: "/invest",
    image: "/media/2026/08/view-5-1024x576.jpg",
    blurb: "Syndicated offerings, the Fixed Income Fund and EB-5 across Dallas–Fort Worth.",
    cta: { label: "Explore investing", href: "/invest" },
    items: [
      {
        label: "Offerings",
        href: "/invest/offerings",
        description: "DFW land, retail and mixed-use projects",
        icon: "offerings",
        image: "/media/2026/08/view-5-1024x576.jpg",
        section: "Opportunities",
      },
      {
        label: "Fixed Income Fund",
        href: "/invest/fixed-income-fund",
        description: "Promissory note terms and eligibility",
        icon: "fund",
        image: stock.fund,
        section: "Opportunities",
      },
      {
        label: "EB-5",
        href: "/invest/eb5",
        description: "Investment and immigration considerations",
        icon: "eb5",
        image: stock.eb5,
        section: "Opportunities",
      },
      {
        label: "Fund Overview",
        href: "/invest/funds",
        description: "What real estate investment funds are",
        icon: "overview",
        image: stock.growth,
        section: "Opportunities",
      },
      {
        label: "How It Works",
        href: "/invest/how-it-works",
        description: "Six steps, from registering to monitoring",
        icon: "steps",
        image: stock.trust,
        section: "Investor guide",
      },
      {
        label: "Investor Benefits",
        href: "/invest/investor-benefits",
        description: "Listing and property discounts for investors",
        icon: "benefits",
        image: stock.opportunities,
        section: "Investor guide",
      },
      {
        label: "Self-Directed IRA",
        href: "/invest/self-directed-ira",
        description: "Our collaboration with Inspira Financial",
        icon: "ira",
        image: stock.guidance,
        section: "Investor guide",
      },
      {
        label: "FAQs",
        href: "/invest/faqs",
        description: "General, tax and EB-5 questions",
        icon: "faq",
        image: stock.insights,
        section: "Investor guide",
      },
    ],
  },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];
