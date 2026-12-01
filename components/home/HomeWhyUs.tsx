import { ShieldCheck, BadgeIndianRupee, Clock, Headphones } from "lucide-react";
import { Reveal } from "@/components/shared/MotionPrimitives";

const REASONS = [
  {
    icon: ShieldCheck,
    title: "Verified UGC-DEB & NAAC Programs Only",
    description:
      "We screen every partner university for valid UGC-DEB entitlement so your online MBA carries full corporate and PSU parity.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Zero Counselling Fee, Zero Hidden Markup",
    description:
      "You pay the exact official university tuition fee. Our counselling, brochure comparisons, and application help are 100% free.",
  },
  {
    icon: Clock,
    title: "Built Around Working Professionals",
    description:
      "Compare weekend class schedules, recorded LMS access, and AI-proctored online exams before choosing your university.",
  },
  {
    icon: Headphones,
    title: "Post-Enrolment Support Till LMS Access",
    description:
      "Our advisors stay connected through document verification, fee payment, and your university LMS onboarding.",
  },
];

export function HomeWhyUs() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="inline-block rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-600 mb-3">
                The GradeUp Advantage
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
                Why Students Trust GradeUp Over Generic Portals
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                Most listing sites sell your phone number to dozens of call
                centers. GradeUp assigns you one dedicated admissions advisor
                who gives you honest, side-by-side university comparisons.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {REASONS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-cream-200 bg-cream-50/60 p-6">
                    <Icon
                      className="h-6 w-6 text-accent-600 mb-3.5"
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-lg font-bold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
