"use client";

import { useState } from "react";
import { Award } from "lucide-react";
import { UNIVERSITIES } from "@/data/universities";
import { Reveal } from "@/components/shared/MotionPrimitives";

export function RankingsAccreditations() {
  const [activeId, setActiveId] = useState(UNIVERSITIES[0].id);
  const activeUni =
    UNIVERSITIES.find((u) => u.id === activeId) || UNIVERSITIES[0];

  return (
    <section className="py-14 sm:py-18 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
              Rankings &amp; Accreditations of Our Online Universities
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Select a partner university to inspect its statutory recognitions,
              ranking frameworks, and quality accreditations.
            </p>
          </div>

          {/* Pill Tabs */}
          <div
            role="tablist"
            aria-label="Partner Universities"
            className="mt-6 flex flex-wrap gap-2.5"
          >
            {UNIVERSITIES.map((uni) => {
              const isSelected = uni.id === activeId;
              return (
                <button
                  key={uni.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(uni.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-navy-900 text-white shadow-sm"
                      : "bg-cream-100 text-slate-700 hover:bg-cream-200"
                  }`}
                >
                  {uni.name}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Horizontally Scrollable Snap Badge Cards */}
        <div
          role="region"
          aria-label={`${activeUni.name} accreditations`}
          tabIndex={0}
          className="mt-8 flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory subtle-scrollbar"
        >
          {activeUni.accreditations.map((badge) => (
            <div
              key={badge.id}
              className="flex-none w-[260px] sm:w-[280px] snap-start rounded-2xl border border-cream-200 bg-cream-50/70 p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-cream-200 text-accent-600">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-navy-900 px-3 py-1 text-[11px] font-semibold text-white">
                    {badge.ribbon}
                  </span>
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-accent-600">
                  {badge.body}
                </div>
                <h3 className="mt-1 font-serif text-lg font-bold text-navy-900">
                  {badge.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {badge.caption}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-cream-200 text-[11px] font-medium text-slate-500">
                {activeUni.shortName}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
