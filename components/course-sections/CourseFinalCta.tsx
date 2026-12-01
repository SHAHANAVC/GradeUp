"use client";

import { MessageCircle, CheckCircle2 } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";
import { LeadForm } from "@/components/shared/LeadForm";
import { Reveal } from "@/components/shared/MotionPrimitives";

interface CourseFinalCtaProps {
  specialization: string;
}

export function CourseFinalCta({ specialization }: CourseFinalCtaProps) {
  return (
    <section className="py-14 sm:py-18 bg-gradient-to-br from-cream-100 via-cream-200/60 to-accent-50 border-t border-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-block rounded-full bg-white border border-cream-200 px-3.5 py-1 text-xs font-semibold text-accent-600 mb-3">
                Free Admissions Counselling
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
                Ready to Start Your Online MBA in {specialization}?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                Get a personalized university shortlist, semester-wise fee
                sheet, and scholarship guidance from a senior GradeUp
                counsellor—100% free.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                {[
                  "Compare Manipal University Jaipur, MAHE & Sikkim Manipal",
                  "Check zero-cost EMI & semester-wise payment plans",
                  "Guided document verification & fast-track admission",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-emerald-600 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <a
                  href={getWhatsAppUrl(
                    `Hi GradeUp, I want to enquire about the Online MBA in ${specialization}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <LeadForm
              source={`Course: Online MBA in ${specialization}`}
              heading="Advance Your Career"
              subheading={`Compare ${specialization} fees, syllabus & scholarships across top universities.`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
