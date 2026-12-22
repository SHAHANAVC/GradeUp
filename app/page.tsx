import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { HomeHero } from "@/components/home/HomeHero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { HomeIntro } from "@/components/home/HomeIntro";
import { SpecializationsGrid } from "@/components/home/SpecializationsGrid";
import { ProgramFinder } from "@/components/home/ProgramFinder";
import { HowGradeUpHelps } from "@/components/home/HowGradeUpHelps";
import { HomeOnlineDegreesOverview } from "@/components/home/HomeOnlineDegreesOverview";
import { HomeCareersAndChecklist } from "@/components/home/HomeCareersAndChecklist";
import { FeaturedUniversities } from "@/components/home/FeaturedUniversities";
import { HomeWhyUs } from "@/components/home/HomeWhyUs";
import { HomeTestimonials } from "@/components/home/HomeTestimonials";
import { HomeFaq } from "@/components/home/HomeFaq";
import { HomeFinalCta } from "@/components/home/HomeFinalCta";

export const metadata: Metadata = {
  title:
    "Online Degree Consultants in India – Your Guide to Recognized Online Degrees",
  description:
    "GradeUp (5+ years experience, offices in Kozhikode & Dubai) helps students and working professionals join UGC-entitled Online MBA, BBA, B.Com, BCA, MCA & BA degrees across 30+ universities.",
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  openGraph: {
    title: "GradeUp | Online Degree Consultants in India & UAE",
    description:
      "Compare UGC-entitled Online MBA, BBA, BCA, B.Com, M.Com & MCA degrees across 30+ partner universities with free counselling.",
    url: SITE_CONFIG.url,
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <TrustStrip />
      <HomeIntro />
      <SpecializationsGrid />
      <ProgramFinder />
      <HowGradeUpHelps />
      <HomeOnlineDegreesOverview />
      <HomeCareersAndChecklist />
      <FeaturedUniversities />
      <HomeWhyUs />
      <HomeTestimonials />
      <HomeFaq />
      <HomeFinalCta />
    </>
  );
}
