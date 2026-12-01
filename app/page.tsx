import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { HomeHero } from "@/components/home/HomeHero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { SpecializationsGrid } from "@/components/home/SpecializationsGrid";
import { HowGradeUpHelps } from "@/components/home/HowGradeUpHelps";
import { FeaturedUniversities } from "@/components/home/FeaturedUniversities";
import { HomeWhyUs } from "@/components/home/HomeWhyUs";
import { HomeTestimonials } from "@/components/home/HomeTestimonials";
import { HomeFaq } from "@/components/home/HomeFaq";
import { HomeFinalCta } from "@/components/home/HomeFinalCta";

export const metadata: Metadata = {
  title: "GradeUp | Online MBA Admissions Counselling in India",
  description:
    "Compare UGC-entitled Online MBA programs in Finance, Logistics & Supply Chain, HR, and Marketing across Manipal universities. Get free 1-on-1 counselling from GradeUp.",
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  openGraph: {
    title: "GradeUp | Online MBA Admissions Counselling in India",
    description:
      "Compare UGC-entitled Online MBA programs, fees, eligibility, and career outcomes with free 1-on-1 counselling.",
    url: SITE_CONFIG.url,
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <TrustStrip />
      <SpecializationsGrid />
      <HowGradeUpHelps />
      <FeaturedUniversities />
      <HomeWhyUs />
      <HomeTestimonials />
      <HomeFaq />
      <HomeFinalCta />
    </>
  );
}
