"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  TrendingUp,
  Truck,
  Users,
  Megaphone,
  GraduationCap,
} from "lucide-react";
import { COURSE_NAV_ITEMS } from "@/lib/constants";
import { HoverLift, Reveal } from "@/components/shared/MotionPrimitives";

const COURSE_ICONS = {
  finance: TrendingUp,
  "logistics-and-supply-chain": Truck,
  hr: Users,
  marketing: Megaphone,
} as const;

const COURSE_TAGS: Record<string, string> = {
  finance: "Corporate Finance & Markets",
  "logistics-and-supply-chain": "Supply Chain & Operations",
  hr: "People & HR Analytics",
  marketing: "Brand, Digital & Sales",
};

const UG_PROGRAMS = [
  {
    code: "Online BBA",
    tag: "3 Years · Management",
    description:
      "A strong grounding in business management, marketing, finance, and HR for 12th-pass learners as a stepping stone to an MBA.",
  },
  {
    code: "Online B.Com",
    tag: "3 Years · Commerce",
    description:
      "Accounting, taxation, auditing, and finance—a trending base for finance careers and CA, CMA, or CS.",
  },
  {
    code: "Online BCA",
    tag: "3 Years · Technology",
    description:
      "Programming, databases, web development, and computing fundamentals for tech careers.",
  },
  {
    code: "Online BA",
    tag: "3 Years · Humanities",
    description:
      "Flexible arts and humanities degrees tailored to content, administration, and public service goals.",
  },
];

const PG_OTHER_PROGRAMS = [
  {
    code: "Online M.Com",
    tag: "2 Years · Commerce",
    description:
      "Advanced accounting, finance, and taxation designed for commerce graduates.",
  },
  {
    code: "Online MCA",
    tag: "2 Years · Computing",
    description:
      "Software development and advanced computing, with specialisations such as AI and cyber security.",
  },
  {
    code: "Online MA",
    tag: "2 Years · Arts & Media",
    description:
      "Postgraduate tracks including Economics and Journalism & Mass Communication, depending on the university.",
  },
];

