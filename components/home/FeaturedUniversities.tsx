import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { UNIVERSITIES } from "@/data/universities";
import { Reveal } from "@/components/shared/MotionPrimitives";

export function FeaturedUniversities() {
  return (
    <section className="py-16 sm:py-20 bg-cream-100/60 border-y border-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
              Featured Online MBA Universities
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Explore India&apos;s leading UGC-entitled institutions offering
              flexible online MBA degrees.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {UNIVERSITIES.map((uni, idx) => (
            <Reveal key={uni.id} delay={idx * 0.08}>
              <div className="h-full rounded-2xl bg-white border border-cream-200 p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <Image
                      src={uni.logo}
                      alt={uni.name}
                      width={160}
                      height={48}
                      className="h-12 w-auto"
                    />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-navy-900">
                    {uni.name}
                  </h3>
                  <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
                    {uni.location} · {uni.duration}
                  </div>
                  <div className="mt-4 rounded-xl bg-cream-50 p-3.5 border border-cream-200">
                    <div className="text-xs text-slate-500">Indicative Total Fees</div>
                    <div className="text-sm font-bold text-navy-900 mt-0.5">
                      {uni.totalFees}
                    </div>
                    <div className="text-xs font-semibold text-accent-600 mt-1">
                      EMI from {uni.emiStarting}
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-cream-200">
                  <Link
                    href="/online-mba/finance"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-accent-600 transition-colors"
                  >
                    Compare Courses &amp; Fees
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
