"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import {
  GraduationCap,
  Percent,
  FileCheck2,
  Briefcase,
  Clock,
  FolderCheck,
} from "lucide-react";
import type { CourseData } from "@/data/courses";
import { Reveal } from "@/components/shared/MotionPrimitives";

interface EligibilityCriteriaProps {
  specialization: string;
  items: CourseData["eligibility"];
}

const ICONS = [
  GraduationCap,
  Percent,
  FileCheck2,
  Briefcase,
  Clock,
  FolderCheck,
];

export function EligibilityCriteria({
  specialization,
  items,
}: EligibilityCriteriaProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 82%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section className="py-12 sm:py-14 bg-white overflow-hidden">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block rounded-full bg-accent-50 border border-accent-500/25 px-3.5 py-1 text-xs font-semibold text-accent-600 mb-2.5">
              Admission Requirements
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
              Eligibility Criteria for Online MBA in {specialization}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Standard admission requirements across our 30+ UGC-entitled
              partner universities.
            </p>
          </div>
        </Reveal>

        {/* Compact Responsive Timeline: Left Spine on Mobile, Tight Overlapping Zigzag on Desktop */}
        <div
          ref={timelineRef}
          className="relative mt-9 pl-10 lg:pl-0"
        >
          {/* Background Track Line */}
          <div
            aria-hidden="true"
            className="absolute left-4 lg:left-1/2 lg:-translate-x-1/2 top-2 bottom-2 w-0.5 rounded-full bg-cream-200"
          />

          {/* Scroll-Animated Glowing Emerald Progress Line */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleY: smoothProgress }}
              className="absolute left-4 lg:left-1/2 lg:-translate-x-1/2 top-2 bottom-2 w-0.5 origin-top rounded-full bg-gradient-to-b from-accent-600 via-accent-500 to-emerald-400 shadow-[0_0_12px_rgba(43,182,115,0.65)]"
            />
          )}

          <ol className="space-y-4 lg:space-y-0">
            {items.map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              const num = String(idx + 1).padStart(2, "0");
              const isLeft = idx % 2 === 0;

              return (
                <li
                  key={item.title}
                  className={`relative lg:grid lg:grid-cols-2 lg:gap-10 lg:items-center ${
                    idx > 0 ? "lg:-mt-6" : ""
                  }`}
                >
                  {/* Glowing Circular Node */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-10 top-5 lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 z-10 flex h-8 w-8 lg:h-9 lg:w-9 items-center justify-center rounded-full bg-navy-900 border-2 border-accent-500 text-accent-500 shadow-[0_0_14px_rgba(43,182,115,0.45)]"
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  {/* Subtle Horizontal Connector Tick on Desktop */}
                  <div
                    aria-hidden="true"
                    className={`hidden lg:block absolute top-1/2 -translate-y-1/2 h-0.5 w-5 bg-accent-500/45 ${
                      isLeft ? "right-1/2 mr-4.5" : "left-1/2 ml-4.5"
                    }`}
                  />

                  {/* Compact Navy Card */}
                  <div
                    className={
                      isLeft
                        ? "lg:col-start-1"
                        : "lg:col-start-2"
                    }
                  >
                    <Reveal delay={idx * 0.04}>
                      <motion.div
                        whileHover={
                          prefersReducedMotion ? undefined : { y: -3 }
                        }
                        transition={{ duration: 0.18 }}
                        className="group rounded-2xl bg-navy-900 border border-navy-800 hover:border-accent-500/75 p-4 sm:p-5 shadow-md hover:shadow-[0_14px_30px_rgba(18,40,71,0.22)] transition-all"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-600/15 border border-accent-500/35 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-500">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
                            Criteria {num}
                          </span>
                          <span className="font-serif text-sm font-bold text-white/25 group-hover:text-accent-500/70 transition-colors">
                            {num}
                          </span>
                        </div>

                        <h3 className="font-serif text-base sm:text-lg font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-300">
                          {item.detail}
                        </p>
                      </motion.div>
                    </Reveal>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
