export interface CourseStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface CareerRole {
  role: string;
  salaryRange: string;
  sectors: string[];
  description: string;
}

export interface PersonaCard {
  title: string;
  description: string;
  highlight: string;
}

export interface MarketingCourseType {
  title: string;
  duration: string;
  idealFor: string;
  focus: string;
}

export interface CourseData {
  slug: string;
  specialization: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  targetKeyword: string;
  heroSubheading: string;
  heroParagraph1: string;
  heroParagraph2: string;
  heroParagraph3?: string;
  eligibility: {
    title: string;
    detail: string;
  }[];
  approachSteps: CourseStep[];
  whatIs: {
    heading: string;
    overview: string;
    benefits: {
      title: string;
      description: string;
    }[];
  };
  careers: CareerRole[];
  thingsToCheck: {
    title: string;
    detail: string;
  }[];
  whoShouldChoose: PersonaCard[];
  skills: {
    name: string;
    category: string;
  }[];
  courseTypes?: MarketingCourseType[];
  whyChooseUs: {
    title: string;
    description: string;
  }[];
}

export const COURSES: Record<string, CourseData> = {
  finance: {
    slug: "finance",
    specialization: "Finance",
    h1: "Online MBA in Finance",
    metaTitle:
      "Online MBA in Finance: Build Your Career Without Pausing Your Life",
    metaDescription:
      "Online MBA in Finance is a UGC-approved postgraduate degree from NAAC-accredited universities. Compare Amrita, MUJ, SMU, GLA & Yenepoya fees (INR 89,500–2,59,500) with GradeUp.",
    targetKeyword: "online mba in finance",
    heroSubheading:
      "Build Your Career in Finance Without Pausing Your Life",
    heroParagraph1:
      "Online MBA in Finance is a UGC approved Postgraduate degree that you can complete from a recognised university, along with working, in a flexible schedule. An online MBA in Finance will teach you about managing finances, investment, banking, corporate finance and risk. This course has the same value as a regular campus MBA. It can be used for employment, government tests and further studies.",
    heroParagraph2:
      "This course can be studied on weekends or in your free time after work. You will attend live and recorded lessons and can appear for examinations either online or at local centres. Offered by NAAC-accredited and UGC-approved universities (recognised by AIU and AICTE), it is valid for private companies, PSUs, PSC exams, and internationally (including UAE with attestation support). Career paths include Financial Analyst, Investment Banker, Credit Manager, Wealth Manager, and Finance Manager.",
    heroParagraph3:
      "GradeUp has partnerships with 30+ recognised universities. We help you decide which university and specialisation are right for you, assist in preparing documents, provide EMI options, and confirm your admission—so you can simply focus on achieving your goal.",
    eligibility: [
      {
        title: "Bachelor's Degree",
        detail:
          "Have an undergraduate degree in any subject (BA, B.Com, BBA, BCA, B.Sc, B.Tech or equivalent) from a recognised university.",
      },
      {
        title: "Minimum Mark",
        detail:
          "Minimum of 50% in undergraduate (45% for reserved candidates). Some universities offer lower minimums—we will check and update the latest details.",
      },
      {
        title: "No Entrance Exam Required",
        detail:
          "Most universities offer direct entry. CAT/MAT scores are not mandatory.",
      },
      {
        title: "Optional Work Experience",
        detail:
          "You can apply as a fresher. However, working professionals gain additional value from real-world experience.",
      },
      {
        title: "Admission for Final Year Students",
        detail:
          "Some universities offer provisional admission for candidates awaiting their final results.",
      },
      {
        title: "Documents Required",
        detail:
          "10th & 12th Certificates, Undergraduate Results, ID Proof, Passport size Photo, and reservation certificates (if applicable).",
      },
    ],
    approachSteps: [
      {
        stepNumber: "01",
        title: "Career Counselling & Course Selection",
        description:
          "We understand in detail your background, career goals, and budget, then decide which specialism is best for you (Finance, Marketing, HR, Business Analytics).",
      },
      {
        stepNumber: "02",
        title: "University Selection",
        description:
          "Compare course costs, accreditations, rankings, and learning methods of 30+ partner universities to identify the most suitable fit for you.",
      },
      {
        stepNumber: "03",
        title: "Documentation & Finance",
        description:
          "We help you gather and verify your documents and assist with setting up affordable EMI options if needed.",
      },
      {
        stepNumber: "04",
        title: "Admission Confirmation",
        description:
          "We stay connected with the university to confirm your admission and support you with LMS access, study materials, and exams.",
      },
    ],
    whatIs: {
      heading: "MBA in Finance, Why Does it Matter?",
      overview:
        "It is a 2-year postgraduate course that teaches how to raise, invest, manage, and protect money within a business. Alongside core management modules like Marketing, Strategy, and Leadership, you learn Corporate Finance, Financial Accounting, Investment, Banking, Taxation, Risk Management, and Financial Markets. Delivered by UGC-approved universities with live/recorded lectures and online exams, it carries equal value to a traditional MBA.",
      benefits: [
        {
          title: "Study & Earn",
          description:
            "Keep your job and salary along with gaining a valuable postgraduate qualification.",
        },
        {
          title: "Affordable Cost",
          description:
            "No costs for relocation, accommodation, or travel. EMI options make it even easier.",
        },
        {
          title: "Flexible",
          description:
            "Attend weekly lessons and watch recorded sessions at convenient times.",
        },
        {
          title: "High Demand",
          description:
            "Strong demand for finance professionals across all sectors including banks and startups.",
        },
        {
          title: "Career Growth",
          description:
            "Supports progression into management roles and higher salary packages.",
        },
        {
          title: "Recognition",
          description:
            "Accepted for government roles, private sector jobs, and further studies (PhD).",
        },
      ],
    },
    careers: [
      {
        role: "Financial Analyst",
        salaryRange: "Competitive Industry CTC",
        sectors: ["Financial Institutions", "FinTechs", "Consultancies"],
        description:
          "Analyse financial data to guide corporate and investment decisions.",
      },
      {
        role: "Investment Banker",
        salaryRange: "Competitive Industry CTC",
        sectors: ["Investment Banks", "M&A Advisory", "Capital Markets"],
        description:
          "Manage mergers, acquisitions, and raising capital within businesses.",
      },
      {
        role: "Finance Manager",
        salaryRange: "Competitive Industry CTC",
        sectors: ["Corporates", "Manufacturing", "IT & SaaS"],
        description:
          "Manage budgets, forecasting, and financial planning for an organisation.",
      },
      {
        role: "Credit Analyst / Credit Manager",
        salaryRange: "Competitive Industry CTC",
        sectors: ["Banks", "NBFCs", "Lending Platforms"],
        description:
          "Evaluate credit applications and manage credit risk within banks and NBFCs.",
      },
      {
        role: "Wealth Manager / Financial Advisor",
        salaryRange: "Competitive Industry CTC",
        sectors: ["Wealth Management", "Private Banking", "Advisory"],
        description:
          "Help individuals and families make sound investment decisions.",
      },
      {
        role: "Risk Manager",
        salaryRange: "Competitive Industry CTC",
        sectors: ["Banks", "Insurance", "Corporates"],
        description:
          "Identify and reduce financial and operational risk within businesses and banks.",
      },
      {
        role: "Treasury Manager",
        salaryRange: "Competitive Industry CTC",
        sectors: ["MNCs", "Conglomerates", "Banking"],
        description:
          "Manage cashflow, liquidity, and corporate funding within a company.",
      },
      {
        role: "Portfolio Manager",
        salaryRange: "Competitive Industry CTC",
        sectors: ["Asset Management", "Mutual Funds", "PMS"],
        description:
          "Manage investment portfolios across equities, bonds, and funds for clients.",
      },
      {
        role: "Bank Manager / Relationship Manager",
        salaryRange: "Competitive Industry CTC",
        sectors: ["Public Sector Banks", "Private Banks"],
        description:
          "Develop and manage relationships with retail and corporate clients in banks.",
      },
      {
        role: "FinTech Analyst",
        salaryRange: "Competitive Industry CTC",
        sectors: ["Digital Payments", "Lending Tech", "WealthTech"],
        description:
          "Apply finance and technology expertise within digital payments, lending, and investment platforms.",
      },
    ],
    thingsToCheck: [
      {
        title: "UGC Approved",
        detail:
          "Ensure that the university you select is UGC approved to conduct the specific course online in the current session.",
      },
      {
        title: "NAAC Rating & NIRF Rankings",
        detail:
          "Higher ratings (A+/A++) and NIRF rankings reflect stronger academic quality and employer trust.",
      },
      {
        title: "Overall Cost & EMI Options",
        detail:
          "Be aware of total costs of the course—including registration, admission, exam, and alumni fees—not just annual tuition.",
      },
      {
        title: "Specialisations",
        detail:
          "Check whether you can study Finance, FinTech, or International Finance, and whether dual specialisations are offered.",
      },
      {
        title: "Learning Style",
        detail:
          "Ensure you can attend live lessons, watch recordings, get query support, and use a reliable LMS.",
      },
      {
        title: "Exam Type",
        detail:
          "Find out if exams can be completed fully online or if physical centre presence is required.",
      },
      {
        title: "Career Support",
        detail:
          "Look for placement options, career support services, and active alumni networks.",
      },
      {
        title: "International Acceptance",
        detail:
          "If working or planning to work abroad, verify international acceptance and availability of UAE attestation and equivalency support.",
      },
    ],
    whoShouldChoose: [
      {
        title: "Accountancy, Banking & Sales Professionals",
        description:
          "Professionals working in accountancy, banking, or sales who want to progress or transition into core finance roles.",
        highlight: "Progress or Switch Roles",
      },
      {
        title: "Commerce & BBA Graduates",
        description:
          "Commerce/BBA graduates looking to specialise deeply in Corporate Finance, Markets, or FinTech.",
        highlight: "Specialise in Finance",
      },
      {
        title: "Fresh Graduates",
        description:
          "Graduates seeking a job-ready MBA qualification at a lower cost than traditional on-campus courses.",
        highlight: "Job-Ready & Affordable",
      },
      {
        title: "NRIs & Gulf Professionals",
        description:
          "Professionals in the UAE and Gulf pursuing an Indian recognised qualification with international acceptance and attestation support.",
        highlight: "UAE Attestation Support",
      },
      {
        title: "Business Owners & Entrepreneurs",
        description:
          "Founders looking to improve fund management, investment decisions, and sustainable business growth.",
        highlight: "Master Fund Management",
      },
      {
        title: "Career Changers",
        description:
          "Professionals from any academic background wanting to move into banking, investment, or FinTech.",
        highlight: "Pivot Into Finance",
      },
    ],
    skills: [
      { name: "Analyse Financial Information", category: "Accounting" },
      { name: "Investment & Portfolio Management", category: "Markets" },
      { name: "Corporate Finance & Budgeting", category: "Core" },
      { name: "Risk Management", category: "Risk" },
      { name: "Financial Modelling & Forecasting", category: "Excel & Data" },
      { name: "Taxation & Regulation", category: "Compliance" },
      { name: "Data Driven Decision Making", category: "Analytics" },
      { name: "Leadership & Communication", category: "Leadership" },
    ],
    whyChooseUs: [
      {
        title: "30+ University Partnerships",
        description:
          "Direct access to UGC approved and NAAC accredited universities across India.",
      },
      {
        title: "Free Academic Advice",
        description:
          "Get honest, personalised guidance on the best course and university for your goals.",
      },
      {
        title: "End–End Admission Support",
        description:
          "Complete assistance from initial application and document prep to admission confirmation.",
      },
      {
        title: "Affordable EMI Options",
        description:
          "Split the cost of your MBA into easy monthly payments with zero hidden charges.",
      },
      {
        title: "Attestation Support",
        description:
          "Dedicated support with UAE attestation and equivalency for Gulf-based learners.",
      },
      {
        title: "Career Support",
        description:
          "Guidance to help you move forward in your finance career.",
      },
      {
        title: "Offices in Kozhikode & Dubai",
        description:
          "Visit our offices in Kozhikode or Dubai anytime to clarify your doubts in person.",
      },
    ],
  },
  "logistics-and-supply-chain": {
    slug: "logistics-and-supply-chain",
    specialization: "Logistics & Supply Chain",
    h1: "Online MBA in Logistics and Supply Chain Management",
    metaTitle:
      "Online MBA in Logistics & Supply Chain Management — Build a Career in Moving Goods",
    metaDescription:
      "2-year UGC approved Online MBA in Logistics & Supply Chain Management. Compare Amrita, MUJ, SMU, GLA & Yenepoya fees (INR 89,500–2,63,500) with GradeUp.",
    targetKeyword: "online mba in logistics and supply chain",
    heroSubheading:
      "Build a Career in Moving Goods",
    heroParagraph1:
      "An Online MBA in Logistics and Supply Chain Management teaches you the ins and outs of managing supplies within a business, from sourcing to delivery. This is a 2-year UGC approved postgraduate degree that you can pursue while working, carrying the same value as a standard on-campus MBA for employment, government examinations, and higher studies.",
    heroParagraph2:
      "With live and recorded lessons, digital learning material, and flexible exams (online or at local centres), you graduate ready for roles such as Supply Chain Manager, Logistics Manager, Procurement Manager, Operations Manager, and Demand Planner across manufacturing, retail, e-commerce, shipping, warehousing, and consulting.",
    heroParagraph3:
      "GradeUp partners with 30+ recognised universities (NAAC accredited, UGC entitled, AIU & AICTE recognised). We help you select the right university and specialisations, prepare your documents, arrange EMI plans, and confirm your admission.",
    eligibility: [
      {
        title: "Undergraduate Degree",
        detail:
          "Any undergraduate degree (BA, B.Com, BBA, BCA, B.Sc, B.Tech or equivalent) from a recognised university. No previous background in logistics or management is required.",
      },
      {
        title: "Minimum Score",
        detail:
          "Usually 50% (or 45% for reserved categories). Some universities may allow lower marks—we provide the latest verified details.",
      },
      {
        title: "Entrance Scores Not Required",
        detail:
          "Most universities allow direct entry, so you don't need to appear for CAT or MAT.",
      },
      {
        title: "Work Experience (Optional)",
        detail:
          "Freshers can join this course; professionals in operations, purchasing, warehouse, shipping, or sales find it especially relatable.",
      },
      {
        title: "Access to Final Year Students",
        detail:
          "If you are awaiting your final-year UG results, some universities allow provisional entry.",
      },
      {
        title: "Documents Required",
        detail:
          "10th/12th certificates, degree marksheets, Proof of Identity, passport-size photograph, and category certificates (if applicable).",
      },
    ],
    approachSteps: [
      {
        stepNumber: "01",
        title: "Career Advice & Selecting Course",
        description:
          "We learn about your background, goals, and budget to decide if Logistics & Supply Chain or another specialism (Finance, Marketing, HR, Business Analytics) fits best.",
      },
      {
        stepNumber: "02",
        title: "Selecting the Suitable University",
        description:
          "Together we compare fees, accreditations, rankings, and learning styles across our 30+ partner universities.",
      },
      {
        stepNumber: "03",
        title: "Document Preparation & Payment Plans",
        description:
          "We help prepare and verify your documents and put an affordable EMI payment plan in place if desired.",
      },
      {
        stepNumber: "04",
        title: "Confirmation of Entry",
        description:
          "We liaise with the university to confirm admission and support you in accessing the LMS, learning resources, and exam details.",
      },
    ],
    whatIs: {
      heading: "Benefits of MBA in Logistics & Supply Chain Management",
      overview:
        "Almost every product we purchase—food, medicine, mobile phones—moves through a supply chain. In this 2-year UGC-entitled postgraduate course, you master procurement & vendor management, inventory & warehousing, transport & distribution (road, rail, sea, air), demand forecasting, supply chain analysis, and international trade alongside core management.",
      benefits: [
        {
          title: "Continue to Earn While You Learn",
          description:
            "Keep your current job and salary while completing your degree at your own pace.",
        },
        {
          title: "No Relocation or Travel Costs",
          description:
            "Save on moving, accommodation, and daily commuting—with easy monthly EMI plans available.",
        },
        {
          title: "Weekly Live & Recorded Sessions",
          description:
            "Attend weekend/evening classes or watch recordings whenever convenient.",
        },
        {
          title: "Future-Proof Industry Demand",
          description:
            "Manufacturing, retail, e-commerce, shipping, and warehousing continuously need skilled supply chain leaders.",
        },
        {
          title: "Executive to Planning & Management",
          description:
            "Transition smoothly from operational execution into strategic planning and leadership roles.",
        },
        {
          title: "Full UGC-Entitled Recognition",
          description:
            "Valid for private sector employment, government roles, and higher studies.",
        },
      ],
    },
    careers: [
      {
        role: "Procurement / Purchase Manager",
        salaryRange: "Sourcing & Vendor Strategy",
        sectors: ["FMCG", "Automotive", "Manufacturing"],
        description:
          "Source materials and services, manage vendor relationships, and manage costs in purchasing.",
      },
      {
        role: "Operations Manager",
        salaryRange: "Process & Efficiency",
        sectors: ["Manufacturing", "Retail", "E-Commerce"],
        description:
          "Improve processes and operations across the business.",
      },
      {
        role: "Supply Chain Manager",
        salaryRange: "End-to-End Material Flow",
        sectors: ["E-Commerce", "FMCG", "Consulting"],
        description:
          "Manage the entire flow of materials and products from suppliers to customers.",
      },
      {
        role: "Logistics Manager",
        salaryRange: "Transport & Delivery",
        sectors: ["Shipping", "3PL", "Warehousing"],
        description:
          "Plan and manage transport, warehousing and delivery.",
      },
      {
        role: "Demand / Supply Planner",
        salaryRange: "Forecasting & Stock",
        sectors: ["Quick Commerce", "Retail", "Electronics"],
        description:
          "Predict demand, and plan stock accordingly.",
      },
      {
        role: "Warehouse & Stock Manager",
        salaryRange: "Inventory & Orders",
        sectors: ["Warehousing", "E-Commerce", "Cold Chain"],
        description:
          "Manage stock and ensure accurate orders and data keeping.",
      },
      {
        role: "Transportation / Fleet Manager",
        salaryRange: "Routes & Carriers",
        sectors: ["Logistics", "Fleet Ops", "Distribution"],
        description:
          "Manage routes, vehicles, transport providers and costs.",
      },
      {
        role: "Import / Export / Trade Compliance Executive",
        salaryRange: "Global Trade & Customs",
        sectors: ["Shipping", "Freight Forwarding", "EXIM"],
        description:
          "Manage documentation, customs and international shipping.",
      },
      {
        role: "Supply Chain Analyst",
        salaryRange: "Data & Cost Optimization",
        sectors: ["Tech", "Consulting", "Retail"],
        description:
          "Use data to identify issues causing delays, inefficiencies in costs and improvements.",
      },
      {
        role: "Supply Chain Consultancy",
        salaryRange: "Strategic Advisory",
        sectors: ["Consulting Firms", "Global Enterprises"],
        description:
          "Advise companies on improving their supply chain.",
      },
    ],
    thingsToCheck: [
      {
        title: "UGC Entitlement",
        detail:
          "Ensure the university offering this course online in the current session is UGC entitled.",
      },
      {
        title: "NAAC Rating / NIRF Ranking",
        detail:
          "High ratings (A+/A++) and strong NIRF rankings indicate high education quality.",
      },
      {
        title: "Specialism Availability",
        detail:
          "Confirm Logistics & Supply Chain Management is offered as a dedicated or Operations specialism in your intake.",
      },
      {
        title: "Cost & Payment Plans",
        detail:
          "Understand the total course cost (INR 89,500 to INR 2,63,500 depending on university) and EMI options.",
      },
      {
        title: "Learning Method & LMS",
        detail:
          "Check curriculum depth, live sessions, recordings, query support, and LMS usability.",
      },
      {
        title: "Examinations",
        detail:
          "Determine whether exams are completed fully online or at a local exam centre.",
      },
      {
        title: "Career Support",
        detail:
          "Verify placement assistance, career advice, and active alumni networks.",
      },
      {
        title: "International Recognition",
        detail:
          "If working or planning to work abroad, enquire about UAE attestation and equivalence support.",
      },
    ],
    whoShouldChoose: [
      {
        title: "Operations, Warehouse & Shipping Pros",
        description:
          "Professionals in operations, purchasing, warehousing, shipping, sales, or manufacturing aiming to progress or switch roles.",
        highlight: "Progress Into Management",
      },
      {
        title: "Graduates From Any Background",
        description:
          "Commerce, BBA, engineering, or any stream graduates seeking a job-ready management qualification.",
        highlight: "No Logistics Background Needed",
      },
      {
        title: "Fresh Graduates",
        description:
          "Recent graduates wanting a recognised postgraduate degree at a much lower cost than on-campus programs.",
        highlight: "Affordable Postgraduate Track",
      },
      {
        title: "NRIs & Gulf Professionals",
        description:
          "Working professionals in the Gulf seeking an Indian UGC-entitled qualification with UAE attestation support.",
        highlight: "UAE Attestation Support",
      },
      {
        title: "Business Owners & Entrepreneurs",
        description:
          "Founders looking to improve how they manage suppliers, inventory stock, and customer delivery.",
        highlight: "Optimize Your Supply Chain",
      },
    ],
    skills: [
      { name: "Analysis of Supply Chains (Excel & Data)", category: "Analytics" },
      { name: "Risk Management & Disruption Planning", category: "Risk" },
      { name: "Demand Forecasting & Planning", category: "Planning" },
      { name: "Procurement & Vendor Management", category: "Core" },
      { name: "Inventory & Warehouse Management", category: "Operations" },
      { name: "Transport & Distribution Routing", category: "Logistics" },
      { name: "Improving Costs & Lean Processes", category: "Efficiency" },
      { name: "Leadership & Communication", category: "Leadership" },
    ],
    whyChooseUs: [
      {
        title: "30+ University Partnerships",
        description:
          "Direct access to UGC entitled and NAAC accredited universities across India.",
      },
      {
        title: "Free Academic Advice",
        description:
          "Personalised, honest advice to find the best course and university for you.",
      },
      {
        title: "End-to-End Support",
        description:
          "Full support from your initial query and document checks to confirmation of entry.",
      },
      {
        title: "Support with UAE Attestation",
        description:
          "Dedicated assistance with UAE attestation and international equivalence.",
      },
      {
        title: "Support with Placements",
        description:
          "Guidance and career advice as you move toward your next supply chain role.",
      },
      {
        title: "Offices in Kozhikode & Dubai",
        description:
          "Visit our Kozhikode or Dubai office anytime to clear all your doubts in person.",
      },
    ],
  },
  hr: {
    slug: "hr",
    specialization: "HR",
    h1: "MBA in HR Online Course",
    metaTitle:
      "MBA in HR Online Course: Build a Career Without Pausing Your Life",
    metaDescription:
      "2-year UGC-entitled MBA in HR online courses. Compare Amrita, MUJ, SMU, GLA & Yenepoya fees (INR 89,500–2,59,500), eligibility & career scope with GradeUp.",
    targetKeyword: "mba in hr online courses",
    heroSubheading:
      "Build a Career Without Pausing Your Life",
    heroParagraph1:
      "MBA in HR online courses are 2-year postgraduate courses that teach students how to effectively recruit, develop, motivate and manage people. Students can complete this course in their own time, using live and pre-recorded classes, and still gain a degree entitled by the UGC.",
    heroParagraph2:
      "At Grade Up, we help students and working professionals make the best choice for an online recognised degree. Based in Kozhikode and Dubai with 30+ university partnerships, we do not push a particular university—instead, we understand your goals, budget (approx. INR 89,500 – INR 2,59,500) and availability to match you with the best NAAC A+/A++ university from initial counselling to final admission confirmation.",
    heroParagraph3:
      "What to expect: 2 years duration (4 semesters, extendable up to 4 years at Amrita & MUJ), live + pre-recorded classes with clarifications, minimum 50% graduation eligibility (no work experience mandatory), plus free academic guidance, application support, EMI options and placement support.",
    eligibility: [
      {
        title: "Qualifications",
        detail:
          "A 3-year undergraduate degree from a recognised university (10+2+3) in any stream—no prior business or commerce background required.",
      },
      {
        title: "Minimum Marks",
        detail:
          "Normally a minimum of 50% in your degree (Manipal University Jaipur accepts 45% for reserved categories).",
      },
      {
        title: "Accessible to Final Year Students",
        detail:
          "Apply in your final year using your last completed semester results, and submit the final marksheet after graduation.",
      },
      {
        title: "Work Experience",
        detail:
          "Not required at partner universities, though work experience can be advantageous (e.g. at Amrita).",
      },
      {
        title: "Entrance Exams",
        detail:
          "Not required in most cases; Manipal University Jaipur allows optional CAT/MAT/GMAT scores.",
      },
      {
        title: "Overseas Qualifications & Documents",
        detail:
          "International qualifications require an AIU equivalence certificate. Keep 10th/12th certificates, ID proof (Aadhaar for Indian applicants at some universities), photo, and mark sheets ready.",
      },
    ],
    approachSteps: [
      {
        stepNumber: "01",
        title: "Choose a Course",
        description:
          "We identify whether an Online MBA in Human Resource Management is right for you, or if another specialisation fits better.",
      },
      {
        stepNumber: "02",
        title: "Choose a University",
        description:
          "Based on your budget, availability, and career goals, we shortlist universities with clear comparisons of fees, rankings, and curriculum.",
      },
      {
        stepNumber: "03",
        title: "Document Preparation & Payments",
        description:
          "We support you with preparing documents and explain total course costs and flexible EMI options.",
      },
      {
        stepNumber: "04",
        title: "Admission Confirmation & Beyond",
        description:
          "We follow up until your place is confirmed, then support you with LMS access, UAE attestation, and placement assistance—at zero counselling cost.",
      },
    ],
    whatIs: {
      heading: "What is an Online MBA in HR?",
      overview:
        "An Online MBA in Human Resource Management is a 2-year Master's course. Year 1 builds core business skills (management, accounting, marketing, finance, operations, communication), while Year 2 focuses on HR specialisations including recruitment, performance management, compensation, labour laws, and employee relations—with full UGC-entitled equivalence to regular campus degrees.",
      benefits: [
        {
          title: "Earn While Studying",
          description:
            "Keep your current salary while attending live weekend and pre-recorded classes.",
        },
        {
          title: "Apply Concepts Next Day",
          description:
            "Put people analytics, performance review, and HR frameworks into practice at work immediately.",
        },
        {
          title: "UGC-Entitled Equivalence",
          description:
            "Recognised across India and GCC countries for corporate, PSU, and higher-study progression.",
        },
        {
          title: "Flexible 2 to 4 Year Completion",
          description:
            "Standard 4-semester duration with extension options up to 4 years at universities like Amrita and MUJ.",
        },
      ],
    },
    careers: [
      {
        role: "HR Manager / HR Generalist",
        salaryRange: "People Operations & Policy",
        sectors: ["IT / ITeS", "Healthcare", "Manufacturing"],
        description:
          "Managing people operations, policies and answering employee queries.",
      },
      {
        role: "Talent Acquisition Manager / Recruiter",
        salaryRange: "Hiring & Employer Brand",
        sectors: ["Tech Startups", "Banking & Finance", "Consultancy"],
        description:
          "Finding, assessing, quality checking and recruiting suitable talents for the company.",
      },
      {
        role: "Training and Development Manager",
        salaryRange: "Learning & Upskilling",
        sectors: ["IT / ITeS", "Retail", "Enterprise"],
        description:
          "Creating training plans to develop employee skills.",
      },
      {
        role: "Employee Relations Manager",
        salaryRange: "Engagement & Culture",
        sectors: ["Hospitality", "Manufacturing", "Retail"],
        description:
          "Managing conflicts, employee issues, employee engagement and culture.",
      },
      {
        role: "Compensation and Benefits Analyst",
        salaryRange: "Total Rewards",
        sectors: ["BFSI", "MNCs", "GCC Corporates"],
        description:
          "Designing pay structures, incentives and benefits.",
      },
      {
        role: "HR Operations Manager / Payroll Specialist",
        salaryRange: "Payroll & Compliance",
        sectors: ["IT / ITeS", "Healthcare", "Start-ups"],
        description:
          "Ensuring payroll, records and compliance are accurate and timely.",
      },
      {
        role: "HR Analyst (People Analytics)",
        salaryRange: "Workforce Data Strategy",
        sectors: ["SaaS", "Consulting", "Banking & Finance"],
        description:
          "Using workforce data to make informed decisions on recruitment, retention and performance.",
      },
      {
        role: "HR Business Partner",
        salaryRange: "Strategic Alignment",
        sectors: ["India & GCC Corporates", "MNCs"],
        description:
          "Collaborating with business leaders to ensure people strategies align with business goals.",
      },
      {
        role: "HR Consultant / Organisational Development Specialist",
        salaryRange: "Advisory & Change",
        sectors: ["Consultancy", "Enterprise", "Start-ups"],
        description:
          "Giving advice to companies on organisation, culture and required changes.",
      },
    ],
    thingsToCheck: [
      {
        title: "UGC Entitlement (deb.ugc.ac.in)",
        detail:
          "Verify the specific Online MBA in HR course is UGC entitled for the current academic year.",
      },
      {
        title: "Accreditations & Rankings",
        detail:
          "Check NAAC grade (A+/A++) and NIRF ranking as indicators of institutional quality.",
      },
      {
        title: "Course Curriculum Depth",
        detail:
          "Confirm coverage of recruitment, performance, compensation, labour laws, change management, and people analytics—plus single vs. dual specialism.",
      },
      {
        title: "Total Cost & EMI",
        detail:
          "Add registration, admission, exam, and alumni fees to tuition, and check EMI/scholarship options.",
      },
      {
        title: "Learning Method",
        detail:
          "Look for live classes, pre-recorded lectures, an intuitive LMS, and timely doubt clearing.",
      },
      {
        title: "Exams & Flexibility",
        detail:
          "Check online vs. centre exam modes, attempt limits, and up to 4-year completion windows.",
      },
      {
        title: "International Recognition",
        detail:
          "Verify WES assessment and UAE attestation support if working or planning to work abroad.",
      },
      {
        title: "Support & Transparency",
        detail:
          "Choose a university and advisory desk that gives clear, honest answers upfront.",
      },
    ],
    whoShouldChoose: [
      {
        title: "Working Professionals",
        description:
          "Want to progress in your career or take on a larger role, but cannot take 2 years out of work to study.",
        highlight: "No Career Break",
      },
      {
        title: "HR Executives / Team Leads",
        description:
          "Have gained practical knowledge by working in human resource management, and want a formal qualification to move into management.",
        highlight: "Step Into Management",
      },
      {
        title: "Career Changers",
        description:
          "Have worked in sales, operations, teaching or IT and are interested in working with people.",
        highlight: "Pivot Into HR",
      },
      {
        title: "Mid-Career or Senior Learners (30s, 40s+)",
        description:
          "If you have always wanted to do an MBA, with this flexible course age does not matter—only your degree and minimum marks.",
        highlight: "Age Does Not Matter",
      },
      {
        title: "Individuals Returning After Career Break",
        description:
          "A recognised structured qualification can give you more confidence to get back into work.",
        highlight: "Confident Re-Entry",
      },
      {
        title: "Business Owners & Managers",
        description:
          "If you have a team, having good people skills can directly improve business performance.",
        highlight: "Lead Teams Better",
      },
      {
        title: "Learners in the Gulf & Across India",
        description:
          "No need to relocate—whether you are in Kerala, Dubai or elsewhere, you can study from your comfortable space.",
        highlight: "Study From Anywhere",
      },
    ],
    skills: [
      { name: "Recruitment & Manpower Planning", category: "Talent" },
      { name: "Performance Management", category: "Core" },
      { name: "Compensation & Benefits", category: "Rewards" },
      { name: "Employee Relations & Labour Law", category: "Legal" },
      { name: "Organisational Development & Change", category: "Leadership" },
      { name: "HR Analytics & People Data", category: "Analytics" },
      { name: "Leadership & Communication", category: "Communication" },
      { name: "Business Skills (Finance, Marketing, Ops, Strategy)", category: "Core" },
    ],
    whyChooseUs: [
      {
        title: "Professional Unbiased Support",
        description:
          "We provide free academic guidance and make sure to give you the best recommendation for you.",
      },
      {
        title: "Wide Range of Options (30+ Universities)",
        description:
          "Partnerships with 30+ universities including Amrita, Manipal University Jaipur, Sikkim Manipal University, GLA and Yenepoya.",
      },
      {
        title: "Recognised Options (UGC & NAAC A+/A++)",
        description:
          "Partnerships with UGC entitled universities carrying high NAAC accreditation (minimum A+ grade).",
      },
      {
        title: "Personalised Recommendations",
        description:
          "We shortlist options based on your budget, availability and career goals.",
      },
      {
        title: "Full Support",
        description:
          "Support with choosing the course, preparing documents, understanding costs and confirming your place.",
      },
      {
        title: "Affordable and EMI Options",
        description:
          "Clear pricing (INR 89,500–INR 2,59,500) and easy monthly EMI payment options.",
      },
      {
        title: "Support Beyond Enrolment",
        description:
          "Support with your learning platform, resources, UAE attestation and placements—plus offices in Kozhikode & Dubai.",
      },
    ],
  },
  marketing: {
    slug: "marketing",
    specialization: "Marketing",
    h1: "MBA in Marketing Online",
    metaTitle:
      "MBA in Marketing Online – Build a Smart, We Will Guide You",
    metaDescription:
      "2-year UGC-entitled MBA in marketing online focusing on consumer awareness, brand development & sales. Compare Amrita, MUJ, SMU, GLA & Yenepoya fees with GradeUp.",
    targetKeyword: "mba in marketing online",
    heroSubheading:
      "Build a Smart, We Will Guide You",
    heroParagraph1:
      "MBA in marketing online is a two-year post-graduate programme focusing on consumer awareness, brand development, and sales. Classes are delivered both live and via pre-recorded sessions so you can study while continuing to work—and graduate with a UGC-entitled qualification.",
    heroParagraph2:
      "GradeUp is an educational advisory business with offices in Kozhikode and Dubai and links with 30+ recognised universities. We do not promote any single university for personal advantage; instead, we match you to the right programme based on your aims, finances, and lifestyle—supporting you from initial consultation to admission confirmation.",
    eligibility: [
      {
        title: "Qualifications (10+2+3)",
        detail:
          "A three-year graduate degree from a recognised university in any discipline (arts, science, engineering, or commerce).",
      },
      {
        title: "Percentage",
        detail:
          "Usually a minimum 50% overall degree result (e.g. Manipal University Jaipur accepts 45% for reserved category graduates).",
      },
      {
        title: "Final Year Students",
        detail:
          "Generally eligible to apply in your final year using the results of your last completed semester.",
      },
      {
        title: "Work Experience",
        detail:
          "Not essential at partner universities, though beneficial in sales, digital marketing, and advertising.",
      },
      {
        title: "Entrance Test",
        detail:
          "Typically no entrance test required (at Manipal University Jaipur, CAT/MAT/GMAT scores can optionally be submitted).",
      },
      {
        title: "Overseas Graduates & Documents",
        detail:
          "International qualifications require an AIU equivalence certificate. Keep 10th/12th certificates, ID card (Aadhaar for Indian applicants at MUJ), and passport photo ready.",
      },
    ],
    approachSteps: [
      {
        stepNumber: "01",
        title: "Programme Selection",
        description:
          "We discuss your career goals, aspirations, and lifestyle to confirm if an Online MBA in Marketing Management or another specialism fits best.",
      },
      {
        stepNumber: "02",
        title: "University Selection",
        description:
          "Considering your finances, lifestyle, and goals, we identify suitable universities and explain their distinguishing features.",
      },
      {
        stepNumber: "03",
        title: "Documentation & Costs",
        description:
          "We help prepare and submit required documents and explain total costs and EMI facilities transparently.",
      },
      {
        stepNumber: "04",
        title: "Admission & Post-Entry Support",
        description:
          "Once admitted, we follow up and support you with your LMS, resources, UAE attestation, and placement assistance.",
      },
    ],
    whatIs: {
      heading: "What is an Online MBA in Marketing Management?",
      overview:
        "This 2-year Master's programme combines core Year 1 business disciplines (management, economics, accountancy, finance, operations, business communication) with deep Year 2 marketing specialisms and a final project. Delivered fully online via live and pre-recorded lessons with UGC-entitled parity, it lets you apply new marketing frameworks to live campaigns the very next day.",
      benefits: [
        {
          title: "Immediate Workplace Application",
          description:
            "Apply consumer insights, brand positioning, and sales frameworks to your campaigns the very next day.",
        },
        {
          title: "Live & Pre-Recorded Flexibility",
          description:
            "Attend live sessions or catch up on recordings around full-time work commitments.",
        },
        {
          title: "UGC-Entitled Equivalence",
          description:
            "Regarded as equivalent to regular on-campus MBA degrees for corporate and leadership roles.",
        },
        {
          title: "Affordable With EMI Plans",
          description:
            "Total fees range from ₹89,500 to ₹2,59,500 across top partner universities with easy monthly EMIs.",
        },
      ],
    },
    careers: [
      {
        role: "Marketing Manager",
        salaryRange: "Strategy & Campaigns",
        sectors: ["FMCG", "Consumer Tech", "Services"],
        description:
          "Overseeing marketing strategy, campaigns and expenditure.",
      },
      {
        role: "Brand Manager",
        salaryRange: "Brand Equity",
        sectors: ["FMCG", "D2C Brands", "Retail"],
        description:
          "Controlling and developing a brand's image and memory.",
      },
      {
        role: "Digital Marketing Manager",
        salaryRange: "SEO, Paid & Content",
        sectors: ["SaaS", "E-Commerce", "Agencies"],
        description:
          "Leading digital marketing efforts including SEO, social media, paid advertising, content and email.",
      },
      {
        role: "Product / Product Marketing Manager",
        salaryRange: "GTM & Consumer Fit",
        sectors: ["Tech", "FinTech", "Enterprise"],
        description:
          "Ensuring that a product meets consumer needs and connecting them.",
      },
      {
        role: "Market Research Analyst",
        salaryRange: "Consumer & Trend Insights",
        sectors: ["Consulting", "Research Firms", "FMCG"],
        description:
          "Analysing consumers, competition and trends to ensure decisions are fact based.",
      },
      {
        role: "Advertising Manager",
        salaryRange: "Creative & Media Planning",
        sectors: ["Media", "Advertising Agencies", "Brands"],
        description:
          "Managing creative, media planning and advertising agencies.",
      },
      {
        role: "Sales / Business Development Manager",
        salaryRange: "Revenue & Alliances",
        sectors: ["B2B Services", "Telecom", "Enterprise"],
        description:
          "Expanding sales, client bases and business alliances.",
      },
      {
        role: "CRM / Customer Experience Manager",
        salaryRange: "Retention & Loyalty",
        sectors: ["Retail", "Hospitality", "SaaS"],
        description:
          "Ensuring customers are satisfied and continue to remain loyal.",
      },
      {
        role: "E-Commerce & Retail Marketing",
        salaryRange: "Online Store & CX",
        sectors: ["E-Commerce", "Retail Chains", "D2C"],
        description:
          "Managing an online store and both marketing and the customer experience.",
      },
      {
        role: "Senior Management & Entrepreneurship",
        salaryRange: "Leadership & Business",
        sectors: ["Startups", "Own Businesses", "Corporates"],
        description:
          "Graduates often set up their own businesses; GradeUp also supports placements (without guaranteeing employment).",
      },
    ],
    thingsToCheck: [
      {
        title: "Specific Programme UGC Entitlement",
        detail:
          "Verify the exact online marketing programme on the UGC Distance Education Bureau portal for the current academic year.",
      },
      {
        title: "University Accreditations & Rankings",
        detail:
          "Check NAAC rating (A+/A++) and NIRF position as indicators of overall quality.",
      },
      {
        title: "Marketing Specialism Depth",
        detail:
          "Check whether the syllabus covers consumer behaviour, brand management, digital marketing, sales & distribution, research, and CRM—and single vs. double specialism.",
      },
      {
        title: "Practical Experience",
        detail:
          "Look for live projects, case studies, and simulated marketing campaigns.",
      },
      {
        title: "Overall Cost & EMI",
        detail:
          "Include registration, admission, examination, and alumni fees alongside tuition, and check EMI/scholarships.",
      },
      {
        title: "Learning Methods & Delivery",
        detail:
          "Ensure live + pre-recorded classes, reliable LMS access, and responsive query support.",
      },
      {
        title: "Examination Procedures",
        detail:
          "Verify online vs. centre exam format, attempt rules, and up to 4-year completion windows.",
      },
      {
        title: "International Recognition & Attestation",
        detail:
          "Check WES assessment and UAE attestation support if planning to work overseas.",
      },
    ],
    whoShouldChoose: [
      {
        title: "Working Professionals",
        description:
          "You wish to advance your career but are unable to suspend work and income in order to study.",
        highlight: "Advance Without Quitting",
      },
      {
        title: "Sales, Digital or Advertising Professionals",
        description:
          "Having gained experience in these fields, you desire a recognised qualification in order to move into management.",
        highlight: "Step Into Management",
      },
      {
        title: "Career Changers",
        description:
          "You are currently working in teaching, operations, IT or banking and wish to transition into brand, digital and/or management roles.",
        highlight: "Pivot Into Marketing",
      },
      {
        title: "Mid & Senior Career Professionals",
        description:
          "Aged 30s, 40s and above—always wanted to achieve an MBA, and age is not a determining factor for entry.",
        highlight: "Age Is No Barrier",
      },
      {
        title: "Business Owners & Entrepreneurs",
        description:
          "Whether you own a retail outlet, clinic, business or start-up, marketing knowledge is highly relevant to sales.",
        highlight: "Grow Your Business",
      },
      {
        title: "Individuals Returning After Career Break",
        description:
          "Structured and recognised qualifications can help you confidently re-enter the workforce.",
        highlight: "Confident Re-Entry",
      },
      {
        title: "Freelancers & Consultants",
        description:
          "An official MBA enhances credibility when approaching larger clients or applying for full-time employment.",
        highlight: "Build Client Credibility",
      },
      {
        title: "Gulf & Indian Residents",
        description:
          "As this is an online programme, there is no necessity to relocate—study from Kerala, Dubai or elsewhere.",
        highlight: "Study From Anywhere",
      },
    ],
    skills: [
      { name: "Consumer Awareness & Insights", category: "Research" },
      { name: "Brand Development & Reputation", category: "Core" },
      { name: "Digital Marketing Strategy & Analytics", category: "Growth" },
      { name: "Marketing Research & Analysis", category: "Analytics" },
      { name: "Advertising & Media Planning", category: "Creative" },
      { name: "Sales & Distribution Management", category: "Revenue" },
      { name: "Customer Relationship Management (CRM)", category: "Retention" },
      { name: "Retail & International Marketing", category: "Global" },
      { name: "Strategic Thinking & Leadership", category: "Leadership" },
      { name: "Business Essentials (Finance, HR, Ops)", category: "Core" },
    ],
    courseTypes: [
      {
        title: "MBA in Marketing",
        duration: "24 Months",
        idealFor: "Amrita, Manipal University Jaipur, GLA and Yenepoya",
        focus:
          "Exclusively focused on marketing: consumer behaviour, brand management, sales & distribution, marketing research and CRM.",
      },
      {
        title: "MBA with Marketing (Dual Specialization)",
        duration: "24 Months",
        idealFor: "Sikkim Manipal University, Manipal University Jaipur & Yenepoya (Marketing + Finance)",
        focus:
          "Marketing is always the first part of this double specialism, paired with a second functional specialism.",
      },
      {
        title: "MBA in Digital Marketing",
        duration: "24 Months",
        idealFor: "Manipal University Jaipur (standalone) & Amrita (optional specialism)",
        focus:
          "Predominantly digital orientated: digital marketing, social media, e-marketing, media planning and digital entrepreneurship.",
      },
      {
        title: "MBA in Retail Management",
        duration: "24 Months",
        idealFor: "Available at Manipal University Jaipur",
        focus:
          "Retail marketing, e-retailing, retail customer relationship management, sales & distribution, retail buying and merchandising.",
      },
      {
        title: "Advertising & Brand Specialism",
        duration: "24 Months",
        idealFor: "Creative & brand-focused marketing careers",
        focus:
          "Advertising and brand management, advertising management and sales promotion or marketing communications.",
      },
      {
        title: "Sales & Distribution",
        duration: "24 Months",
        idealFor: "Those aiming for a sales or business development career",
        focus:
          "Emphasises sales and distribution management together with fundamental supply chain knowledge.",
      },
      {
        title: "Research & Analytics Focus",
        duration: "24 Months",
        idealFor: "Learners wishing to work in research, analysis and strategy",
        focus:
          "Marketing research and data-driven marketing where available across intakes.",
      },
      {
        title: "International Marketing Specialism",
        duration: "24 Months",
        idealFor: "Optional specialism at Manipal University Jaipur",
        focus:
          "Analyses how and where brands develop and expand internationally.",
      },
    ],
    whyChooseUs: [
      {
        title: "Personalised, Not Sales Orientated",
        description:
          "We provide free academic advisory and make recommendations based on your needs and circumstances.",
      },
      {
        title: "Extensive University Range",
        description:
          "Links with over 30+ universities including Amrita, Manipal University Jaipur, Sikkim Manipal University, GLA and Yenepoya.",
      },
      {
        title: "UGC & NAAC Recognised",
        description:
          "We work exclusively with UGC entitled and NAAC accredited universities.",
      },
      {
        title: "Personalized Matching",
        description:
          "Universities are identified according to your financial position, lifestyle and career aspirations.",
      },
      {
        title: "Comprehensive Support",
        description:
          "We support you from programme selection through to documentation, costs and admission confirmation.",
      },
      {
        title: "Affordable & EMI Enabled",
        description:
          "Transparent pricing (₹89,500–₹2,59,500) and flexible EMI facilities are available.",
      },
      {
        title: "Post Admission Support",
        description:
          "Support with your learning portal (LMS), programme resources, UAE attestation and placement assistance.",
      },
      {
        title: "Presence at Two Locations",
        description:
          "Based in Kozhikode (HILITE Business Park) and Dubai (Century Mall, Al Mamzar) so you can reach us whenever you need.",
      },
    ],
  },
};

export function getCourseBySlug(slug: string): CourseData | undefined {
  return COURSES[slug];
}

export function getAllCourseSlugs(): string[] {
  return Object.keys(COURSES);
}
