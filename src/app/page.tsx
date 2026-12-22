import Image from "next/image";
import Link from "next/link";
import { Newsreader } from "next/font/google";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { offerings, listings, stats, propertyImages, headlineValue, posts, faqs, testimonials, type Listing, type Offering } from "@/lib/content";
import { site } from "@/lib/site";
import { founder, whoWeAre } from "@/lib/home";
import { localImage, youTubeId } from "@/lib/links";
import { offeringHref, listingHref } from "@/components/content/cards";
import { postHref, formatDate } from "@/components/content/post-card";
import { JsonLd } from "@/components/site/jsonld";
import { FaqList, faqJsonLd } from "@/components/content/faq-list";
import { PlazaFlight } from "@/components/showcase/plaza-flight";
import { Hero, Count, Approach, Portfolio, Perspectives } from "@/components/home/interactive";
import "./home.css";

const editorial = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], weight: "400", variable: "--editorial" });
const labels = ["Portfolio Under Management", "Total Projects", "Investor Partners", "Ongoing Projects", "Completed Projects"];

function More({ href, children }: { href: string; children: string }) {
  return (
    <Link className="line-link" href={href}>
      {children}
      <ArrowUpRight />
    </Link>
  );
}

// The leasing record includes the street rendering for the same Custer/Main site.
const projectCovers: Record<string, string> = {
  "lexington-phase-1": "/media/home/towers.webp",
  "lexington-park_medical-office": "/media/home/north-aerial.webp",
  "custer-main-park": propertyImages(listings("lease").find((l) => l.slug === "custer-main-business-park")!)[0],
};
function selection(items: (Listing | Offering)[], slugs: string[]) {
  return slugs.map((slug) => {
    const item = items.find((p) => p.slug === slug)!;
    const fact = (k: string) => headlineValue(item.headline, k);
    const src = projectCovers[slug] ?? propertyImages(item)[0];
    const details = [
      fact("Property Type"),
      fact("Total Area"),
      fact("Price"),
      fact("Capital Raising") && "Capital raising " + fact("Capital Raising"),
      fact("Project Duration"),
    ].filter(Boolean);
    return (
      <Link key={slug} href={"kind" in item ? listingHref(item) : offeringHref(item)}>
        <div className="crop">
          <Image src={src} alt="" fill sizes="(min-width:1050px) 29vw,(min-width:700px) 43vw,88vw" />
          {item.status && <span>{item.status}</span>}
          {slug.startsWith("lexington") && <small className="render-label">3D illustration</small>}
        </div>
        <h3>{item.name}</h3>
        <p>{fact("Location")}</p>
        <p>{details.join(" · ")}</p>
        <span className="line-link">
          View Details <ArrowUpRight />
        </span>
      </Link>
    );
  });
}

