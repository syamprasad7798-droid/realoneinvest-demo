/**
 * Home page copy. Text is verbatim from the current home page (research/content/home.md) unless a
 * `source` says otherwise. Kept out of the page component so layout and content stay separate.
 */

export const hero = {
  eyebrow: "Welcome To RealOne Invest",
  title: "Empowering Growth Building Legacies",
  lead: "Commercial real estate investing, EB-5, a Fixed Income Fund, and commercial space for lease and sale across Dallas–Fort Worth. Based in Frisco, TX.",
  image: "/media/2026/08/view-5-1536x864.jpg",
  imageAlt: "Rendering of Realone Square (Coit 380), Prosper, TX",
};

export const pillars = [
  { tag: "Income", title: "Secure Steady Returns with RealOne Fixed Income Fund", href: "/invest/fixed-income-fund" },
  { tag: "Growth", title: "Transform Your Financial Future with RealOneInvest’s High-Return Investments", href: "/invest/offerings" },
  { tag: "Residency", title: "Explore U.S. Residency Through EB5 Investment Opportunities", href: "/invest/eb5" },
];

export const whoWeAre = {
  title: "Empowering Growth Building Legacies",
  text: "At RealOne Invest, we don’t just focus on building wealth, we focus on building legacies. Founded by Srinivasulu Mupparaju, our vision is to unlock the potential of real estate through innovative investment strategies that create consistent, long-term growth. Our mission is simple: provide investors with solid, high-yield opportunities that generate passive income and financial freedom. With a portfolio valued at over $250M, we are dedicated to bringing together industry leaders, syndicators, and investors in a collaborative space that fuels growth and fosters trust. Our journey is driven by transparency, integrity, and a relentless pursuit of excellence in every deal.",
  quote:
    "Success in real estate isn’t just about transactions; it’s about building a future. When you invest in the right opportunities and surround yourself with the right people, growth becomes inevitable.",
  quoteBy: "Srinivasulu Mupparaju",
  image: "/media/showcase/realone-plaza/drone-corner.jpg",
  imageAlt: "Aerial view of Lexington RealOne Plaza on Coit Road, Frisco, TX",
};

export const services = [
  {
    tag: "Invest",
    title: "Real Estate Investment",
    text: "Access high-yield, handpicked real estate opportunities.",
    href: "/services/investment-advice",
    img: "/media/2026/08/view-1-1-1536x864.jpg",
  },
  {
    tag: "Residency",
    title: "EB5",
    text: "Secure U.S. residency through investment in qualifying U.S. businesses.",
    href: "/invest/eb5",
    img: "/media/showcase/realone-plaza/gateway.jpg",
  },
  {
    tag: "Property",
    title: "Lease/Sale",
    text: "Flexible leasing and expert buying/selling guidance in prime, high-demand locations for profitable transactions.",
    href: "/properties/for-sale",
    img: "/media/showcase/realone-plaza/front-10030.jpg",
  },
  {
    tag: "Income",
    title: "Fixed Income Fund",
    text: "Stable returns with low-risk fixed-income investment opportunities.",
    href: "/invest/fixed-income-fund",
    img: "/media/2025/12/data-analysis-marketing-business-report-concept-1.jpg",
  },
];

export const why = {
  eyebrow: "Why Invest with Us?",
  title: "Network With All Things Growth",
  items: [
    {
      title: "Exclusive Opportunities",
      text: "At RealOneInvest, we connect you with premium investment opportunities and the expertise needed to grow your wealth.",
      img: "/media/2025/12/Digital-Transformation-Technology-Adoption-43-scaled-uai-2160x1440-1-1.jpg",
    },
    {
      title: "Data-Driven Insights",
      text: "Make informed decisions with actionable market data provided by the real one team",
      img: "/media/2025/12/data-analysis-marketing-business-report-concept-1.jpg",
    },
    {
      title: "Transparency & Trust",
      text: "Know exactly where your money is going, every step of the way.",
      img: "/media/2025/12/two-businessman-shake-hand-coffee-shop-1.jpg",
    },
    {
      title: "Long-Term Growth",
      text: "Build a secure, passive income for years to come.",
      img: "/media/2025/12/close-up-of-businessmen-hands-holding-trees-growth-2025-01-29-08-03-09-utc-1-1.jpg",
    },
    {
      title: "Expert Guidance",
      text: "Get personalized advice from industry professionals.",
      img: "/media/2025/12/businessman-and-team-analyzing-financial-statement-2024-11-01-22-04-15-utc-1.jpg",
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

/**
 * Founder profile. Facts below come from the Telugu Global Business Forum team page the client
 * pointed us to (2026-12-21). TODO(content): Srini to confirm before production (open-questions).
 * The TGBF "nearly US$200 million" portfolio figure is deliberately NOT used: it conflicts with the
 * site's published "250M+" (open-questions).
 */
export const founder = {
  name: "Srinivasulu (Srini) Mupparaju",
  role: "Founder & CEO, RealOne Invest",
  photo: "/media/2025/12/srini1.jpg",
  badges: ["Member, Forbes Business Council", "Elite Global Indian CEO of the Year in Real Estate 2026 · CEO Insights"],
  short: "Serial entrepreneur and healthcare investor",
  bio: "Srinivasulu (Srini) Mupparaju is the Founder & CEO of Real One Invest and an invited member of the Forbes Business Council. After a technology leadership career in the United Kingdom and the United States, he built Real One Invest and is now expanding into healthcare and entrepreneurship. CEO Insights named him Elite Global Indian CEO of the Year in Real Estate 2026.",
  source: { label: "Telugu Global Business Forum", href: "https://tgbf.fh.bio/team/" },
  storyHref: "/insights/from-vision-to-venture-the-inspiring-journey-of-srini-mupparaju",
};

/** Answer-first summary for answer engines: only facts already published on the site. */
export const homeSummary =
  "RealOne Invest is a Frisco, Texas real estate investment firm founded by Srinivasulu Mupparaju. It offers syndicated commercial real estate offerings in North Texas, EB-5 investment, a Fixed Income Fund, and commercial property for lease and sale across Dallas–Fort Worth.";
