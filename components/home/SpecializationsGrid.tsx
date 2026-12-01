import Link from "next/link";
import { ArrowUpRight, TrendingUp, Truck, Users, Megaphone } from "lucide-react";
import { COURSE_NAV_ITEMS } from "@/lib/constants";
import { Reveal } from "@/components/shared/MotionPrimitives";

const COURSE_ICONS = {
  finance: TrendingUp,
  "logistics-and-supply-chain": Truck,
  hr: Users,
  marketing: Megaphone,
} as const;

const COURSE_TAGS: Record<string, string> = {
  finance: "Corporate Finance & Valuation",
  "logistics-and-supply-chain": "Operations & Global Trade",
  hr: "HRBP & People Analytics",
  marketing: "Brand & Growth Strategy",
};

export function SpecializationsGrid() {
  return (
    <section
      id="specializations"
      className="py-16 sm:py-20 bg-cream-50/70 border-b border-cream-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-600 mb-2">
                4 High-Growth Tracks
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
                Explore Our Online MBA Specializations
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-slate-600">
              Compare syllabus, eligibility, career roles, and university fees
              tailored to your target domain.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {COURSE_NAV_ITEMS.map((course, idx) => {
            const Icon =
              COURSE_ICONS[course.slug as keyof typeof COURSE_ICONS] ||
              TrendingUp;
            return (
              <Reveal key={course.slug} delay={idx * 0.06}>
                <Link
                  href={course.href}
                  className="group block h-full rounded-2xl bg-white border border-cream-200 p-7 shadow-xs hover:shadow-xl hover:border-accent-500/50 transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cream-100 text-accent-600 group-hover:bg-accent-600 group-hover:text-white transition-colors">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-cream-100 px-3 py-1 text-xs font-semibold text-navy-900">
                      {COURSE_TAGS[course.slug]}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-bold text-navy-900 group-hover:text-accent-600 transition-colors">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {course.description}
                  </p>

                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600">
                    Compare Universities &amp; Fees
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
