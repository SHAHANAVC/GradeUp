import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AboutHero() {
  return (
    <section className="bg-gradient-to-br from-cream-100 via-cream-50 to-white border-b border-cream-200 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block rounded-full bg-white border border-cream-200 px-4 py-1.5 text-xs font-semibold text-accent-600 shadow-xs mb-5">
          Smart People Don&apos;t Quit. They Upgrade.
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-navy-900 leading-[1.12]">
          Online Education Is Not an Alternative Anymore.{" "}
          <span className="text-accent-600">It&apos;s a Smarter Way to Grow.</span>
        </h1>
        <p className="mt-5 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed text-slate-700">
          We exist to replace confusing brochures and pushy sales calls with
          clear, research-backed admissions counselling for working
          professionals and graduates across India.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-accent-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-accent-500 transition-colors"
          >
            Speak With Our Team
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/online-mba/finance"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 hover:bg-cream-100 transition-colors"
          >
            Explore MBA Programs
          </Link>
        </div>
      </div>
    </section>
  );
}
