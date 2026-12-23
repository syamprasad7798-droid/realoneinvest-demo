import Link from "next/link";
import { PageHero } from "@/components/inner/parts";
export default function NotFound() {
  return (
    <div className="ri">
      <PageHero
        variant="cover"
        image="/media/home/court.webp"
        eyebrow="404"
        title="We couldn’t find that page"
        lead="It may have moved when we rebuilt the site. Try one of these instead."
      >
        <div className="ri-actions">
          {[
            ["/", "Home"],
            ["/invest/offerings", "Offerings"],
            ["/contact", "Contact"],
          ].map(([href, text]) => (
            <Link key={href} className="ri-btn" href={href}>
              {text}
            </Link>
          ))}
        </div>
      </PageHero>
    </div>
  );
}
