import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { COURSE_NAV_ITEMS } from "@/lib/constants";

export function HomeHero() {
  return (
    <section className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] flex items-end overflow-hidden bg-navy-900">
      {/* Full-Bleed Hero Banner Image */}
      <Image
        src="/images/hero-banner.jpg"
        alt="GradeUp Online Degree Consultants in India and UAE"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Dark Editorial Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/30"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          {/* Bottom-Left Headline & CTA */}
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-4 py-1.5 text-xs font-semibold text-white mb-4">
              5+ Years Experience · Kozhikode &amp; Dubai · 30+ Universities
            </span>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-white leading-[1.1]">
              Online Degree Consultants in India – Your Guide to Recognized Online Degrees
            </h1>

            <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-slate-200">
              We help students and working professionals pick, apply, and get
              admission into UGC-entitled UG &amp; PG online degrees from 30+
              reputed universities—saving you from browsing dozens of websites.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#specializations"
                className="inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-navy-900 shadow-lg hover:bg-slate-100 transition-colors"
              >
                Explore Programmes
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-accent-600 text-white">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
              <Link
                href="/#lead-form"
                className="inline-flex items-center gap-2 rounded-xl bg-accent-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-accent-500 transition-colors"
              >
                Free Academic Counselling
              </Link>
            </div>
          </div>

          {/* Bottom-Right Dark Frosted Quick-Links Bar */}
          <div className="rounded-xl bg-black/55 backdrop-blur-md border border-white/15 px-5 py-3.5 shadow-xl">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-white">
              {COURSE_NAV_ITEMS.map((course) => (
                <Link
                  key={course.slug}
                  href={course.href}
                  className="hover:text-violet-300 transition-colors whitespace-nowrap"
                >
                  MBA {course.shortTitle}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
