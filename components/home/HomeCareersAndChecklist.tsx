import { BriefcaseBusiness, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/shared/MotionPrimitives";

const DEGREE_CAREERS = [
  {
    degree: "BBA",
    roles:
      "Management trainee, sales or business development executive, HR or marketing executive, and an easy progression into MBA.",
  },
  {
    degree: "B.Com",
    roles:
      "Accounts executive, finance associate, tax assistant, and a base for CA, CMA, or CS.",
  },
  {
    degree: "BCA",
    roles:
      "Web or app developer, software tester, IT support, and junior data roles, with MCA as a natural next step.",
  },
  {
    degree: "BA",
    roles:
      "Roles in content creation, administration, communication, and public services, plus competitive exam preparation.",
  },
  {
    degree: "MBA",
    roles:
      "Manager-level roles in marketing, finance, HR, operations, analytics, and general management.",
  },
  {
    degree: "M.Com",
    roles: "Accountant, financial analyst, tax consultant, and auditing roles.",
  },
  {
    degree: "MCA",
    roles:
      "Software developer, system analyst, and specialised roles in data, AI, or cyber security.",
  },
  {
    degree: "MA",
    roles:
      "Economics research, journalism, public relations, or content (teaching roles often require extra qualifications).",
  },
];

const NINE_CHECKS = [
  {
    title: "1. UGC Entitlement for Your Exact Programme",
    detail:
      "Check the specific programme on the UGC Distance Education Bureau portal—or let us verify it for you.",
  },
  {
    title: "2. Accreditation & Rankings",
    detail:
      "Look at the university's NAAC grade and NIRF ranking as indicators of overall institutional quality.",
  },
  {
    title: "3. Match With Your Goal",
    detail:
      "Pick the degree and specialisation that match the job or field you are aiming for, rather than just what is trending.",
  },
  {
    title: "4. Eligibility & Documents",
    detail:
      "Confirm you meet the marks and subject requirements, and keep your certificates ready.",
  },
  {
    title: "5. Curriculum",
    detail:
      "Read the syllabus and electives to ensure current, practical topics—not just theory.",
  },
  {
    title: "6. Total Cost",
    detail:
      "Add tuition, registration, admission, exam, and alumni fees, and ask about EMI and scholarships.",
  },
  {
    title: "7. Learning Experience",
    detail:
      "Look for live classes, recorded sessions, a working LMS, and real doubt-clearing support.",
  },
  {
    title: "8. Exams & Duration",
    detail:
      "Find out whether exams are online or at local centres, how many attempts you get, and maximum completion time.",
  },
  {
    title: "9. Recognition for Your Plans",
    detail:
      "If aiming for Kerala PSC or government exams, verify recruiting body rules. If working abroad, ask about equivalence and UAE attestation.",
  },
];

export function HomeCareersAndChecklist() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Career Opportunities */}
        <div>
          <Reveal>
            <div className="max-w-3xl mb-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-600 mb-2">
                <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
                Career Outcomes
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
                Career Opportunities After an Online Degree
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                Your career growth depends on your chosen degree, experience,
                skills, and interview performance. Note: for government roles,
                always check the recruiting body&apos;s eligibility notification
                (GradeUp offers placement assistance, not job guarantees).
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DEGREE_CAREERS.map((item, idx) => (
              <Reveal key={item.degree} delay={idx * 0.04}>
                <div className="h-full rounded-2xl border border-cream-200 bg-cream-50/50 p-5">
                  <div className="font-serif text-lg font-bold text-accent-600 mb-1.5">
                    {item.degree}
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
                    {item.roles}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 9 Things Worth Checking */}
        <div>
          <Reveal>
            <div className="max-w-3xl mb-8">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
                9 Things Worth Checking Before You Join a University
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                A bit of homework before joining avoids worry later. This
                checklist covers what truly matters.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {NINE_CHECKS.map((check, idx) => (
              <Reveal key={check.title} delay={idx * 0.04}>
                <div className="h-full flex items-start gap-3 rounded-2xl border border-cream-200 bg-cream-50/40 p-5">
                  <CheckCircle2
                    className="h-5 w-5 text-accent-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-semibold text-sm text-navy-900">
                      {check.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {check.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
