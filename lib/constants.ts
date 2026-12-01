export const SITE_CONFIG = {
  name: "GradeUp",
  tagline: "Online Degree Consultants in India & UAE",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.gradeupdegree.in",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-XXXXXXX",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918606800070",
  phoneDisplay: "+91 86068 00070",
  dubaiPhoneDisplay: "+971 50 541 0670",
  email: "admissions@gradeupdegree.in",
  address: "1st Floor, Tower-2, HILITE Business Park, Kozhikode, Kerala",
  dubaiAddress: "1st Floor, Century Mall, Al Mamzar, Dubai, UAE",
  workingHours: "Monday – Saturday: 9:30 AM – 7:30 PM IST",
} as const;

export const COURSE_NAV_ITEMS = [
  {
    title: "Online MBA in Finance",
    shortTitle: "Finance",
    slug: "finance",
    href: "/online-mba/finance",
    description: "Corporate finance, investment banking, risk & financial modelling.",
  },
  {
    title: "Online MBA in Logistics & Supply Chain",
    shortTitle: "Logistics & Supply Chain",
    slug: "logistics-and-supply-chain",
    href: "/online-mba/logistics-and-supply-chain",
    description: "Global supply chains, procurement, operations & logistics analytics.",
  },
  {
    title: "Online MBA in HR",
    shortTitle: "Human Resource (HR)",
    slug: "hr",
    href: "/online-mba/hr",
    description: "Talent strategy, HR analytics, organizational leadership & labour laws.",
  },
  {
    title: "Online MBA in Marketing",
    shortTitle: "Marketing",
    slug: "marketing",
    href: "/online-mba/marketing",
    description: "Brand strategy, digital marketing, consumer insights & growth.",
  },
] as const;

export const PARTNER_INSTITUTIONS = [
  "Amrita Vishwa Vidyapeetham",
  "Manipal University Jaipur",
  "Sikkim Manipal University",
  "GLA University",
  "Yenepoya (Deemed to be University)",
] as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hi GradeUp team, I am interested in Online MBA admissions counselling. Please share course details and fee structure.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}
