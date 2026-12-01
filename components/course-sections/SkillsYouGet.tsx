import { Sparkle } from "lucide-react";
import type { CourseData } from "@/data/courses";
import { Reveal } from "@/components/shared/MotionPrimitives";

interface SkillsYouGetProps {
  specialization: string;
  skills: CourseData["skills"];
}

export function SkillsYouGet({ specialization, skills }: SkillsYouGetProps) {
  return (
    <section className="py-14 sm:py-18 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
              Skills You Get in Online MBA in {specialization}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Graduate with job-ready analytical, strategic, and leadership
              capabilities valued by top recruiters.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, idx) => (
            <Reveal key={skill.name} delay={idx * 0.04}>
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-cream-200 bg-cream-50/70 px-4 py-3.5">
                <div className="flex items-center gap-2.5">
                  <Sparkle
                    className="h-4 w-4 text-accent-600 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold text-navy-900">
                    {skill.name}
                  </span>
                </div>
                <span className="rounded-full bg-white border border-cream-200 px-2.5 py-0.5 text-[11px] font-medium text-slate-500 shrink-0">
                  {skill.category}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
