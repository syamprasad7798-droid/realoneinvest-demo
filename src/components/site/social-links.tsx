import { site } from "@/lib/site";

/** Outline marks on a 24px grid (lucide dropped its brand icons). */
const marks: Record<string, string[]> = {
  Facebook: ["M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"],
  Instagram: ["M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z", "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", "M17.5 6.5h.01"],
  X: ["M4 4l11.733 16H20L8.267 4z", "M4 20l6.768-6.768", "M13.228 10.772L20 4"],
  LinkedIn: ["M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z", "M2 9h4v12H2z", "M4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"],
  YouTube: [
    "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",
    "m10 15 5-3-5-3z",
  ],
  WhatsApp: ["M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21", "M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"],
};

export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {site.social.map((s) => (
        <li key={s.network}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener"
            aria-label={`${s.network} (opens in a new tab)`}
            className="flex size-10 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-orange hover:text-ink"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              {marks[s.network]?.map((d) => (
                <path key={d} d={d} />
              ))}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
