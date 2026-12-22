import { CheckCircle2, BookOpen } from "lucide-react";
import { Reveal } from "@/components/shared/MotionPrimitives";

const STUDY_HIGHLIGHTS = [
  {
    label: "Undergraduate",
    text: "BBA, B. Com, BCA and BA. The most popular online degree programs in the Undergraduate category are online BBA programs and online BCA degree programs.",
  },
  {
    label: "Postgraduate",
    text: "MBA, M. Com, MCA and MA (with specialisations such as Marketing, Finance, HR, IT, Logistics, Data, Journalism and Business).",
  },
  {
    label: "How you learn",
    text: "Weekly classes, live and recorded sessions, doubt-clearing support, an industry-oriented curriculum and online or offline exams, depending on the university.",
  },
  {
    label: "Along the way",
    text: "Free academic counselling, application support, EMI options and placement assistance.",
  },
];

export function HomeIntro() {
  return (
    <section className="py-14 sm:py-16 bg-white border-b border-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-600 mb-3">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                5+ Years Experience · 30+ Universities
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900 leading-tight">
                Your Trusted Education Partner in Kozhikode &amp; Dubai
              </h2>
              <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
                <p>
                  Grade Up, the <strong>online degree consultants in India</strong>,
                  with an experience of 5+ years in the industry, help students to
                  pick, apply and get admission in UGC entitled online degree
                  from reputed universities. This saves students from visiting
                  dozens of websites and going through numerous brochures on
                  their own.
                </p>
                <p>
                  We are an education consultant in India (Kozhikode) and Dubai
                  for students and working professionals. We provide information
                  and help for online degree courses in India offered by more
                  than 30 universities including Amrita Vishwa Vidyapeetham,
                  Manipal University Jaipur, Sikkim Manipal University, GLA
                  University and Yenepoya (Deemed to be University). We help the
                  students to choose the right course and university and then
                  help them with the admission process.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-cream-200 bg-cream-50/70 p-6 sm:p-7 shadow-xs">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-navy-900 mb-4">
                  Here&apos;s what you can study with us:
                </h3>
                <ul className="space-y-3.5 text-sm text-slate-700">
                  {STUDY_HIGHLIGHTS.map((item) => (
                    <li key={item.label} className="flex items-start gap-3">
                      <CheckCircle2
                        className="h-5 w-5 text-accent-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-navy-900">
                          {item.label}:{" "}
                        </strong>
                        {item.text}
                      </span>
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
