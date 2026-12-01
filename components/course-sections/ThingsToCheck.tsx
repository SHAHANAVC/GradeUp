import { CheckCircle2 } from "lucide-react";
import type { CourseData } from "@/data/courses";
import { Reveal } from "@/components/shared/MotionPrimitives";

interface ThingsToCheckProps {
  items: CourseData["thingsToCheck"];
}

export function ThingsToCheck({ items }: ThingsToCheckProps) {
  return (
    <section className="py-14 sm:py-18 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
              7 Things to Check Before Choosing an Online MBA University
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Use this verification checklist to protect your investment and
              ensure your degree carries full employer value.
            </p>
          </div>
        </Reveal>

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <li key={item.title}>
              <Reveal delay={idx * 0.05} className="h-full">
                <div className="h-full flex items-start gap-3.5 rounded-2xl border border-cream-200 bg-cream-50/40 p-5">
                  <CheckCircle2
                    className="h-5 w-5 text-accent-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-semibold text-navy-900 text-sm sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
