"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";
import { Reveal } from "@/components/shared/MotionPrimitives";

interface TestimonialsCarouselProps {
  testimonials: Testimonial[];
}

export function TestimonialsCarousel({
  testimonials,
}: TestimonialsCarouselProps) {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  if (total === 0) return null;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  const visibleItems = [
    testimonials[index],
    ...(total > 1 ? [testimonials[(index + 1) % total]] : []),
    ...(total > 2 ? [testimonials[(index + 2) % total]] : []),
  ];

  return (
    <section
      aria-label="Student Testimonials"
      className="py-14 sm:py-18 bg-cream-50 border-y border-cream-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
                What Learners Say About GradeUp Counselling
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Illustrative student stories from professionals across India.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-navy-900 hover:bg-cream-100 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-navy-900 hover:bg-cream-100 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              className="rounded-2xl bg-white border border-cream-200 p-6 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <Quote
                    className="h-6 w-6 text-accent-500/70"
                    aria-hidden="true"
                  />
                  <div className="flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-slate-700">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-cream-200">
                <div className="font-semibold text-sm text-navy-900">
                  {item.name}
                </div>
                <div className="text-xs text-slate-500">{item.role}</div>
                <div className="mt-1 text-xs font-medium text-accent-600">
                  {item.university}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