const TABS = [
  { id: "mba", label: "Online MBA (4 Tracks)" },
  { id: "ug", label: "Undergraduate (UG)" },
  { id: "pg", label: "Other Postgraduate (PG)" },
  { id: "school", label: "SSLC & HSE" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function SpecializationsGrid() {
  const [activeTab, setActiveTab] = useState<TabId>("mba");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="specializations"
      className="py-16 sm:py-20 bg-cream-50/70 border-b border-cream-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-600 mb-2">
                UG &amp; PG Online Programmes
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
                Explore Our Online Programmes: Find the Course That Fits You
              </h2>
            </div>

            {/* Interactive Animated Tabs */}
            <div
              role="tablist"
              aria-label="Degree Categories"
              className="inline-flex flex-wrap rounded-2xl bg-white border border-cream-200 p-1.5 shadow-xs self-start"
            >
              {TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? "text-white"
                        : "text-slate-600 hover:text-navy-900"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="home-program-tab-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-xl bg-accent-600 shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* At-a-Glance Programs We Offer Summary Strip */}
          <div className="mb-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "SSLC & HSE",
                items: "State and Board Syllabus (NIOS & BOSSE)",
                tab: "school" as TabId,
              },
              {
                title: "Undergraduate (UG)",
                items: "BBA | B.Com | BCA | BA",
                tab: "ug" as TabId,
              },
              {
                title: "Postgraduate (PG)",
                items: "MBA | M.Com | MCA | MA",
                tab: "pg" as TabId,
              },
              {
                title: "Specialisations Include",
                items:
                  "Marketing | Finance | HR | IT | Logistics | Data | Journalism | Business",
                tab: "mba" as TabId,
              },
            ].map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => setActiveTab(card.tab)}
                className="text-left rounded-2xl bg-white border border-cream-200 p-4 shadow-xs hover:border-accent-500/60 hover:shadow-md transition-all cursor-pointer"
              >
                <div className="inline-block rounded-md bg-accent-50 px-2.5 py-0.5 text-[11px] font-bold text-accent-600 mb-1.5">
                  {card.title}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-navy-900 leading-snug">
                  {card.items}
                </div>
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          {activeTab === "mba" && (
            <motion.div
              key="mba"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {COURSE_NAV_ITEMS.map((course) => {
                const Icon =
                  COURSE_ICONS[course.slug as keyof typeof COURSE_ICONS] ||
                  TrendingUp;
                return (
                  <HoverLift key={course.slug} className="h-full">
                    <Link
                      href={course.href}
                      className="group block h-full rounded-2xl bg-white border border-cream-200 p-7 shadow-xs hover:shadow-xl hover:border-accent-500/50 transition-all"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cream-100 text-accent-600 group-hover:bg-accent-600 group-hover:text-white transition-colors">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <span className="rounded-full bg-cream-100 px-3 py-1 text-xs font-semibold text-navy-900">
                          {COURSE_TAGS[course.slug]}
                        </span>
                      </div>

                      <h3 className="mt-5 font-serif text-2xl font-bold text-navy-900 group-hover:text-accent-600 transition-colors">
                        {course.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {course.description}
                      </p>

                      <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600">
                        Compare Universities &amp; Fees
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  </HoverLift>
                );
              })}
            </motion.div>
          )}

          {activeTab === "ug" && (
            <motion.div
              key="ug"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {UG_PROGRAMS.map((prog) => (
                <HoverLift key={prog.code} className="h-full">
                  <div className="h-full rounded-2xl bg-white border border-cream-200 p-6 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <GraduationCap
                          className="h-6 w-6 text-accent-600"
                          aria-hidden="true"
                        />
                        <span className="rounded-full bg-cream-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                          {prog.tag}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-navy-900">
                        {prog.code}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                        {prog.description}
                      </p>
                    </div>
                    <Link
                      href="/#lead-form"
                      className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-accent-600 hover:underline"
                    >
                      Check Fees (₹85k–₹1.71L)
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </HoverLift>
              ))}
            </motion.div>
          )}

          {activeTab === "pg" && (
            <motion.div
              key="pg"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 gap-5 md:grid-cols-3"
            >
              {PG_OTHER_PROGRAMS.map((prog) => (
                <HoverLift key={prog.code} className="h-full">
                  <div className="h-full rounded-2xl bg-white border border-cream-200 p-6 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <GraduationCap
                          className="h-6 w-6 text-accent-600"
                          aria-hidden="true"
                        />
                        <span className="rounded-full bg-cream-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                          {prog.tag}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-navy-900">
                        {prog.code}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {prog.description}
                      </p>
                    </div>
                    <Link
                      href="/#lead-form"
                      className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-accent-600 hover:underline"
                    >
                      Check Eligibility &amp; Fees
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </HoverLift>
              ))}
            </motion.div>
          )}

          {activeTab === "school" && (
            <motion.div
              key="school"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 gap-5 md:grid-cols-2"
            >
              {[
                {
                  code: "SSLC & HSE (State & Board Syllabus)",
                  tag: "Secondary & Senior Secondary",
                  description:
                    "Recognised open schooling pathways through boards such as NIOS and BOSSE (Board of Open Schooling & Skill Education) for flexible completion.",
                },
                {
                  code: "Bridge to Undergraduate Degrees",
                  tag: "Pathway to BBA / B.Com / BCA / BA",
                  description:
                    "Guided counselling from State/Board HSE completion directly into UGC-entitled online undergraduate programmes.",
                },
              ].map((prog) => (
                <HoverLift key={prog.code} className="h-full">
                  <div className="h-full rounded-2xl bg-white border border-cream-200 p-6 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <GraduationCap
                          className="h-6 w-6 text-accent-600"
                          aria-hidden="true"
                        />
                        <span className="rounded-full bg-cream-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                          {prog.tag}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-navy-900">
                        {prog.code}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {prog.description}
                      </p>
                    </div>
                    <Link
                      href="/#lead-form"
                      className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-accent-600 hover:underline"
                    >
                      Enquire About SSLC / HSE
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </HoverLift>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-6 text-xs sm:text-sm text-slate-600">
          Online MBA programs in India also offer Operations, Business
          Analytics, AI, ESG &amp; International Management depending on the
          university and intake. Tell us what you&apos;re aiming for, and
          we&apos;ll show you what&apos;s currently available.
        </p>
      </div>
    </section>
  );
}
