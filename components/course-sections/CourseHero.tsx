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

const COURSE_HERO_IMAGES: Record<string, string> = {
  finance: "/images/finance-mba.jpg",
  marketing: "/images/marketing-mba.jpg",
  hr: "/images/counselling-desk.jpg",
  "logistics-and-supply-chain": "/images/hero-graduation.jpg",
};

const COURSE_BANNER_BACKGROUNDS: Record<string, string> = {
  finance: "/images/campuses/amrita-campus.jpg",
  marketing: "/images/campuses/muj-campus.jpg",
  hr: "/images/campuses/smu-campus.jpg",
  "logistics-and-supply-chain": "/images/campuses/gla-campus.jpg",
};

export function CourseHero({ course }: CourseHeroProps) {
  const sideImage =
    COURSE_HERO_IMAGES[course.slug] || "/images/hero-graduation.jpg";
  const bgImage =
    COURSE_BANNER_BACKGROUNDS[course.slug] || "/images/hero-banner.jpg";

  const scrollToForm = () => {
    const el = document.getElementById("lead-form");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="relative overflow-hidden bg-[#0c4432] py-12 sm:py-16 lg:py-20">
      {/* Full-Bleed Emerald-Tinted Campus Banner Background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <Image
          src={bgImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06291e]/88 via-[#0e4d37]/76 to-[#167950]/62" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-emerald-100/85">
                <li>
                  <Link
                    href="/"
                    className="hover:text-white font-medium transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-emerald-200/70" />
                </li>
                <li>
                  <span className="text-emerald-100/85">
                    Online MBA Courses
                  </span>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-emerald-200/70" />
                </li>
                <li aria-current="page" className="font-semibold text-white">
                  {course.specialization}
                </li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-3.5 py-1.5 text-xs font-semibold text-white mb-4">
              <ShieldCheck
                className="h-4 w-4 text-emerald-300"
                aria-hidden="true"
              />
              UGC-DEB Entitled Programs · 2026–27 Admissions Open
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
              {course.h1}
            </h1>

            <p className="mt-3 text-base sm:text-lg font-semibold text-emerald-200">
              {course.heroSubheading}
            </p>

            <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-emerald-50/95">
              <p>{course.heroParagraph1}</p>
              <p>{course.heroParagraph2}</p>
              {course.heroParagraph3 && <p>{course.heroParagraph3}</p>}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 shadow-lg hover:bg-emerald-50 transition-colors cursor-pointer"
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
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900/75 backdrop-blur-md border border-white/20 px-5 py-3.5 text-sm font-semibold text-white hover:bg-navy-900 transition-colors"
              >
                <MessageCircle
                  className="h-4 w-4 text-emerald-300"
                  aria-hidden="true"
                />
                Get Brochure on WhatsApp
              </a>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="flex items-center gap-3 rounded-2xl bg-navy-900/40 backdrop-blur-md border border-white/15 p-4">
                <Clock
                  className="h-5 w-5 text-emerald-300 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-xs text-emerald-100/80">Duration</div>
                  <div className="text-sm font-bold text-white">24 Months</div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-navy-900/40 backdrop-blur-md border border-white/15 p-4">
                <GraduationCap
                  className="h-5 w-5 text-emerald-300 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-xs text-emerald-100/80">
                    Learning Mode
                  </div>
                  <div className="text-sm font-bold text-white">
                    100% Online Live
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-navy-900/40 backdrop-blur-md border border-white/15 p-4">
                <ShieldCheck
                  className="h-5 w-5 text-emerald-300 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-xs text-emerald-100/80">Recognition</div>
                  <div className="text-sm font-bold text-white">
                    UGC-Entitled
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar Image with Navy Tilted Card Frame */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-navy-900/50 rotate-2 shadow-2xl"
              />
              <div className="relative overflow-hidden rounded-3xl border-2 border-white/35 shadow-2xl bg-navy-900">
                <Image
                  src={sideImage}
                  alt={`Working professional pursuing ${course.h1}`}
                  width={600}
                  height={750}
                  priority
                  className="h-[360px] sm:h-[440px] lg:h-[480px] w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
