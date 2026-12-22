/**
 * Home page copy. Text is verbatim from the current home page (research/content/home.md) unless a
 * `source` says otherwise. Kept out of the page component so layout and content stay separate.
 */

export const hero = {
  eyebrow: "Welcome To RealOne Invest",
  title: "Empowering Growth Building Legacies",
  titleLines: ["Empowering Growth", "Building Legacies"],
  lead: "Commercial real estate investing across Dallas–Fort Worth.",
  image: "/media/showcase/realone-plaza/corner-tower.jpg",
  imageAlt: "Lexington RealOne Plaza storefronts on Coit Road, Frisco, TX",
};

export const pillars = [
  { tag: "Income", title: "Secure Steady Returns with RealOne Fixed Income Fund", href: "/invest/fixed-income-fund" },
  { tag: "Growth", title: "Transform Your Financial Future with RealOneInvest’s High-Return Investments", href: "/invest/offerings" },
  { tag: "Residency", title: "Explore U.S. Residency Through EB5 Investment Opportunities", href: "/invest/eb5" },
];

/** Client asked for no paragraphs on the home page (2026-12-22): it shows `short` lines; `text` and the full quote are on About. */
export const whoWeAre = {
  short: "We don’t just focus on building wealth, we focus on building legacies.",
  values: ["Transparency", "Integrity", "Excellence in every deal"],
  shortQuote: "Success in real estate isn’t just about transactions; it’s about building a future.",
  title: "Empowering Growth Building Legacies",
  text: "At RealOne Invest, we don’t just focus on building wealth, we focus on building legacies. Founded by Srinivasulu Mupparaju, our vision is to unlock the potential of real estate through innovative investment strategies that create consistent, long-term growth. Our mission is simple: provide investors with solid, high-yield opportunities that generate passive income and financial freedom. With a portfolio valued at over $250M, we are dedicated to bringing together industry leaders, syndicators, and investors in a collaborative space that fuels growth and fosters trust. Our journey is driven by transparency, integrity, and a relentless pursuit of excellence in every deal.",
  quote:
    "Success in real estate isn’t just about transactions; it’s about building a future. When you invest in the right opportunities and surround yourself with the right people, growth becomes inevitable.",
  quoteBy: "Srinivasulu Mupparaju",
  image: "/media/hero/drone-corner.jpg",
  imageAlt: "Aerial view of Lexington RealOne Plaza on Coit Road, Frisco, TX",
};

/** Free-licence Unsplash photo (https://unsplash.com/license), served by Unsplash's image CDN. */
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

/** Stock images chosen 2026-12-21 at the client's request ("use any images"); swap for own photos any time. */
export const stock = {
  invest: unsplash("1554435493-93422e8220c8"),
  eb5: unsplash("1487730202306-21b1a371bab0"),
  leaseSale: unsplash("1497366754035-f200968a6e72"),
  fund: unsplash("1460925895917-afdab827c52f"),
  opportunities: unsplash("1521791136064-7986c2920216"),
  insights: unsplash("1551288049-bebda4e38f71"),
  trust: unsplash("1450101499163-c8848c66ca85"),
  growth: unsplash("1579621970563-ebec7560ff3e"),
  guidance: unsplash("1611095790444-1dfa35e37b52"),
  services: unsplash("1758518731706-be5d5230e5a5"),
  dallas: unsplash("1625950019503-cae6a7825762"),
};

export const services = [
  {
    tag: "Invest",
    title: "Real Estate Investment",
    text: "Access high-yield, handpicked real estate opportunities.",
    short: "Handpicked real estate opportunities",
    href: "/services/investment-advice",
    img: stock.invest,
  },
  {
    tag: "Residency",
    title: "EB5",
    text: "Secure U.S. residency through investment in qualifying U.S. businesses.",
    short: "U.S. residency through investment",
    href: "/invest/eb5",
    img: stock.eb5,
  },
  {
    tag: "Property",
    title: "Lease/Sale",
    text: "Flexible leasing and expert buying/selling guidance in prime, high-demand locations for profitable transactions.",
    short: "Prime, high-demand locations",
    href: "/properties/for-sale",
    img: stock.leaseSale,
  },
  {
    tag: "Income",
    title: "Fixed Income Fund",
    text: "Stable returns with low-risk fixed-income investment opportunities.",
    short: "Fixed-income investment opportunities",
    href: "/invest/fixed-income-fund",
    img: stock.fund,
  },
];

export const why = {
  eyebrow: "Why Invest with Us?",
  title: "Network With All Things Growth",
  items: [
    {
      title: "Exclusive Opportunities",
      text: "At RealOneInvest, we connect you with premium investment opportunities and the expertise needed to grow your wealth.",
      short: "Premium investment opportunities",
      img: stock.opportunities,
    },
    {
      title: "Data-Driven Insights",
      text: "Make informed decisions with actionable market data provided by the real one team",
      short: "Actionable market data",
      img: stock.insights,
    },
    {
      title: "Transparency & Trust",
      text: "Know exactly where your money is going, every step of the way.",
      short: "Know exactly where your money is going",
      img: stock.trust,
    },
    {
      title: "Long-Term Growth",
      text: "Build a secure, passive income for years to come.",
      short: "Passive income for years to come",
      img: stock.growth,
    },
    {
      title: "Expert Guidance",
      text: "Get personalized advice from industry professionals.",
      short: "Personalized advice from professionals",
      img: stock.guidance,
    },
  ],
};

/** Cities and projects named on the current site (property pages), for the trust marquee. */
export const placesMarquee = [
  "Frisco",
  "Prosper",
  "Gunter",
  "McKinney",
  "Little Elm",
  "Lexington Park",
  "Platinum Ranch",
  "Realone Square",
  "Bryson Ranch",
  "Coit Road",
];

/** Exact excerpts of the "What they’re saying" reviews; the full reviews are on /about/testimonials. */
export const reviewExcerpts: Record<string, string> = {
  "Suneetha M": "RealoneInvest is one that really felt like a community.",
  Sharath: "I felt supported throughout the entire process.",
  "Venkateswara Rao K": "It’s refreshing to find a platform that delivers on its promises.",
  "Harish G": "I can see exactly where my money is going",
  "Srinivas Rao G": "Their customer support team is amazing.",
};

/** Founder summary for the home page (2026-12-21: client asked to keep it short and drop the TGBF profile and source). */
export const founder = {
  name: "Srinivasulu (Srini) Mupparaju",
  role: "Founder & CEO, RealOne Invest",
  /** Headshot supplied by the client 2026-12-21. */
  photo: "/media/team/srini-headshot.jpg",
  storyHref: "/insights/from-vision-to-venture-the-inspiring-journey-of-srini-mupparaju",
};

/** Answer-first summary for answer engines: only facts already published on the site. */
export const homeSummary =
  "RealOne Invest is a Frisco, Texas real estate investment firm founded by Srinivasulu Mupparaju. It offers syndicated commercial real estate offerings in North Texas, EB-5 investment, a Fixed Income Fund, and commercial property for lease and sale across Dallas–Fort Worth.";
