import {
  Clock,
  Wallet,
  PlayCircle,
  ShieldCheck,
  Briefcase,
  Globe,
  FileCheck2,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/shared/MotionPrimitives";

const ONLINE_BENEFITS = [
  {
    icon: Clock,
    title: "Flexibility",
    description:
      "Study from home in the evenings, on weekends, or between work shifts.",
  },
  {
    icon: Wallet,
    title: "Affordability",
    description:
      "No relocation, hostel, or daily commuting costs—with easy monthly EMI options.",
  },
  {
    icon: PlayCircle,
    title: "Study at Your Own Pace",
    description:
      "Recorded sessions let you revisit topics and catch up whenever life gets busy.",
  },
  {
    icon: ShieldCheck,
    title: "Recognised Degrees",
    description:
      "UGC entitlement, NAAC-accredited universities, and AIU-recognised degrees give strong credibility.",
  },
  {
    icon: Briefcase,
    title: "Career & Study Options",
    description:
      "Supports both your job search and plans for higher studies (subject to employer/institution rules).",
  },
  {
    icon: Globe,
    title: "Study From Anywhere",
    description:
      "Ideal whether you live in Kerala, elsewhere in India, or in the Gulf.",
  },
];

const ELIGIBILITY_ITEMS = [
  {
    title: "Undergraduate (BBA, B.Com, BCA, BA)",
    detail:
      "Cleared Class 12th or equivalent from a recognized board. Some BCA programs may require 10+2 Mathematics or a bridge course.",
  },
  {
    title: "Postgraduate (MBA, M.Com, MCA, MA)",
    detail:
      "Bachelor's degree from a recognized university with ~50% aggregate marks (subject preferences apply for certain programs like M.Com).",
  },
  {
    title: "Work Experience & Entrance Exams",
    detail:
      "Work experience is usually not compulsory (though helpful for MBA), and entrance exams are generally not required at partner universities.",
  },
  {
    title: "Abroad Students & Documents",
    detail:
      "International qualifications may require an AIU equivalence certificate. Keep 10th & 12th certificates, ID proof, passport photo, and mark lists ready.",
  },
];

const RECOGNITION_BODIES = [
  "University Grants Commission (UGC)",
  "Association of Indian Universities (AIU)",
  "NAAC Accredited",
  "AICTE Recognised",
  "Kerala PSC Eligible",
  "UAE Attestation & Equivalency",
];

const LEARNING_EXPERIENCE = [
  "Weekly Classes",
  "Live + Recorded Sessions",
  "Doubt Clearing Support",
  "Industry-Oriented Curriculum",
  "Online & Offline Exams",
];

const PERSONAS = [
  "Working professionals seeking a promotion or new qualification without leaving their job.",
  "Mid-career or senior learners in their 30s, 40s, or beyond completing a degree they always planned to pursue (admission depends on qualifications, not age).",
  "Individuals returning to the workforce after a career break with a recognized qualification.",
  "Homemakers, entrepreneurs, and business owners needing study schedules that fit around their day.",
  "Students in the Gulf or other countries wanting an Indian UGC-entitled degree without relocating.",
  "Learners looking for a recognised degree at a budget that suits them.",
];

export function HomeOnlineDegreesOverview() {
  return (
    <section className="py-16 sm:py-20 bg-cream-50 border-y border-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* What Are Online Degree Courses */}
        <div>
          <Reveal>
            <div className="max-w-3xl">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
                What Are Online Degree Courses, and Why Choose Them?
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
                An online degree is a regular university qualification studied
                through a digital learning platform instead of a physical
                classroom. When UGC-entitled for that programme, it is treated
                as equivalent to its on-campus version. Unlike distance learning
                (which centres around printed materials), online learning
                delivers live and recorded classes, discussion forums, and
                doubt-clearing sessions.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ONLINE_BENEFITS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl bg-white border border-cream-200 p-6 shadow-xs">
                    <Icon
                      className="h-6 w-6 text-accent-600 mb-3"
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-lg font-bold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Learning Experience & Accreditation Strip (from Brochure) */}
          <Reveal delay={0.1}>
            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="rounded-2xl bg-white border border-cream-200 p-6 shadow-xs">
                <h3 className="font-serif text-lg font-bold text-navy-900 mb-3">
                  The GradeUp Learning Experience
                </h3>
                <div className="flex flex-wrap gap-2">
                  {LEARNING_EXPERIENCE.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full bg-cream-100 px-3.5 py-1.5 text-xs font-semibold text-navy-900"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-xs font-semibold text-accent-600">
                  Online education is not an alternative anymore. It&apos;s a
                  smarter way to grow.
                </p>
              </div>

              <div className="rounded-2xl bg-navy-900 text-white p-6 shadow-xs">
                <h3 className="font-serif text-lg font-bold mb-3">
                  Accreditation &amp; Recognition
                </h3>
                <div className="flex flex-wrap gap-2">
                  {RECOGNITION_BODIES.map((body) => (
                    <span
                      key={body}
                      className="rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-medium text-slate-100"
                    >
                      {body}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-xs text-slate-300">
                  Recognised Degree Value · Eligible for Govt &amp; Private Jobs
                  · Valid for Higher Studies
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Eligibility & Who Should Choose */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-600 mb-2">
                <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                Eligibility &amp; Documents
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
                Eligibility: Who Can Apply for an Online Degree?
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Requirements vary by university—our counsellors verify your
                eligibility against the latest guidelines before you apply.
              </p>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ELIGIBILITY_ITEMS.map((el) => (
                  <div
                    key={el.title}
                    className="rounded-2xl bg-white border border-cream-200 p-5 shadow-xs"
                  >
                    <h3 className="font-semibold text-sm text-navy-900 mb-1.5">
                      {el.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600">
                      {el.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="h-full rounded-2xl bg-white border border-cream-200 p-6 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-600 mb-2">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  Ideal Learners
                </div>
                <h2 className="font-serif text-2xl font-bold text-navy-900 mb-4">
                  Who Should Choose an Online Degree?
                </h2>
                <ul className="space-y-3 text-sm text-slate-700">
                  {PERSONAS.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-accent-600 shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
