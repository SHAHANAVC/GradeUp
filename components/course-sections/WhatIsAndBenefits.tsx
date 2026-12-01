import { Sparkles } from "lucide-react";
import type { CourseData } from "@/data/courses";
import { Reveal } from "@/components/shared/MotionPrimitives";

interface WhatIsAndBenefitsProps {
  data: CourseData["whatIs"];
}

export function WhatIsAndBenefits({ data }: WhatIsAndBenefitsProps) {
  return (
    <section className="py-14 sm:py-18 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
              {data.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
              {data.overview}
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {data.benefits.map((benefit, idx) => (
            <Reveal key={benefit.title} delay={idx * 0.07}>
              <div className="h-full rounded-2xl border border-cream-200 bg-cream-50/50 p-6 hover:bg-cream-50 transition-colors">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <Sparkles
                    className="h-5 w-5 text-accent-600 shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="font-serif text-lg font-bold text-navy-900">
                    {benefit.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">
                  {benefit.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
