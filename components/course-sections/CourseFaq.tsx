"use client";

import { useState, useId } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faqs";
import { Reveal } from "@/components/shared/MotionPrimitives";

interface CourseFaqProps {
  specialization: string;
  faqs: FaqItem[];
}

export function CourseFaq({ specialization, faqs }: CourseFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-14 sm:py-18 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
              Frequently Asked Questions — Online MBA in {specialization}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Clear answers on degree validity, fees, exams, and admissions.
            </p>
          </div>
        </Reveal>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `${baseId}-panel-${idx}`;
            return (
              <div
                key={faq.question}
                className="rounded-2xl border border-cream-200 bg-cream-50/40 overflow-hidden"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-navy-900 hover:bg-cream-100/60 transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-accent-600" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  hidden={!isOpen}
                  className="px-5 pb-4 text-sm leading-relaxed text-slate-600 border-t border-cream-200/70 pt-3 bg-white"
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
