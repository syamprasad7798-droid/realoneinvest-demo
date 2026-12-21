import type { ProjectVideo } from "@/lib/project-videos";
import { Container } from "@/components/site/container";
import { SectionHead } from "@/components/site/section-head";
import { VideoFacade } from "./video-facade";

/** "Project videos" band: the channel's videos for one project, as cards. Renders nothing when there are none. */
export function ProjectVideos({ videos, title = "Project videos", className = "bg-white" }: { videos: ProjectVideo[]; title?: string; className?: string }) {
  if (!videos.length) return null;
  return (
    <section aria-label={title} className={`py-16 sm:py-20 ${className}`}>
      <Container>
        <SectionHead eyebrow="Watch" title={title} />
        <div className={`mt-10 grid gap-6 ${videos.length === 1 ? "max-w-3xl" : videos.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
          {videos.map((v) => (
            <figure key={v.id} className="card-surface overflow-hidden">
              <VideoFacade id={v.id} title={v.title} />
              <figcaption className="px-5 py-4 text-[14.5px] font-semibold text-ink">{v.title}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-ink">
          More on{" "}
          <a href="https://www.youtube.com/@RealOneInvest" target="_blank" rel="noopener" className="font-semibold text-brand-700 underline">
            RealOne Invest’s YouTube channel
          </a>
          .
        </p>
      </Container>
    </section>
  );
}
