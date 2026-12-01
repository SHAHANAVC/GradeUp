import { Target, Eye, Compass } from "lucide-react";
import { Reveal } from "@/components/shared/MotionPrimitives";

export function WhoWeAreMission() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-600 mb-3">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Who We Are
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
                An Independent Counselling Desk Built for Career Outcomes
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                Headquartered in Bengaluru, GradeUp is a specialized higher
                education advisory focused exclusively on UGC-entitled Online
                MBA programs. Our counsellors combine university accreditation
                expertise with real industry career mapping.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Reveal delay={0.05}>
              <div className="h-full rounded-2xl border border-cream-200 bg-cream-50/70 p-7">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white mb-4">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-2xl font-bold text-navy-900">
                  Our Mission
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  To empower every Indian learner with honest, zero-cost
                  admissions guidance—ensuring they pick accredited online MBA
                  programs that genuinely accelerate their career and ROI.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl border border-cream-200 bg-cream-50/70 p-7">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-600 text-white mb-4">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-2xl font-bold text-navy-900">
                  Our Vision
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  To become India&apos;s most trusted online postgraduate
                  counselling platform where clarity, statutory compliance, and
                  student success come before everything else.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
