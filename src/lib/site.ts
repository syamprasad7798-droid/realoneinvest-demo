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

export type NavItem = { label: string; href: string; description?: string };
/** `image` and `blurb` feed the mega-menu preview panel (presentation only). */
export type NavGroup = { label: string; href?: string; items?: NavItem[]; image?: string; blurb?: string };

/** Proposed IA (research/05-proposed-sitemap.md). Every old menu link is reachable here. */
export const nav: NavGroup[] = [
  {
    label: "Invest",
    href: "/invest",
    image: "/media/2026/08/view-5-1024x576.jpg",
    blurb: "Syndicated offerings, the Fixed Income Fund and EB-5 across Dallas–Fort Worth.",
    items: [
      { label: "Offerings", href: "/invest/offerings", description: "DFW land, retail and mixed-use projects" },
      { label: "Fixed Income Fund", href: "/invest/fixed-income-fund", description: "Steady income from real estate lending" },
      { label: "Fund Overview", href: "/invest/funds" },
      { label: "EB-5", href: "/invest/eb5", description: "U.S. residency through investment" },
      { label: "How It Works", href: "/invest/how-it-works" },
      { label: "Investor Benefits", href: "/invest/investor-benefits" },
      { label: "Self-Directed IRA", href: "/invest/self-directed-ira" },
      { label: "FAQs", href: "/invest/faqs" },
    ],
  },
  {
    label: "Properties",
    href: "/properties",
    image: "/media/hero/drone-front.jpg",
    blurb: "Retail, restaurant, office and mixed-use space for lease and sale.",
    items: [
      { label: "For Lease", href: "/properties/for-lease" },
      { label: "For Sale", href: "/properties/for-sale" },
      { label: "RealOne Plaza in 3D", href: "/properties/realone-plaza", description: "Fly over and walk the Coit Road plaza" },
    ],
  },
  {
    label: "Services",
    image: stock.services,
    blurb: "Buyer and seller representation and investment advice for commercial property.",
    items: [
      { label: "Buyer Services", href: "/services/buyer" },
      { label: "Seller Services", href: "/services/seller" },
      { label: "Investment Advice", href: "/services/investment-advice" },
    ],
  },
  {
    label: "About",
    href: "/about",
    image: stock.dallas,
    blurb: "A Frisco, Texas real estate investment firm serving investors across Dallas–Fort Worth.",
    items: [
      { label: "About RealOne", href: "/about" },
      { label: "Testimonials", href: "/about/testimonials" },
      { label: "Community (RealOne Hub)", href: "/community" },
    ],
  },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];
