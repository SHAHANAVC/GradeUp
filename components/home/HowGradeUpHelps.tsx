import { Compass, Scale, FileCheck, Rocket, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/shared/MotionPrimitives";

const JOURNEY = [
  {
    icon: Compass,
    step: "Step 01",
    title: "Course Selection",
    description:
      "First we listen to you—what you're doing now, where you want to be, and how many hours you can study weekly—to pick the right degree and specialisation.",
  },
  {
    icon: Scale,
    step: "Step 02",
    title: "University Selection",
    description:
      "After shortlisting universities that offer your chosen degree within your budget, we explain the differences between them in simple words.",
  },
  {
    icon: FileCheck,
    step: "Step 03",
    title: "Document & Fee",
    description:
      "We help prepare and file your admission documents, clarify total fee structures, and assist with setting up EMI payments.",
  },
  {
    icon: Rocket,
    step: "Step 04",
    title: "Admission Confirmation",
    description:
      "After submission, the university reviews your application and confirms your admission. We stay in touch until you're enrolled and ready to begin.",
  },
];

const POST_ENROLMENT = [
  "Access to the university's Learning Management System (LMS) & study materials",
  "Application support & UAE attestation assistance",
  "Free academic counselling whenever you need it",
  "EMI options to minimise the burden of cost",
  "Placement assistance when you're ready for your next role",
];

export function HowGradeUpHelps() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
              How We Guide You: From First Call to First Class
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Our team at GradeUp helps you choose the best online degree
              program in 4 easy steps.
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

        <Reveal delay={0.1}>
          <div className="mt-10 rounded-2xl border border-cream-200 bg-cream-50 p-6 sm:p-7">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-navy-900 mb-4">
              Once You&apos;ve Enrolled, Our Support Continues With:
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm text-slate-700">
              {POST_ENROLMENT.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
