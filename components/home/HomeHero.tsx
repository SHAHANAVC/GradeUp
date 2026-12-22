import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { COURSE_NAV_ITEMS } from "@/lib/constants";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-[#0c4432] py-12 sm:py-16 lg:py-20">
      {/* Full-Bleed Emerald-Tinted Banner Background */}
      <Image
        src="/images/hero-banner.jpg"
        alt="GradeUp Online Degree Consultants in India and UAE"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#06291e]/88 via-[#0e4d37]/76 to-[#167950]/62"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-4 py-1.5 text-xs font-semibold text-white mb-5">
              <ShieldCheck
                className="h-4 w-4 text-emerald-300"
                aria-hidden="true"
              />
              Smart People Don&apos;t Quit. They Upgrade. · Kozhikode &amp; Dubai
            </span>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight text-white leading-[1.12]">
              Online Degree Consultants in India –{" "}
              <span className="text-emerald-200">
                Your Guide to Recognized Online Degrees
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-emerald-50/95">
              Your guide to UGC-entitled Online MBA, UG &amp; PG degrees from
              30+ reputed universities—with 5+ years of unbiased admissions
              counselling.
            </p>

            <div className="mt-3 text-xs sm:text-sm font-medium text-emerald-100/90">
              Online UG &amp; PG Programs · Recognised Universities · 100% Online
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#specializations"
                className="inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-navy-900 shadow-lg hover:bg-emerald-50 transition-colors"
              >
                Explore Programmes
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-navy-900 text-white">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
              <Link
                href="/#lead-form"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-navy-800 transition-colors"
              >
                Free Academic Counselling
              </Link>
            </div>

            {/* Frosted Quick-Links Strip */}
            <div className="mt-8 inline-block rounded-xl bg-navy-900/45 backdrop-blur-md border border-white/20 px-4 py-3">
              <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-xs sm:text-sm font-medium text-white">
                {COURSE_NAV_ITEMS.map((course) => (
                  <Link
                    key={course.slug}
                    href={course.href}
                    className="hover:text-emerald-200 transition-colors whitespace-nowrap"
                  >
                    MBA {course.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Graduation Ceremony Image */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-md">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-navy-900/50 rotate-2 shadow-2xl"
              />
              <div className="relative overflow-hidden rounded-3xl border-2 border-white/35 bg-navy-900 shadow-2xl">
                <Image
                  src="/images/hero-graduation.jpg"
                  alt="Graduates celebrating their degree achievement with GradeUp"
                  width={600}
                  height={720}
                  priority
                  className="h-[340px] sm:h-[400px] lg:h-[430px] w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
