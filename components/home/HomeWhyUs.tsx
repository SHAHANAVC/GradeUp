import Image from "next/image";
import {
  ShieldCheck,
  BadgeIndianRupee,
  Building2,
  Headphones,
  Compass,
  Award,
  FileCheck,
  MapPin,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { Reveal } from "@/components/shared/MotionPrimitives";

const REASONS = [
  {
    icon: Compass,
    title: "Free, Unbiased Counselling",
    description:
      "We recommend what suits your career, not what suits us.",
  },
  {
    icon: Building2,
    title: "30+ University Tie-Ups",
    description:
      "Including Amrita, Manipal University Jaipur, Sikkim Manipal University, GLA, and Yenepoya.",
  },
  {
    icon: Award,
    title: "UGC & NAAC Recognised",
    description:
      "We only recommend UGC-entitled and NAAC-accredited universities.",
  },
  {
    icon: ShieldCheck,
    title: "Personalised Matching",
    description:
      "Your budget, weekly schedule, and goals decide your university shortlist.",
  },
  {
    icon: FileCheck,
    title: "End-to-End Admission Support",
    description:
      "Our counsellors stay with you from choosing a course to confirming admission.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Budget-Friendly With EMI",
    description:
      "Clear fee breakdowns and flexible EMI options with complete transparency.",
  },
  {
    icon: Headphones,
    title: "Help Beyond Admission",
    description:
      "LMS access, learning materials, UAE attestation assistance, and placement support.",
  },
  {
    icon: MapPin,
    title: "Local Support in Kerala & Dubai",
    description:
      "Meet us in person at HILITE Business Park (Kozhikode) or Century Mall (Dubai).",
  },
];

export function HomeWhyUs() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="inline-block rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-600 mb-3">
                Why Choose GradeUp
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
                We Stand With You in Upgrading Your Career
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                With 5+ years of experience and offices in Kozhikode and Dubai,
                GradeUp gives you honest, side-by-side university guidance—at
                zero counselling cost.
              </p>
              <div className="mt-5 overflow-hidden rounded-2xl border border-cream-200 shadow-xs">
                <Image
                  src="/images/counselling-desk.jpg"
                  alt="GradeUp admissions counsellor guiding a student"
                  width={640}
                  height={420}
                  className="h-48 w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="mt-4 rounded-2xl bg-cream-50 border border-cream-200 p-4 text-xs text-slate-700 space-y-1.5">
                <div className="font-bold text-navy-900">Ready to Upgrade?</div>
                <div>India: {SITE_CONFIG.phoneDisplay}</div>
                <div>Dubai: {SITE_CONFIG.dubaiPhoneDisplay}</div>
                <div className="text-slate-500 pt-1">{SITE_CONFIG.address}</div>
                <div className="text-slate-500">{SITE_CONFIG.dubaiAddress}</div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {REASONS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.04}>
                  <div className="h-full rounded-2xl border border-cream-200 bg-cream-50/60 p-5">
                    <Icon
                      className="h-5 w-5 text-accent-600 mb-2.5"
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-base sm:text-lg font-bold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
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
