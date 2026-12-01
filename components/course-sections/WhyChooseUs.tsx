import { ShieldCheck } from "lucide-react";
import type { CourseData } from "@/data/courses";
import { Reveal } from "@/components/shared/MotionPrimitives";

interface WhyChooseUsProps {
  items: CourseData["whyChooseUs"];
}

export function WhyChooseUs({ items }: WhyChooseUsProps) {
  return (
    <section className="py-14 sm:py-18 bg-navy-900 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Why Choose GradeUp for Your Online MBA Admission
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-300">
              Transparent guidance, verified university credentials, and
              end-to-end application support—at zero cost to students.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.06}>
              <div className="h-full rounded-2xl bg-slate-800/70 border border-slate-700/80 p-6">
                <ShieldCheck
                  className="h-6 w-6 text-accent-500 mb-3"
                  aria-hidden="true"
                />
                <h3 className="font-serif text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
