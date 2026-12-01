import { BriefcaseBusiness } from "lucide-react";
import type { CareerRole } from "@/data/courses";
import { Reveal } from "@/components/shared/MotionPrimitives";

interface CareerOpportunitiesProps {
  specialization: string;
  careers: CareerRole[];
}

export function CareerOpportunities({
  specialization,
  careers,
}: CareerOpportunitiesProps) {
  return (
    <section className="py-14 sm:py-18 bg-cream-50 border-y border-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
              Career Opportunities After Online MBA in {specialization}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Explore high-growth leadership roles and hiring industries open to
              graduates.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {careers.map((item, idx) => (
            <Reveal key={item.role} delay={idx * 0.07}>
              <div className="h-full rounded-2xl bg-white border border-cream-200 p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-xl font-bold text-navy-900">
                      {item.role}
                    </h3>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent-50 text-accent-600 shrink-0">
                      <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="mt-2 inline-block rounded-lg bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                    Indicative CTC: {item.salaryRange}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-cream-200 flex flex-wrap gap-2">
                  {item.sectors.map((sector) => (
                    <span
                      key={sector}
                      className="rounded-full bg-cream-100 px-3 py-1 text-xs font-medium text-navy-900"
                    >
                      {sector}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
