import { BookOpenCheck, FileText, Landmark, UserCheck } from "lucide-react";
import { Reveal } from "@/components/shared/MotionPrimitives";

const SERVICES = [
  {
    icon: BookOpenCheck,
    title: "Specialization Fitment",
    description:
      "Mapping your prior education and work experience to Finance, Logistics & Supply Chain, HR, or Marketing.",
  },
  {
    icon: Landmark,
    title: "Accreditation & Fee Audits",
    description:
      "Side-by-side comparison of UGC-DEB entitlement, NAAC grades, semester fees, and EMI plans.",
  },
  {
    icon: FileText,
    title: "Application & Scholarship Desk",
    description:
      "End-to-end document review and scholarship eligibility checks for faster admission confirmation.",
  },
];

const TEAM = [
  {
    name: "Arjun Menon",
    role: "Head of Admissions Counselling (Placeholder)",
    bio: "10+ years advising working professionals across Indian management and executive education programs.",
    initials: "AM",
  },
  {
    name: "Priya Krishnan",
    role: "Lead Academic Advisor — Finance & HR (Placeholder)",
    bio: "Helps banking, corporate, and HR professionals select electives aligned with long-term leadership roles.",
    initials: "PK",
  },
  {
    name: "Raghavendra Rao",
    role: "Senior Student Success Manager (Placeholder)",
    bio: "Oversees document verification, EMI facilitation, and post-admission LMS onboarding support.",
    initials: "RR",
  },
];

export function WhatWeDoTeam() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* What We Do */}
        <div>
          <Reveal>
            <div className="max-w-2xl mb-10">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
                What We Do
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                Three pillars of support that take the stress out of online
                postgraduate admissions.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SERVICES.map((s, idx) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={idx * 0.07}>
                  <div className="h-full rounded-2xl border border-cream-200 bg-cream-50/50 p-6">
                    <Icon
                      className="h-6 w-6 text-accent-600 mb-3.5"
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-xl font-bold text-navy-900">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {s.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Team Section */}
        <div>
          <Reveal>
            <div className="max-w-2xl mb-10">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-600 mb-2">
                <UserCheck className="h-4 w-4" aria-hidden="true" />
                Counselling Leadership
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
                Meet the Advisors Behind GradeUp
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TEAM.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-cream-200 bg-white p-6 shadow-xs">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 font-serif text-lg font-bold text-white mb-4">
                    {member.initials}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-navy-900">
                    {member.name}
                  </h3>
                  <div className="text-xs font-semibold text-accent-600 mt-0.5">
                    {member.role}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {member.bio}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
