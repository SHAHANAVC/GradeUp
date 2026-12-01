import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { AboutHero } from "@/components/about/AboutHero";
import { WhoWeAreMission } from "@/components/about/WhoWeAreMission";
import { OurStoryNumbers } from "@/components/about/OurStoryNumbers";
import { WhatWeDoTeam } from "@/components/about/WhatWeDoTeam";
import { AboutPartnersCta } from "@/components/about/AboutPartnersCta";

export const metadata: Metadata = {
  title: "About Us — Online MBA Admissions Counselling",
  description:
    "Learn about GradeUp's mission, counselling process, leadership team, and partner universities for Online MBA admissions in India.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/about`,
  },
  openGraph: {
    title: "About GradeUp | Online MBA Admissions Counselling",
    description:
      "Transparent, zero-fee Online MBA admissions counselling across India's top UGC-entitled universities.",
    url: `${SITE_CONFIG.url}/about`,
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <WhoWeAreMission />
      <OurStoryNumbers />
      <WhatWeDoTeam />
      <AboutPartnersCta />
    </>
  );
}
