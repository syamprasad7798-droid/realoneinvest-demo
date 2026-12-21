"use client";

import Link from "next/link";

export default function PageError({ retry }: { retry: () => void }) {
  return (
    <section className="mx-auto max-w-2xl px-6 py-16 text-center sm:py-20">
      <h1 className="text-4xl font-semibold">We couldn’t load this page</h1>
      <p className="mt-4 text-lg text-muted-ink">Please try again or return to the RealOne Invest home page.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" className="rounded-full bg-orange px-6 py-3 font-semibold text-ink" onClick={() => retry()}>
          Try again
        </button>
        <Link href="/" className="rounded-full border border-brand-700 px-6 py-3 font-semibold text-brand-900">
          Home
        </Link>
      </div>
    </section>
  );
}
