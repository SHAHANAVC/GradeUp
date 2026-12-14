"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Download } from "lucide-react";
import { UNIVERSITIES } from "@/data/universities";
import { HoverLift, Reveal } from "@/components/shared/MotionPrimitives";
import { EnquiryModal } from "@/components/shared/EnquiryModal";

const BUDGET_FILTERS = [
  { id: "all", label: "All Universities (5)" },
  { id: "budget", label: "Under ₹1.6L" },
  { id: "premium", label: "₹1.6L – ₹2.6L" },
] as const;

type BudgetFilter = (typeof BUDGET_FILTERS)[number]["id"];

const UNIVERSITY_COST_NUM: Record<string, number> = {
  amrita: 259500,
  muj: 223500,
  smu: 159500,
  gla: 136500,
  yenepoya: 89500,
};

const MORE_ACADEMIC_PARTNERS = [
  "IGNOU",
  "Manipal Academy of Higher Education (MAHE)",
  "Jain University",
  "SRM University",
  "Jamia Hamdard",
  "Jamia Millia Islamia",
  "Rabindranath Tagore University",
  "Subharti University",
  "Mangalayatan University",
  "Mizoram University",
  "Srinivas University",
  "NIOS",
  "BOSSE (Board of Open Schooling & Skill Education)",
  "Andhra University",
  "Shobhit University",
  "MATS University",
  "NIILM University",
  "Sikkim University",
];

export function FeaturedUniversities() {
  const [filter, setFilter] = useState<BudgetFilter>("all");
  const [modalUni, setModalUni] = useState<string | null>(null);

  const filteredUniversities = UNIVERSITIES.filter((uni) => {
    const cost = UNIVERSITY_COST_NUM[uni.id] ?? 0;
    if (filter === "budget") return cost <= 160000;
    if (filter === "premium") return cost > 160000;
    return true;
  });

  return (
    <section className="py-16 sm:py-20 bg-cream-100/60 border-y border-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
                Top Partner Universities in India
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                Filter by total MBA budget to compare UGC-entitled and
                NAAC-accredited institutions.
              </p>
            </div>

            {/* Interactive Budget Filter Pills */}
            <div className="inline-flex flex-wrap rounded-2xl bg-white border border-cream-200 p-1.5 shadow-xs self-start">
              {BUDGET_FILTERS.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    className={`relative rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? "text-white"
                        : "text-slate-600 hover:text-navy-900"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="home-budget-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-xl bg-navy-900"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredUniversities.map((uni) => (
            <HoverLift key={uni.id} className="h-full">
              <article className="h-full overflow-hidden rounded-2xl bg-white border border-cream-200 shadow-xs hover:shadow-xl transition-shadow flex flex-col justify-between">
                <div>
                  {/* Campus Photo */}
                  <div className="relative h-44 w-full bg-cream-100 overflow-hidden">
                    <Image
                      src={uni.campusImage}
                      alt={`${uni.name} campus`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  <div className="p-6">
                    <div className="mb-3">
                      <Image
                        src={uni.logo}
                        alt={`${uni.name} logo`}
                        width={165}
                        height={44}
                        className="h-10 w-auto"
                      />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-navy-900">
                      {uni.name}
                    </h3>
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin
                        className="h-3.5 w-3.5 text-accent-600"
                        aria-hidden="true"
                      />
                      {uni.location} · {uni.duration}
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                      {uni.summary}
                    </p>
                    <div className="mt-4 rounded-xl bg-cream-50 p-3.5 border border-cream-200">
                      <div className="text-xs text-slate-500">
                        Total Course Cost (Online MBA)
                      </div>
                      <div className="text-sm font-bold text-navy-900 mt-0.5">
                        {uni.totalFees}
                      </div>
                      <div className="text-xs font-semibold text-accent-600 mt-1">
                        EMI Options Available
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-cream-200 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setModalUni(uni.name)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-accent-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-accent-500 transition-colors cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Brochure
                  </button>
                  <Link
                    href="/online-mba/finance"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-accent-600 transition-colors"
                  >
                    Compare Fees
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </HoverLift>
          ))}
        </div>

        {/* Additional Academic Partners Network (from Brochure) */}
        <Reveal delay={0.1}>
          <div className="mt-12 rounded-2xl bg-white border border-cream-200 p-6 sm:p-7 shadow-xs">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-navy-900 mb-3">
              More Academic Partners in Our 30+ University &amp; Board Network
            </h3>
            <div className="flex flex-wrap gap-2">
              {MORE_ACADEMIC_PARTNERS.map((partner) => (
                <span
                  key={partner}
                  className="rounded-full bg-cream-50 border border-cream-200 px-3.5 py-1.5 text-xs font-medium text-slate-700"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <EnquiryModal
        open={Boolean(modalUni)}
        onClose={() => setModalUni(null)}
        source={`Home University Card: ${modalUni || ""}`}
        institution={modalUni || ""}
      />
    </section>
  );
}
