import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactFormSection } from "@/components/contact/ContactFormSection";
import { ContactFaq } from "@/components/contact/ContactFaq";

export const metadata: Metadata = {
  title: "Contact Us — Free Online MBA Counselling",
  description:
    "Contact GradeUp for free Online MBA admissions counselling, brochure downloads, fee details, and university comparisons in India.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/contact`,
  },
  openGraph: {
    title: "Contact GradeUp | Online MBA Admissions Counselling",
    description:
      "Reach GradeUp's admissions counsellors via form, phone, WhatsApp, or visit our Bengaluru office.",
    url: `${SITE_CONFIG.url}/contact`,
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactFormSection />
      <ContactFaq />
    </>
  );
}
