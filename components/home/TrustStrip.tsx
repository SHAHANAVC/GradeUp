"use client";

import Image from "next/image";
import { UNIVERSITIES } from "@/data/universities";
import { AnimatedCounter } from "@/components/shared/MotionPrimitives";

const METRICS = [
  { target: 5, suffix: "+ Years", label: "Counselling Experience" },
  { target: 30, suffix: "+", label: "Partner Universities" },
  { target: 100, suffix: "%", label: "Free Academic Advice" },
  { target: 2, suffix: " Offices", label: "Kozhikode & Dubai" },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Partner Universities and Key Metrics"
      className="bg-white py-10 border-b border-cream-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col xl:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center xl:items-start gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Featured Partner Universities (30+ Tie-Ups Across India)
            </span>
            <div className="flex flex-wrap items-center justify-center xl:justify-start gap-3.5">
              {UNIVERSITIES.map((uni) => (
                <div
                  key={uni.id}
                  className="transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Image
                    src={uni.logo}
                    alt={uni.name}
                    width={155}
                    height={42}
                    className="h-10 w-auto"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full xl:w-auto border-t xl:border-t-0 xl:border-l border-cream-200 pt-6 xl:pt-0 xl:pl-8">
            {METRICS.map((m) => (
              <div key={m.label} className="text-center xl:text-left">
                <div className="font-serif text-xl sm:text-2xl font-bold text-navy-900">
                  <AnimatedCounter target={m.target} suffix={m.suffix} />
                </div>
                <div className="text-[11px] font-medium text-slate-500">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
