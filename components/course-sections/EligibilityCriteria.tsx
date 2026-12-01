import { GraduationCap, Percent, Briefcase, FileCheck2 } from "lucide-react";
import type { CourseData } from "@/data/courses";
import { Reveal } from "@/components/shared/MotionPrimitives";

interface EligibilityCriteriaProps {
  specialization: string;
  items: CourseData["eligibility"];
}

const ICONS = [GraduationCap, Percent, Briefcase, FileCheck2];

export function EligibilityCriteria({
  specialization,
  items,
}: EligibilityCriteriaProps) {
  return (
    <section className="py-14 sm:py-18 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
              Eligibility Criteria for Online MBA in {specialization}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Review the standard admission requirements across UGC-entitled
              partner universities.
            </p>
          </div>
        </Reveal>

        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <li key={item.title}>
                <Reveal delay={idx * 0.06} className="h-full">
                  <div className="h-full rounded-2xl border border-cream-200 bg-cream-50/60 p-6">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-50 text-accent-600 mb-4">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