export default function Home() {
  const questions = faqs().filter((q) => q.group === "General");
  const reviews = testimonials();
  const videos = reviews.flatMap((t) => {
    const id = t.videoUrl && youTubeId(t.videoUrl);
    const review = reviews.find((r) => r.name === t.name && r.text)?.text;
    return id && review
      ? [
          {
            id,
            name: t.name,
            quote: review
              .split(/(?<=\.) /)
              .slice(0, 2)
              .join(" "),
          },
        ]
      : [];
  });
  return (
    <div className={"roi " + editorial.variable}>
      <JsonLd data={faqJsonLd(questions)} />
      <Hero />
      <section id="record" className="dark">
        <div className="frame pad">
          <p className="label">Our Track Record</p>
          <h2>Real Estate. Real Impact.</h2>
          <dl>
            {stats().map((s, i) => (
              <div key={s.label}>
                <dt>{labels[i]}</dt>
                <dd>
                  {!i && "$"}
                  <Count value={s.value} order={i} />
                  <em>{s.suffix}</em>
                </dd>
              </div>
            ))}
          </dl>
          <small>Figures as published by RealOne Invest.</small>
        </div>
      </section>

      <section className="frame pad split">
        <figure>
          <div className="crop">
            <Image
              src="/media/home/dallas.webp"
              alt="Downtown Dallas and Reunion Tower reflected in the Trinity River at dusk"
              fill
              sizes="(min-width:900px) 46vw,90vw"
            />
          </div>
          <figcaption>Dallas skyline · Texas</figcaption>
        </figure>
        <div>
          <p className="label">About RealOne Invest</p>
          <h2>Investing in the Future of Texas.</h2>
          <p>From our office on Coit Road in Frisco, we bring investors, developers and business owners together across Dallas–Fort Worth.</p>
          <p>
            Founded by Srinivasulu Mupparaju, RealOne Invest connects investors with North Texas real estate projects and helps businesses buy and lease
            commercial space.
          </p>
          <More href="/about">Learn More About Us</More>
        </div>
      </section>

      <section className="ivory">
        <div className="frame pad">
          <p className="label">Our services</p>
          <h2>Explore Our Investment Solutions</h2>
          <div className="service-cards">
            {[
              ["Real Estate Investments", "Compare projects, funding status and offering details across North Texas.", "office-tower", "/invest/offerings"],
              ["Fixed Income Fund", "See how the fund lends to real estate projects and review its investment terms.", "fund", "/invest/fixed-income-fund"],
              ["EB-5 Investment Opportunities", "Explore qualifying projects and the steps in the EB-5 process.", "eb5", "/invest/eb5"],
              ["Commercial Sales & Leasing", "Find restaurant, retail and office space to buy or lease.", "leasing", "/properties"],
            ].map(([title, description, image, href], i) => (
              <Link key={href} href={href} className="service-card">
                <div className="crop">
                  <Image src={"/media/home/" + image + ".webp"} fill sizes="(min-width:1150px) 22vw,(min-width:700px) 43vw,87vw" alt="" />
                </div>
                <div className="service-body">
                  <small>0{i + 1}</small>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span>
                    Explore <ArrowUpRight size={19} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <PlazaFlight />
      <section id="portfolio" tabIndex={-1} className="frame pad">
        <p className="label">Selected properties</p>
        <h2>Explore Our Portfolio</h2>
        <Portfolio>
          {selection(offerings(), ["coit-380", "lexington-phase-1", "custer-main-park", "crooked-cross-tract-1-2", "platinum-ranch", "bryson-ranch"])}
          {selection(listings("sale"), ["lexington-park_medical-office", "bryson-ranch", "stacy-alma"])}
          {selection(listings("lease"), ["custer-main-business-park", "realone-square-coit-380", "coit-main"])}
        </Portfolio>
        <small>
          Expected returns are projections, not guarantees. Investing involves risk, including loss of principal.{" "}
          <Link href="/disclosures" className="underline">
            Disclosures
          </Link>
          .
        </small>
      </section>

      <section className="dark">
        <div className="frame pad">
          <p className="label">Our approach</p>
          <h2>Why Investors Choose RealOne.</h2>
          <Approach
            rows={[
              ["Curated Opportunities", "Compare individual projects by property type, location and investment structure.", "team"],
              ["Market-Driven Decisions", "Our team considers local market data and surrounding development when evaluating a site.", "analysis"],
              ["Transparency", "Review the business plan, capital requirements and risks in each offering’s documents.", "documents"],
              ["Long-Term Perspective", "Consider how the project timeline fits your financial goals and liquidity needs.", "development"],
              ["Professional Guidance", "Speak with our Frisco team about your goals, from investing in land to leasing a storefront.", "advice"],
            ]}
          />
        </div>
      </section>

      <section className="ivory">
        <div className="frame pad split leader">
          <div className="crop">
            <Image src={founder.photo} alt={founder.name} fill sizes="(min-width:900px) 36vw,90vw" />
          </div>
          <div>
            <h2 className="label">Meet the Founder</h2>
            <blockquote>“{whoWeAre.quote}”</blockquote>
            <h3>{founder.name}</h3>
            <p>{founder.role}</p>
            <p>Srini founded RealOne Invest to bring individual investors and real estate professionals together on commercial projects in North Texas.</p>
            <More href={founder.storyHref}>Read Our Story</More>
          </div>
        </div>
      </section>

      <section className="frame pad">
        <p className="label">Testimonials</p>
        <h2>Perspectives from Our Investors</h2>
        <Perspectives videos={videos} />
        <More href="/about/testimonials">All Testimonials</More>
      </section>

      <section className="ivory">
        <div className="frame pad">
          <p className="label">News & insights</p>
          <h2>Market Insights & Updates</h2>
          <div className="news">
            {posts("insights")
              .slice(0, 3)
              .map((p, i) => {
                const src = localImage(p.image);
                return (
                  <Link key={p.slug} href={postHref(p)}>
                    {src && (
                      <div className="crop">
                        <Image fill src={src} sizes={i ? "(min-width:900px) 18vw,85vw" : "(min-width:900px) 45vw,85vw"} alt={p.imageAlt ?? ""} />
                      </div>
                    )}
                    <div>
                      <small>
                        {p.categories[0]} · <time dateTime={p.date}>{formatDate(p.date)}</time>
                      </small>
                      <h3>{p.title}</h3>
                    </div>
                  </Link>
                );
              })}
          </div>
          <More href="/insights">View All Insights</More>
        </div>
      </section>

      <section className="frame pad split questions">
        <div>
          <h2>Frequently Asked Questions</h2>
          <p>Start with the basics of investing with RealOne, or explore questions about taxes and EB-5.</p>
          <More href="/invest/faqs">View All FAQs</More>
        </div>
        <FaqList items={questions} />
      </section>

      <section className="contact dark">
        <Image fill sizes="100vw" src="/media/home/custer.webp" alt="" />
        <small className="render-label">Custer/Main Business Park · Rendering</small>
        <div className="frame pad">
          <h2>Let’s Build Your Legacy Together.</h2>
          <p>Connect with our team to explore real estate investment opportunities across Dallas–Fort Worth.</p>
          <div className="actions">
            <a className="brand-button" href={site.bookCall}>
              Schedule a Call <ArrowUpRight />
            </a>
            <Link className="line-link" href="/invest/offerings">
              Explore Investments <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
