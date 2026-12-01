import { Compass, Scale, FileCheck, Rocket } from "lucide-react";
import { Reveal } from "@/components/shared/MotionPrimitives";

const JOURNEY = [
  {
    icon: Compass,
    step: "Step 01",
    title: "1-on-1 Career & Budget Discovery",
    description:
      "Share your graduation stream, work experience, and target budget with a dedicated GradeUp advisor.",
  },
  {
    icon: Scale,
    step: "Step 02",
    title: "Side-by-Side University Shortlist",
    description:
      "Compare Manipal Jaipur, MAHE, and Sikkim Manipal on NAAC/NIRF standing, electives, and EMI plans.",
  },
  {
    icon: FileCheck,
    step: "Step 03",
    title: "Zero-Friction Document Verification",
    description:
      "Get guided help with application forms, mark-sheet uploads, and scholarship eligibility checks.",
  },
  {
    icon: Rocket,
    step: "Step 04",
    title: "Confirmed Admission & LMS Onboarding",
    description:
      "Receive official university enrollment confirmation and start your weekend live classes smoothly.",
  },
];

export function HowGradeUpHelps() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
              How GradeUp Takes You From Enquiry to Admission
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              No aggressive telemarketing—just structured, transparent guidance
              at every step.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.step} delay={idx * 0.07}>
                <div className="h-full rounded-2xl border border-cream-200 bg-cream-50/50 p-6 flex flex-col">
                  <div className="flex items-center justify-between mb-5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-accent-600">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-navy-900">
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
    </section>
  );
}
