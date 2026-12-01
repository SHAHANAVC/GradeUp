import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllCourseSlugs, getCourseBySlug } from "@/data/courses";
import { COURSE_FAQS } from "@/data/faqs";
import { TESTIMONIALS } from "@/data/testimonials";
import { SITE_CONFIG } from "@/lib/constants";
import { CourseHero } from "@/components/course-sections/CourseHero";
import { RankingsAccreditations } from "@/components/course-sections/RankingsAccreditations";
import { UniversitiesFees } from "@/components/course-sections/UniversitiesFees";
import { EligibilityCriteria } from "@/components/course-sections/EligibilityCriteria";
import { ApproachProcess } from "@/components/course-sections/ApproachProcess";
import { WhatIsAndBenefits } from "@/components/course-sections/WhatIsAndBenefits";
import { CareerOpportunities } from "@/components/course-sections/CareerOpportunities";
import { ThingsToCheck } from "@/components/course-sections/ThingsToCheck";
import { WhoShouldChoose } from "@/components/course-sections/WhoShouldChoose";
import { SkillsYouGet } from "@/components/course-sections/SkillsYouGet";
import { MarketingCourseTypes } from "@/components/course-sections/MarketingCourseTypes";
import { WhyChooseUs } from "@/components/course-sections/WhyChooseUs";
import { TestimonialsCarousel } from "@/components/course-sections/TestimonialsCarousel";
import { CourseFaq } from "@/components/course-sections/CourseFaq";
import { CourseFinalCta } from "@/components/course-sections/CourseFinalCta";

type CoursePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllCourseSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) {
    return {
      title: "Course Not Found",
    };
  }

  const pageUrl = `${SITE_CONFIG.url}/online-mba/${course.slug}`;

  return {
    title: course.metaTitle,
    description: course.metaDescription,
    keywords: [
      course.targetKeyword,
      `${course.h1} India`,
      `${course.h1} fees`,
      "online mba counselling",
      "UGC entitled online MBA",
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: course.metaTitle,
      description: course.metaDescription,
      url: pageUrl,
      type: "website",
    },
  };
}

export default async function OnlineMbaCoursePage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  const courseFaqs = COURSE_FAQS[course.slug] || [];
  const courseTestimonials = TESTIMONIALS.filter(
    (t) => t.courseSlug === course.slug || t.courseSlug === "finance"
  ).slice(0, 4);

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.h1,
    description: course.metaDescription,
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      sameAs: SITE_CONFIG.url,
    },
    educationalCredentialAwarded: "Master of Business Administration (Online)",
    timeRequired: "P24M",
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Online MBA Courses",
        item: `${SITE_CONFIG.url}/online-mba/${course.slug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: course.specialization,
        item: `${SITE_CONFIG.url}/online-mba/${course.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <CourseHero course={course} />
      <RankingsAccreditations />
      <UniversitiesFees specialization={course.specialization} />
      <EligibilityCriteria
        specialization={course.specialization}
        items={course.eligibility}
      />
      <ApproachProcess steps={course.approachSteps} />
      <WhatIsAndBenefits data={course.whatIs} />
      <CareerOpportunities
        specialization={course.specialization}
        careers={course.careers}
      />
      <ThingsToCheck items={course.thingsToCheck} />
      <WhoShouldChoose
        specialization={course.specialization}
        personas={course.whoShouldChoose}
      />
      <SkillsYouGet
        specialization={course.specialization}
        skills={course.skills}
      />
      {course.courseTypes && course.courseTypes.length > 0 && (
        <MarketingCourseTypes courseTypes={course.courseTypes} />
      )}
      <WhyChooseUs items={course.whyChooseUs} />
      <TestimonialsCarousel testimonials={courseTestimonials} />
      <CourseFaq specialization={course.specialization} faqs={courseFaqs} />
      <CourseFinalCta specialization={course.specialization} />
    </>
  );
}
