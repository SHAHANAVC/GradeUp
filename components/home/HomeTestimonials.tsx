import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { Reveal } from "@/components/shared/MotionPrimitives";

export function HomeTestimonials() {
  const featured = [
    TESTIMONIALS[0],
    TESTIMONIALS[3],
    TESTIMONIALS[5],
  ].filter(Boolean);

  return (
    <section className="py-16 sm:py-20 bg-cream-50 border-y border-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
              Trusted by Working Professionals Across India
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Illustrative feedback from learners who navigated their Online MBA
              admissions with GradeUp.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {featured.map((t, idx) => (
            <Reveal key={t.id} delay={idx * 0.08}>
              <article className="h-full rounded-2xl bg-white border border-cream-200 p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 mb-4" aria-label="5 out of 5 stars">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star
                        key={s}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-cream-200">
                  <div className="font-semibold text-sm text-navy-900">
                    {t.name}
                  </div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                  <div className="mt-1 text-xs font-semibold text-accent-600">
                    {t.university}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
