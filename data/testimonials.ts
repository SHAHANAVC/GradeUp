export interface Testimonial {
  id: string;
  name: string;
  role: string;
  university: string;
  courseSlug: string;
  quote: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-fin-1",
    name: "Rohan Deshmukh",
    role: "Senior Financial Analyst (Placeholder)",
    university: "Manipal University Jaipur",
    courseSlug: "finance",
    quote:
      "GradeUp's counsellors helped me compare the Finance syllabus and EMI plans across three universities in one call. Studying on weekends let me keep my full-time banking role.",
    rating: 5,
  },
  {
    id: "t-fin-2",
    name: "Ananya Iyer",
    role: "Corporate Treasury Associate (Placeholder)",
    university: "Manipal Academy of Higher Education",
    courseSlug: "finance",
    quote:
      "I was confused between an executive diploma and a UGC-entitled Online MBA in Finance. GradeUp clarified the accreditation and ROI so I could enroll with complete confidence.",
    rating: 5,
  },
  {
    id: "t-fin-3",
    name: "Vikramaditya Nair",
    role: "Audit & Risk Consultant (Placeholder)",
    university: "Sikkim Manipal University",
    courseSlug: "finance",
    quote:
      "From document verification to scholarship eligibility checks, the GradeUp team stayed with me until my LMS login was active. Transparent and zero pushy sales.",
    rating: 5,
  },
  {
    id: "t-lsc-1",
    name: "Karthik Subramanian",
    role: "Supply Chain Planner (Placeholder)",
    university: "Manipal University Jaipur",
    courseSlug: "logistics-and-supply-chain",
    quote:
      "The Logistics & Supply Chain specialization covered procurement analytics and inventory optimization that I immediately applied at my warehouse operations job.",
    rating: 5,
  },
  {
    id: "t-hr-1",
    name: "Meera Kulkarni",
    role: "Talent Acquisition Lead (Placeholder)",
    university: "Sikkim Manipal University",
    courseSlug: "hr",
    quote:
      "GradeUp walked me through the HR Analytics modules and helped me pick an affordable semester-wise payment plan that fit my budget.",
    rating: 5,
  },
  {
    id: "t-mkt-1",
    name: "Siddharth Malhotra",
    role: "Performance Marketing Manager (Placeholder)",
    university: "Manipal Academy of Higher Education",
    courseSlug: "marketing",
    quote:
      "Pairing my digital marketing experience with a formal Online MBA in Marketing gave me the strategic leadership credential I needed for a Head of Growth role.",
    rating: 5,
  },
];
