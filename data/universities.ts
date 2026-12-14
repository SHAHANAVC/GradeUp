export interface AccreditationBadge {
  id: string;
  body: string;
  ribbon: string;
  title: string;
  caption: string;
}

export interface FeeBreakdownItem {
  label: string;
  amount: string;
}

export interface University {
  id: "amrita" | "muj" | "smu" | "gla" | "yenepoya";
  name: string;
  shortName: string;
  logo: string;
  campusImage: string;
  location: string;
  summary: string;
  duration: string;
  totalFees: string;
  emiStarting: string;
  feeBreakdown: FeeBreakdownItem[];
  highlights: string[];
  accreditations: AccreditationBadge[];
}

export const UNIVERSITIES: University[] = [
  {
    id: "amrita",
    name: "Amrita Vishwa Vidyapeetham",
    shortName: "Amrita",
    logo: "/images/amrita-logo.svg",
    campusImage: "/colleges/Amrita Vishwa Vidyapeetham.jpg",
    location: "10 Campuses Across India",
    summary:
      "Leading research-based private institution with over 31,000 students and one of the most respected names in Indian higher education.",
    duration: "24 Months (4 Semesters)",
    totalFees: "INR 2,59,500",
    emiStarting: "EMI Available",
    feeBreakdown: [
      { label: "Registration Fee", amount: "INR 1,000" },
      { label: "Admission Fee", amount: "INR 30,000" },
      { label: "Examination Fee (per year)", amount: "INR 3,000" },
      { label: "Alumni Fee", amount: "INR 2,500" },
      { label: "Tuition Fee (per year)", amount: "INR 1,10,000" },
    ],
    highlights: [
      "NAAC A++ accredited institution",
      "Ranked 8th position in NIRF 2025 & 37th in Sustainability Impact 2026",
      "Same cost for Finance, HR, FinTech and MBA in Marketing online",
    ],
    accreditations: [
      {
        id: "amr-naac",
        body: "NAAC",
        ribbon: "A++ Grade",
        title: "NAAC A++ Accredited",
        caption: "Highest institutional quality accreditation by NAAC.",
      },
      {
        id: "amr-nirf",
        body: "NIRF 2025",
        ribbon: "Rank #8",
        title: "8th in NIRF 2025",
        caption: "Ranked among India's top 10 universities in NIRF 2025.",
      },
      {
        id: "amr-impact",
        body: "Impact 2026",
        ribbon: "Rank #37",
        title: "Sustainability Impact #37",
        caption: "Ranked 37th in the Sustainability Impact Rankings 2026.",
      },
      {
        id: "amr-ugc",
        body: "UGC-DEB",
        ribbon: "Approved",
        title: "UGC Approved Online MBA",
        caption: "Recognized postgraduate degree with full parity.",
      },
    ],
  },
  {
    id: "muj",
    name: "Manipal University Jaipur (MUJ)",
    shortName: "Manipal Jaipur",
    logo: "/images/muj-logo.svg",
    campusImage: "/colleges/manipal/Manipal University Jaipur (MUJ).jpg",
    location: "Jaipur, Rajasthan",
    summary:
      "Part of the Manipal Education and Medical Group, offering UGC-approved online courses equal to regular-campus degrees.",
    duration: "24 Months (4 Semesters)",
    totalFees: "INR 2,23,500",
    emiStarting: "EMI Available",
    feeBreakdown: [
      { label: "Registration Fee", amount: "INR 1,000" },
      { label: "Admission Fee", amount: "INR 30,000" },
      { label: "Examination Fee (per year)", amount: "INR 3,000" },
      { label: "Alumni Fee", amount: "INR 2,500" },
      { label: "Tuition Fee (per year)", amount: "INR 92,000" },
    ],
    highlights: [
      "NAAC A+ accredited university",
      "UGC Approved Online Courses equal to regular-campus degrees",
      "Supported by the legacy of the Manipal Group",
    ],
    accreditations: [
      {
        id: "muj-naac",
        body: "NAAC",
        ribbon: "A+ Grade",
        title: "NAAC A+ Accredited",
        caption: "Recognized for academic excellence and digital learning quality.",
      },
      {
        id: "muj-ugc",
        body: "UGC-DEB",
        ribbon: "Approved",
        title: "UGC Approved Online Courses",
        caption: "Carries full equivalence to regular on-campus MBA degrees.",
      },
      {
        id: "muj-group",
        body: "Legacy",
        ribbon: "Manipal Group",
        title: "Manipal Education Legacy",
        caption: "Backed by Manipal Education and Medical Group.",
      },
    ],
  },
  {
    id: "smu",
    name: "Sikkim Manipal University (SMU)",
    shortName: "Sikkim Manipal",
    logo: "/images/smu-logo.svg",
    campusImage: "/colleges/sikim/Sikkim Manipal University (SMU).jpg",
    location: "Gangtok, Sikkim",
    summary:
      "Founded in 1995 in partnership between the Government of Sikkim and Manipal Group; a reliable option for working professionals.",
    duration: "24 Months (4 Semesters)",
    totalFees: "INR 1,59,500",
    emiStarting: "EMI Available",
    feeBreakdown: [
      { label: "Registration Fee", amount: "INR 1,000" },
      { label: "Admission Fee", amount: "INR 30,000" },
      { label: "Examination Fee (per year)", amount: "INR 3,000" },
      { label: "Alumni Fee", amount: "INR 2,500" },
      { label: "Tuition Fee (per year)", amount: "INR 60,000" },
    ],
    highlights: [
      "NAAC A+ accredited institution",
      "Recognised by UGC with online courses listed on UGC portal",
      "Excellent value for money for working professionals",
    ],
    accreditations: [
      {
        id: "smu-naac",
        body: "NAAC",
        ribbon: "A+ Grade",
        title: "NAAC A+ Accredited",
        caption: "Accredited for quality curriculum delivery and learner support.",
      },
      {
        id: "smu-ugc",
        body: "UGC-DEB",
        ribbon: "Listed",
        title: "UGC Listed Online Courses",
        caption: "Valid for private sector, PSU, and government opportunities.",
      },
      {
        id: "smu-value",
        body: "Value",
        ribbon: "Est. 1995",
        title: "Govt. of Sikkim & Manipal Partnership",
        caption: "Trusted since 1995 for accessible professional education.",
      },
    ],
  },
  {
    id: "gla",
    name: "GLA University",
    shortName: "GLA Mathura",
    logo: "/images/gla-logo.svg",
    campusImage: "/colleges/gla/GLA University mathura.jpg",
    location: "Mathura, Uttar Pradesh",
    summary:
      "Strong Business School rising steadily in national and international rankings with global business accreditation.",
    duration: "24 Months (4 Semesters)",
    totalFees: "INR 1,36,500",
    emiStarting: "EMI Available",
    feeBreakdown: [
      { label: "Registration Fee", amount: "INR 1,000" },
      { label: "Admission Fee", amount: "INR 30,000" },
      { label: "Examination Fee (per year)", amount: "INR 3,000" },
      { label: "Alumni Fee", amount: "INR 2,500" },
      { label: "Tuition Fee (per year)", amount: "INR 45,500" },
    ],
    highlights: [
      "NAAC A+ accredited, UGC Section 2(f) & 12(B) status",
      "Ranked 101–125 band in Management (NIRF 2025) & IACBE accredited",
      "Ranked in QS Asia (2026) and THE Asia (2026)",
    ],
    accreditations: [
      {
        id: "gla-naac",
        body: "NAAC & UGC",
        ribbon: "A+ · 2(f) & 12(B)",
        title: "NAAC A+ Accredited",
        caption: "Holds UGC Section 2(f) and 12(B) recognition status.",
      },
      {
        id: "gla-nirf",
        body: "NIRF 2025",
        ribbon: "101–125 Band",
        title: "NIRF Management 2025",
        caption: "Ranked in the 101–125 band in Management (NIRF 2025).",
      },
      {
        id: "gla-iacbe",
        body: "IACBE",
        ribbon: "Accredited",
        title: "IACBE Business Accreditation",
        caption: "Internationally accredited by IACBE for Business Studies.",
      },
      {
        id: "gla-qs",
        body: "QS & THE 2026",
        ribbon: "Asia Ranked",
        title: "QS Asia & THE Asia 2026",
        caption: "Ranked in both QS Asia (2026) and THE Asia (2026).",
      },
    ],
  },
  {
    id: "yenepoya",
    name: "Yenepoya (Deemed to be University)",
    shortName: "Yenepoya",
    logo: "/images/yenepoya-logo.svg",
    campusImage: "/colleges/yenepoya/Yenepoya (Deemed to be University).jpg",
    location: "Mangaluru, Karnataka",
    summary:
      "Offers online MBA programs at a very reasonable fee, including a dedicated International Finance track accredited by ACCA, UK.",
    duration: "24 Months (4 Semesters)",
    totalFees: "INR 89,500 (MBA) / INR 96,500 (Int. Finance)",
    emiStarting: "EMI Available",
    feeBreakdown: [
      { label: "Registration Fee (one-time)", amount: "INR 1,000" },
      { label: "Admission Fee (one-off)", amount: "INR 30,000 / 35,000*" },
      { label: "Examination Fee (per year)", amount: "INR 3,000" },
      { label: "Alumni Fee (one-off)", amount: "INR 2,500" },
      { label: "Tuition Fee (per year)", amount: "INR 25,000 (Yr 2: 27k*)" },
    ],
    highlights: [
      "NAAC A+ accredited (3.47 CGPA)",
      "International Finance MBA accredited by ACCA, UK",
      "Ideal for students seeking affordable MBA for global finance careers",
    ],
    accreditations: [
      {
        id: "yen-naac",
        body: "NAAC",
        ribbon: "A+ (3.47 CGPA)",
        title: "NAAC A+ (3.47 CGPA)",
        caption: "Strong institutional quality score of 3.47 CGPA.",
      },
      {
        id: "yen-acca",
        body: "ACCA, UK",
        ribbon: "Accredited",
        title: "ACCA UK Accredited Track",
        caption: "International Finance MBA accredited by ACCA, UK.",
      },
      {
        id: "yen-ugc",
        body: "UGC-DEB",
        ribbon: "Approved",
        title: "Affordable UGC Online MBA",
        caption: "Designed for accessible domestic and global finance careers.",
      },
    ],
  },
];
