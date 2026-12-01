import type { CourseStep } from "@/data/courses";
import { Reveal } from "@/components/shared/MotionPrimitives";

interface ApproachProcessProps {
  steps: CourseStep[];
}

export function ApproachProcess({ steps }: ApproachProcessProps) {
  return (
    <section className="py-14 sm:py-18 bg-cream-100/70 border-y border-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
              Our Approach and Admissions Process
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              A structured 4-step counselling journey from shortlisting to your
              first live online class.
            </p>
          </div>
        </Reveal>

        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <li key={step.stepNumber} className="relative">
              <Reveal delay={idx * 0.08} className="h-full">
                <div className="h-full rounded-2xl bg-white border border-cream-200 p-6 shadow-xs">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 font-serif text-sm font-bold text-white mb-4">
                    {step.stepNumber}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-navy-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
