import { Reveal } from "@/components/shared/MotionPrimitives";

// TODO: Replace illustrative metrics with verified GradeUp numbers before launch
const STATS = [
  { value: "10,000+", label: "Students Counselled" },
  { value: "94%", label: "Admission Success Rate" },
  { value: "3", label: "Premier Manipal University Partners" },
  { value: "4", label: "High-Demand MBA Specializations" },
];

export function OurStoryNumbers() {
  return (
    <section className="py-16 sm:py-20 bg-cream-100/70 border-y border-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
                Our Story
              </h2>
              <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
                <p>
                  GradeUp started when our founders noticed how overwhelming it
                  was for working professionals to evaluate online degrees.
                  Between unverified claims, unclear fee structures, and
                  confusion over UGC-DEB entitlement, deserving candidates often
                  delayed their MBA for years.
                </p>
                <p>
                  We built a streamlined counselling model: verify university
                  credentials first, present fees and EMI options transparently,
                  and guide students through documentation without charging a
                  single rupee in counselling fees.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {STATS.map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 0.06}>
                <div className="rounded-2xl bg-white border border-cream-200 p-6 shadow-xs text-center">
                  <div className="font-serif text-2xl sm:text-3xl font-bold text-accent-600">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-xs sm:text-sm font-medium text-slate-600">
                    {stat.label}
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
