"use client";

import Image from "next/image";
import { Check, Download, ArrowRight } from "lucide-react";
import { UNIVERSITIES } from "@/data/universities";
import { Reveal } from "@/components/shared/MotionPrimitives";

interface UniversitiesFeesProps {
  specialization: string;
}

export function UniversitiesFees({ specialization }: UniversitiesFeesProps) {
  const scrollToForm = () => {
    const el = document.getElementById("lead-form");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="py-14 sm:py-18 bg-cream-50 border-y border-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
              Best Universities to Get an Online MBA in {specialization} Through GradeUp
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Choosing a university that meets your standard is the first step
              in your MBA journey. Compare accreditations, rankings, and full
              approximate costs below.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {UNIVERSITIES.map((uni, idx) => (
            <Reveal key={uni.id} delay={idx * 0.06}>
              <article className="h-full flex flex-col justify-between rounded-2xl bg-white border border-cream-200 p-6 shadow-xs hover:shadow-lg transition-shadow">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <Image
                      src={uni.logo}
                      alt={`${uni.name} logo`}
                      width={180}
                      height={48}
                      className="h-12 w-auto"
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

                  {/* Approximate Cost Breakdown */}
                  <div className="mt-4 rounded-xl bg-cream-50 p-3.5 border border-cream-200/80">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Approximate Costs (INR)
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

                <div className="mt-6 pt-4 border-t border-cream-200 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={scrollToForm}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-navy-900/20 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 hover:bg-cream-100 transition-colors cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download Brochure
                  </button>
                  <button
                    type="button"
                    onClick={scrollToForm}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-accent-500 transition-colors cursor-pointer"
                  >
                    Apply Now
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-5 text-xs text-slate-500">
          *Yenepoya International Finance MBA (ACCA UK accredited): Admission Fee
          INR 35,000; Tuition Year 1 INR 25,000 &amp; Year 2 INR 27,000; Total
          INR 96,500. All fees are approximate and subject to official university
          notifications.
        </p>
      </div>
    </section>
  );
}
