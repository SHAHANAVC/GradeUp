"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Compass, ArrowRight, Sparkles, RotateCcw } from "lucide-react";
import { Reveal } from "@/components/shared/MotionPrimitives";
import { EnquiryModal } from "@/components/shared/EnquiryModal";

const GOALS = [
  { id: "finance", label: "Finance, Banking & FinTech", href: "/online-mba/finance", track: "Online MBA in Finance" },
  { id: "marketing", label: "Brand, Digital & Sales", href: "/online-mba/marketing", track: "Online MBA in Marketing" },
  { id: "hr", label: "People Management & HR", href: "/online-mba/hr", track: "Online MBA in HR" },
  { id: "logistics", label: "Operations & Supply Chain", href: "/online-mba/logistics-and-supply-chain", track: "Online MBA in Logistics & Supply Chain" },
] as const;

const BUDGETS = [
  { id: "affordable", label: "Under ₹1.4L", uni: "Yenepoya (Deemed to be University)", fee: "INR 89,500 – 1,36,500" },
  { id: "balanced", label: "₹1.4L – ₹2.25L", uni: "Sikkim Manipal University", fee: "INR 1,59,500 – 2,23,500" },
  { id: "premier", label: "₹2.25L – ₹2.65L", uni: "Amrita Vishwa Vidyapeetham", fee: "INR 2,59,500 – 2,63,500" },
] as const;

export function ProgramFinder() {
  const [goalId, setGoalId] = useState<string>("finance");
  const [budgetId, setBudgetId] = useState<string>("balanced");
  const [modalOpen, setModalOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const selectedGoal = GOALS.find((g) => g.id === goalId) || GOALS[0];
  const selectedBudget = BUDGETS.find((b) => b.id === budgetId) || BUDGETS[1];

  return (
    <section className="py-14 sm:py-16 bg-white border-b border-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 p-6 sm:p-10 text-white shadow-xl">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-600/20 border border-accent-500/40 px-3.5 py-1 text-xs font-semibold text-accent-500 mb-3">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    Interactive Course Matcher
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                    Find Your Best-Fit Online MBA in 10 Seconds
                  </h2>
                </div>

                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2.5">
                    1. Choose Your Target Career Area
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {GOALS.map((g) => {
                      const active = goalId === g.id;
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setGoalId(g.id)}
                          className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                            active
                              ? "bg-accent-600 text-white shadow-sm"
                              : "bg-white/10 text-slate-200 hover:bg-white/20"
                          }`}
                        >
                          {g.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2.5">
                    2. Select Your Total Course Budget
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {BUDGETS.map((b) => {
                      const active = budgetId === b.id;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setBudgetId(b.id)}
                          className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                            active
                              ? "bg-white text-navy-900 shadow-sm"
                              : "bg-white/10 text-slate-200 hover:bg-white/20"
                          }`}
                        >
                          {b.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Live Recommendation Card */}
              <div className="lg:col-span-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${goalId}-${budgetId}`}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, scale: 0.98 }
                    }
                    transition={{ duration: 0.2 }}
                    className="rounded-2xl bg-white text-navy-900 p-6 shadow-lg"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent-600">
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                        Recommended Match
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setGoalId("finance");
                          setBudgetId("balanced");
                        }}
                        aria-label="Reset matcher"
                        className="text-slate-400 hover:text-navy-900 cursor-pointer"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-navy-900">
                      {selectedGoal.track}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-slate-600">
                      Top Match: {selectedBudget.uni}
                    </p>
                    <div className="mt-3 rounded-xl bg-cream-50 border border-cream-200 px-3.5 py-2.5 text-xs">
                      <span className="text-slate-500">Indicative Total Cost: </span>
                      <span className="font-bold text-navy-900">
                        {selectedBudget.fee}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
                      <button
                        type="button"
                        onClick={() => setModalOpen(true)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-accent-500 transition-colors cursor-pointer"
                      >
                        Get Brochure &amp; Fee Sheet
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <Link
                        href={selectedGoal.href}
                        className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-navy-900 hover:bg-cream-50 transition-colors"
                      >
                        View Course
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <EnquiryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        source={`Program Matcher: ${selectedGoal.track}`}
        institution={selectedBudget.uni}
        title="Get Your Matched Course Brochure"
      />
    </section>
  );
}
