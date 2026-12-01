import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { UNIVERSITIES } from "@/data/universities";
import { Reveal } from "@/components/shared/MotionPrimitives";

export function AboutPartnersCta() {
  return (
    <>
      <section className="py-14 bg-cream-50 border-y border-cream-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
              Our Partner Universities
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-xl mx-auto">
              We guide students exclusively toward accredited, UGC-entitled
              Online MBA institutions.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
              {UNIVERSITIES.map((uni) => (
                <div
                  key={uni.id}
                  className="rounded-2xl bg-white border border-cream-200 px-6 py-4 shadow-xs"
                >
                  <Image
                    src={uni.logo}
                    alt={uni.name}
                    width={170}
                    height={50}
                    className="h-12 w-auto"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-navy-900 text-white text-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              Have Questions About Your MBA Eligibility or Fees?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              Book a free 15-minute consultation with our Bengaluru counselling
              team today.
            </p>
            <div className="mt-7">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-accent-600 px-7 py-3.5 text-sm font-semibold text-white hover:bg-accent-500 transition-colors"
              >
                Contact GradeUp
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
