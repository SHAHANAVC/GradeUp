import { Users } from "lucide-react";
import type { PersonaCard } from "@/data/courses";
import { Reveal } from "@/components/shared/MotionPrimitives";

interface WhoShouldChooseProps {
  specialization: string;
  personas: PersonaCard[];
}

export function WhoShouldChoose({
  specialization,
  personas,
}: WhoShouldChooseProps) {
  return (
    <section className="py-14 sm:py-18 bg-cream-100/60 border-y border-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
              Who Should Choose an Online MBA in {specialization}?
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Designed for ambitious learners who want top-tier management
              credentials without stepping away from their careers.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {personas.map((persona, idx) => (
            <Reveal key={persona.title} delay={idx * 0.06}>
              <div className="h-full rounded-2xl bg-white border border-cream-200 p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-white mb-4">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-lg font-bold text-navy-900">
                    {persona.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {persona.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-cream-200 text-xs font-semibold text-accent-600">
                  {persona.highlight}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
