import Image from "next/image";
import { UNIVERSITIES } from "@/data/universities";

// TODO: Replace illustrative metrics with verified GradeUp numbers before launch
const METRICS = [
  { value: "10,000+", label: "Learners Guided" },
  { value: "3", label: "Premier Manipal Universities" },
  { value: "100%", label: "Free Admissions Counselling" },
  { value: "4.8/5", label: "Student Satisfaction" },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Partner Universities and Key Metrics"
      className="bg-white py-10 border-b border-cream-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 whitespace-nowrap">
              Featured Partner Universities
            </span>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {UNIVERSITIES.map((uni) => (
                <Image
                  key={uni.id}
                  src={uni.logo}
                  alt={uni.name}
                  width={150}
                  height={44}
                  className="h-11 w-auto"
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full lg:w-auto border-t lg:border-t-0 lg:border-l border-cream-200 pt-6 lg:pt-0 lg:pl-8">
            {METRICS.map((m) => (
              <div key={m.label} className="text-center lg:text-left">
                <div className="font-serif text-xl sm:text-2xl font-bold text-navy-900">
                  {m.value}
                </div>
                <div className="text-[11px] font-medium text-slate-500">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
