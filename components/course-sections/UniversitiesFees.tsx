"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Download, ArrowRight, Calculator } from "lucide-react";
import { UNIVERSITIES } from "@/data/universities";
import { HoverLift, Reveal } from "@/components/shared/MotionPrimitives";
import { EnquiryModal } from "@/components/shared/EnquiryModal";

interface UniversitiesFeesProps {
  specialization: string;
}

const TENURES = [12, 24, 36] as const;

const TOTAL_COST_MAP: Record<string, number> = {
  amrita: 259500,
  muj: 223500,
  smu: 159500,
  gla: 136500,
  yenepoya: 89500,
};

export function UniversitiesFees({ specialization }: UniversitiesFeesProps) {
  const [emiMonths, setEmiMonths] = useState<(typeof TENURES)[number]>(24);
  const [modalUni, setModalUni] = useState<string | null>(null);

  return (
    <section className="py-14 sm:py-18 bg-cream-50 border-y border-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
                Best Universities to Get an Online MBA in {specialization}{" "}
                Through GradeUp
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                Compare accreditations, full approximate costs, and interactive
                monthly EMI estimates.
              </p>
            </div>

            {/* Interactive EMI Tenure Selector */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 rounded-2xl bg-white border border-cream-200 p-2 shadow-xs self-start">
              <span className="inline-flex items-center gap-1.5 px-2.5 text-xs font-semibold text-slate-600">
                <Calculator className="h-4 w-4 text-accent-600" aria-hidden="true" />
                EMI Tenure:
              </span>
              <div className="inline-flex gap-1">
                {TENURES.map((months) => {
                  const active = emiMonths === months;
                  return (
                    <button
                      key={months}
                      type="button"
                      onClick={() => setEmiMonths(months)}
                      className={`relative rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? "text-white"
                          : "text-slate-600 hover:text-navy-900"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="course-emi-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute inset-0 rounded-xl bg-accent-600"
                        />
                      )}
                      <span className="relative z-10">{months} Mo</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {UNIVERSITIES.map((uni, idx) => {
            const baseTotal = TOTAL_COST_MAP[uni.id] ?? 150000;
            const estMonthly = Math.round(baseTotal / emiMonths);

            return (
              <Reveal key={uni.id} delay={idx * 0.05} className="h-full">
                <HoverLift className="h-full">
                  <article className="h-full overflow-hidden flex flex-col justify-between rounded-2xl bg-white border border-cream-200 shadow-xs hover:shadow-xl transition-shadow">
                    <div>
                      {/* Campus Photo */}
                      <div className="relative h-40 w-full bg-cream-100 overflow-hidden">
                        <Image
                          src={uni.campusImage}
                          alt={`${uni.name} campus`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover object-center transition-transform duration-500 hover:scale-105"
                        />
                      </div>

                      <div className="p-6">
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <Image
                            src={uni.logo}
                            alt={`${uni.name} logo`}
                            width={165}
                            height={44}
                            className="h-10 w-auto"
                          />
                          <span className="rounded-full bg-cream-100 px-3 py-1 text-[11px] font-semibold text-navy-900">
                            {uni.location}
                          </span>
                        </div>

                        <h3 className="font-serif text-xl font-bold text-navy-900">
                          {uni.name}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          {uni.summary}
                        </p>

                        {/* Approximate Cost Breakdown + Live EMI Estimate */}
                        <div className="mt-4 rounded-xl bg-cream-50 p-3.5 border border-cream-200/80">
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                              Approximate Costs (INR)
                            </span>
                            <span className="rounded-full bg-accent-50 px-2.5 py-0.5 text-[11px] font-bold text-accent-600">
                              ~₹{estMonthly.toLocaleString("en-IN")}/mo
                            </span>
                          </div>
                          <dl className="space-y-1.5 text-xs">
                            {uni.feeBreakdown.map((fee) => (
                              <div
                                key={fee.label}
                                className="flex items-center justify-between gap-2"
                              >
                                <dt className="text-slate-600">{fee.label}</dt>
                                <dd className="font-semibold text-navy-900">
                                  {fee.amount}
                                </dd>
                              </div>
                            ))}
                            <div className="pt-2 mt-2 border-t border-cream-200 flex items-center justify-between gap-2">
                              <dt className="font-bold text-navy-900">
                                Total Course Cost
                              </dt>
                              <dd className="text-sm font-bold text-accent-600 text-right">
                                {uni.totalFees}
                              </dd>
                            </div>
                          </dl>
                        </div>

                        <ul className="mt-4 space-y-2">
                          {uni.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                            >
                              <Check
                                className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-4 border-t border-cream-200 flex flex-col sm:flex-row gap-3">
                      <button
                        type="button"
                        onClick={() => setModalUni(uni.name)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 hover:bg-cream-100 transition-colors cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        Download Brochure
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalUni(uni.name)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-accent-500 transition-colors cursor-pointer"
                      >
                        Apply Now
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </HoverLift>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-5 text-xs text-slate-500">
          *Monthly EMI shown is an indicative estimate (Total Cost ÷ {emiMonths}{" "}
          months). Yenepoya International Finance MBA (ACCA UK accredited):
          Total INR 96,500. Official fee schedules &amp; EMI terms are confirmed
          at admission.
        </p>
      </div>

      <EnquiryModal
        open={Boolean(modalUni)}
        onClose={() => setModalUni(null)}
        source={`Course: ${specialization} — ${modalUni || ""}`}
        institution={modalUni || ""}
      />
    </section>
  );
}
