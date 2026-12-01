"use client";

import { useState, useId } from "react";
import { Plus, Minus } from "lucide-react";
import { HOME_FAQS } from "@/data/faqs";
import { Reveal } from "@/components/shared/MotionPrimitives";

export function HomeFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const baseId = useId();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-16 sm:py-20 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
              Common Questions About Online MBA Admissions
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Everything you need to know before speaking with a GradeUp
              counsellor.
            </p>
          </div>
        </Reveal>

        <div className="divide-y divide-cream-200 rounded-2xl border border-cream-200 bg-cream-50/40">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            const panelId = `${baseId}-home-faq-${idx}`;
            return (
              <div key={faq.question} className="px-5 sm:px-6">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm sm:text-base font-semibold text-navy-900 cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <Minus
                        className="h-4 w-4 text-accent-600 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Plus
                        className="h-4 w-4 text-slate-500 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </h3>
                <div
                  id={panelId}
                  hidden={!isOpen}
                  className="pb-5 text-sm leading-relaxed text-slate-600"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
