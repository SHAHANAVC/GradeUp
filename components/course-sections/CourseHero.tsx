"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  ShieldCheck,
  GraduationCap,
  Clock,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import type { CourseData } from "@/data/courses";
import { getWhatsAppUrl } from "@/lib/constants";

interface CourseHeroProps {
  course: CourseData;
}

export function CourseHero({ course }: CourseHeroProps) {
  const scrollToForm = () => {
    const el = document.getElementById("lead-form");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="relative overflow-hidden bg-navy-900 py-12 sm:py-16 lg:py-20">
      {/* Full-Bleed Dark-Overlay Banner Image */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/hero-banner.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/92 via-navy-900/80 to-navy-900/55" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-300">
                <li>
                  <Link
                    href="/"
                    className="hover:text-white font-medium transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                </li>
                <li>
                  <span className="text-slate-300">Online MBA Courses</span>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                </li>
                <li aria-current="page" className="font-semibold text-white">
                  {course.specialization}
                </li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-white mb-4">
              <ShieldCheck
                className="h-4 w-4 text-accent-500"
                aria-hidden="true"
              />
              UGC-DEB Entitled Programs · 2026–27 Admissions Open
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
              {course.h1}
            </h1>

            <p className="mt-3 text-base sm:text-lg font-semibold text-amber-300">
              {course.heroSubheading}
            </p>

            <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-slate-200">
              <p>{course.heroParagraph1}</p>
              <p>{course.heroParagraph2}</p>
              {course.heroParagraph3 && <p>{course.heroParagraph3}</p>}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center gap-2 rounded-xl bg-accent-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-accent-500 transition-colors cursor-pointer"
              >
                Apply Now — Free Counselling
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={getWhatsAppUrl(
                  `Hi GradeUp team, I am interested in the ${course.h1}. Please share the fee structure and brochure.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/25 transition-colors"
              >
                <MessageCircle
                  className="h-4 w-4 text-emerald-400"
                  aria-hidden="true"
                />
                Get Brochure on WhatsApp
              </a>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="flex items-center gap-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
                <Clock
                  className="h-5 w-5 text-accent-500 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-xs text-slate-300">Duration</div>
                  <div className="text-sm font-bold text-white">24 Months</div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
                <GraduationCap
                  className="h-5 w-5 text-accent-500 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-xs text-slate-300">Learning Mode</div>
                  <div className="text-sm font-bold text-white">
                    100% Online Live
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
                <ShieldCheck
                  className="h-5 w-5 text-accent-500 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-xs text-slate-300">Recognition</div>
                  <div className="text-sm font-bold text-white">
                    UGC-Entitled
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar Image */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="overflow-hidden rounded-3xl border-2 border-white/25 shadow-[0_20px_50px_rgba(0,0,0,0.35)] bg-navy-800">
                <Image
                  src="/images/hero-student.jpg"
                  alt={`Working professional pursuing ${course.h1}`}
                  width={600}
                  height={750}
                  priority
                  className="h-[360px] sm:h-[440px] lg:h-[480px] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
