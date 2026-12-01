import { Layers } from "lucide-react";
import type { MarketingCourseType } from "@/data/courses";
import { Reveal } from "@/components/shared/MotionPrimitives";

interface MarketingCourseTypesProps {
  courseTypes: MarketingCourseType[];
}

export function MarketingCourseTypes({
  courseTypes,
}: MarketingCourseTypesProps) {
  return (
    <section className="py-14 sm:py-18 bg-cream-50 border-t border-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-600 mb-2">
              Marketing Formats
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
              Course Types in Marketing with MBA
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Compare different MBA and postgraduate marketing formats to pick
              the track that matches your experience level.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {courseTypes.map((type, idx) => (
            <Reveal key={type.title} delay={idx * 0.08}>
              <div className="h-full rounded-2xl bg-white border border-cream-200 p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                      <Layers className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-white">
                      {type.duration}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-navy-900">
                    {type.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {type.focus}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-cream-200 text-xs font-medium text-slate-700">
                  <span className="font-semibold text-navy-900">Ideal for: </span>
                  {type.idealFor}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
