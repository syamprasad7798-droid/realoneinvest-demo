import Link from "next/link";
import { Container } from "@/components/site/container";

export default function NotFound() {
  return (
    <Container className="max-w-2xl py-24 text-center">
      <p className="text-sm font-semibold tracking-[0.14em] text-brand-700 uppercase">404</p>
      <h1 className="mt-3 text-4xl font-semibold">We couldn’t find that page</h1>
      <p className="mt-4 text-lg text-muted-ink">It may have moved when we rebuilt the site. Try one of these instead.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-orange px-6 py-3 font-semibold text-ink">
          Home
        </Link>
        <Link href="/invest/offerings" className="rounded-full border border-brand-700 px-6 py-3 font-semibold text-brand-900">
          Offerings
        </Link>
        <Link href="/contact" className="rounded-full border border-brand-700 px-6 py-3 font-semibold text-brand-900">
          Contact
        </Link>
      </div>
    </Container>
  );
}
