import type { Metadata } from "next";
import { Stories } from "@/components/inner/experience";
import { testimonials } from "@/lib/content";
import { youTubeId } from "@/lib/links";
import { PageHero, ConnectBand } from "@/components/inner/parts";
import { VideoFacade } from "@/components/content/video-facade";
import { Container } from "@/components/site/container";

export const metadata: Metadata = {
  title: "Client Reviews",
  description: "What RealOne Invest investors say about investing with us, in their own words and on video.",
  alternates: { canonical: "/about/testimonials" },
};

export default function TestimonialsPage() {
  const all = testimonials();
  const written = all.filter((t) => t.text);
  const videos = all.flatMap((t) => {
    const id = t.videoUrl ? youTubeId(t.videoUrl) : null;
    return id ? [{ id, name: t.name }] : [];
  });
  const feature = videos.find((v) => written.some((w) => w.name === v.name));
  const quote = written.find((w) => w.name === feature?.name);
  return (
    <div className="ri">
      <PageHero
        variant="cover"
        image="/media/showcase/realone-plaza/corner-tower.jpg"
        eyebrow="Investor perspectives"
        lead="Watch interviews and read firsthand accounts from people who have invested with RealOne."
        title="Client Reviews"
        crumbs={[{ label: "About", href: "/about" }, { label: "Testimonials" }]}
      />
      {feature && quote && (
        <section className="ri-frame ri-section ri-duo">
          <div>
            <div className="ri-label">Featured interview</div>
            <blockquote className="ri-big">“{quote.text}”</blockquote>
            <p>
              {quote.name} {quote.label !== "None" && quote.label}
            </p>
          </div>
          <VideoFacade id={feature.id} title={feature.name} />
        </section>
      )}
      {videos.length > 0 && (
        <section className="py-16 sm:py-20">
          <Container>
            <h2 className="display-2">Investor Interviews</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {videos
                .filter((v) => v !== feature)
                .map((v) => (
                  <figure key={v.id} className="min-w-0 wrap-anywhere">
                    <VideoFacade id={v.id} title={`${v.name}, video testimonial`} />
                    <figcaption className="mt-3 font-serif text-2xl">{v.name}</figcaption>
                  </figure>
                ))}
            </div>
          </Container>
        </section>
      )}
      <section className="bg-paper py-16 sm:py-20">
        <Container>
          <h2 className="display-2">In Their Own Words</h2>
          <Stories name="Written investor reviews">
            {written
              .filter((w) => w !== quote)
              .map((t) => (
                <figure key={t.name + t.text!.slice(0, 20)} className="mb-6 break-inside-avoid border-t border-brand-500 py-6 wrap-anywhere">
                  <blockquote className="leading-relaxed text-ink/85">“{t.text}”</blockquote>
                  <figcaption className="mt-5">
                    <span className="font-serif text-lg font-semibold">{t.name}</span>
                    {t.label && t.label !== "None" && <span className="block text-sm text-muted-ink">{t.label}</span>}
                  </figcaption>
                </figure>
              ))}
          </Stories>
        </Container>
      </section>
      <ConnectBand title="Discuss your investment questions" />
    </div>
  );
}
