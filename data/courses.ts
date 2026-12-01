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
      "Build a Career in Moving Goods — Live & Recorded Classes While You Work",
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
        role: "Supply Chain & Operations Manager",
        salaryRange: "End-to-End Flow & Process",
        sectors: ["Manufacturing", "E-Commerce", "Retail"],
        description:
          "Manage the entire flow of materials and products from suppliers to customers while optimizing operations.",
      },
      {
        role: "Procurement / Purchase Manager",
        salaryRange: "Sourcing & Vendor Strategy",
        sectors: ["FMCG", "Automotive", "Pharma"],
        description:
          "Source materials and services, manage vendor relationships, and control purchasing costs.",
      },
      {
        role: "Logistics & Fleet Manager",
        salaryRange: "Transport & Distribution",
        sectors: ["3PL & Shipping", "Warehousing", "D2C"],
        description:
          "Plan and manage transport routes, vehicles, carriers, warehousing, and last-mile delivery.",
      },
      {
        role: "Demand / Supply Planner",
        salaryRange: "Forecasting & S&OP",
        sectors: ["Quick Commerce", "Retail", "Electronics"],
        description:
          "Predict customer demand and plan inventory stock levels accurately.",
      },
      {
        role: "Warehouse & Stock Manager",
        salaryRange: "Fulfillment & Inventory",
        sectors: ["Warehousing", "E-Commerce", "Cold Chain"],
        description:
          "Manage stock accuracy, order fulfillment, and warehouse data keeping.",
      },
      {
        role: "Import / Export & Trade Compliance Executive",
        salaryRange: "Global Trade & Customs",
        sectors: ["Shipping", "Freight Forwarding", "EXIM"],
        description:
          "Manage international shipping documentation, customs clearance, and trade compliance.",
      },
      {
        role: "Supply Chain Analyst & Consultant",
        salaryRange: "Data & Advisory",
        sectors: ["Consulting", "Tech", "Global Enterprises"],
        description:
          "Use data to identify delays, cost inefficiencies, and supply chain improvements.",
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
      "Build a Career in Human Resource Management Without Pausing Your Life",
    heroParagraph1:
      "MBA in HR online courses are 2-year postgraduate degrees that teach you how to effectively recruit, develop, motivate, and manage people. Complete the course in your own time using live and pre-recorded classes while earning a UGC-entitled degree.",
    heroParagraph2:
      "At GradeUp, we partner with over 30 universities from our offices in Kozhikode and Dubai. We don't push any single university—instead, we understand your goals, budget (approx. INR 89,500 – INR 2,59,500), and availability to match you with the best NAAC A+/A++ university and guide you from initial counselling to admission confirmation.",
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
          "Manage people operations, HR policies, and employee support across the organization.",
      },
      {
        role: "Talent Acquisition Manager / Recruiter",
        salaryRange: "Hiring & Employer Brand",
        sectors: ["Tech Startups", "Banking & Finance", "Consultancy"],
        description:
          "Source, assess, quality-check, and recruit top talent for growing teams.",
      },
      {
        role: "Training & Development / Employee Relations Manager",
        salaryRange: "Capability & Culture",
        sectors: ["Retail", "Hospitality", "Enterprise"],
        description:
          "Build employee skill programs while managing engagement, culture, and conflict resolution.",
      },
      {
        role: "Compensation, Payroll & HR Operations Manager",
        salaryRange: "Total Rewards & Compliance",
        sectors: ["BFSI", "MNCs", "GCC Corporates"],
        description:
          "Design pay structures, incentives, and benefits while ensuring accurate payroll and compliance.",
      },
      {
        role: "HR Analyst (People Analytics)",
        salaryRange: "Workforce Data Strategy",
        sectors: ["SaaS", "Consulting", "Startups"],
        description:
          "Use workforce data to guide recruitment, retention, and performance decisions.",
      },
      {
        role: "HR Business Partner / OD Consultant",
        salaryRange: "Executive Advisory",
        sectors: ["India & GCC Corporates", "Advisory"],
        description:
          "Partner with business leaders to align people strategy, culture, and organizational change.",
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
          "Professionals aiming for larger HR or management roles without taking 2 years off work.",
        highlight: "No Career Break",
      },
      {
        title: "HR Executives & Team Leads",
        description:
          "Practitioners with workplace HR experience seeking a formal MBA to step into leadership.",
        highlight: "Step Into HR Management",
      },
      {
        title: "Career Changers & Restarters",
        description:
          "Professionals pivoting from sales, ops, IT, or teaching—or returning after a career break.",
        highlight: "Structured Re-Entry & Pivot",
      },
      {
        title: "Mid-Career, Business Owners & Gulf Residents",
        description:
          "Learners aged 30s/40s+, entrepreneurs managing teams, and residents across Kerala or Dubai studying without relocating.",
        highlight: "Age-Flexible & Location-Free",
      },
    ],
    skills: [
      { name: "Recruitment & Manpower Planning", category: "Talent" },
      { name: "Performance Management", category: "Core" },
      { name: "Compensation & Benefits", category: "Rewards" },
      { name: "Employee Relations & Labour Law", category: "Legal" },
      { name: "Organisational Development & Change", category: "Leadership" },
      { name: "HR Analytics & People Data", category: "Analytics" },
      { name: "Leadership & Negotiation", category: "Communication" },
      { name: "Business Essentials (Finance, Ops, Strategy)", category: "Core" },
    ],
    whyChooseUs: [
      {
        title: "Professional Unbiased Support",
        description:
          "Free academic guidance focused purely on the best recommendation for your career.",
      },
      {
        title: "30+ University Partnerships",
        description:
          "Access Amrita, Manipal University Jaipur, Sikkim Manipal University, GLA, and Yenepoya.",
      },
      {
        title: "Recognised UGC & NAAC Options",
        description:
          "Partnered with UGC-entitled universities carrying strong NAAC A+/A++ ratings.",
      },
      {
        title: "Personalised Recommendations",
        description:
          "Shortlists tailored to your exact budget, weekly availability, and career goals.",
      },
      {
        title: "Full Support Beyond Enrolment",
        description:
          "Assistance with documents, EMI options, LMS onboarding, UAE attestation, and placement support.",
      },
      {
        title: "Offices in Kozhikode & Dubai",
        description:
          "Meet us at HILITE Business Park (Kozhikode) or Century Mall, Al Mamzar (Dubai).",
      },
    ],
  },
  marketing: {
    slug: "marketing",
    specialization: "Marketing",
    h1: "MBA in Marketing Online",
    metaTitle:
      "MBA in Marketing Online – Build a Smart Career, We Will Guide You",
    metaDescription:
      "2-year UGC-entitled MBA in marketing online focusing on consumer awareness, brand development & sales. Compare Amrita, MUJ, SMU, GLA & Yenepoya fees with GradeUp.",
    targetKeyword: "mba in marketing online",
    heroSubheading:
      "Build a Smart Career in Brand, Digital & Sales — We Will Guide You",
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
        role: "Marketing & Brand Manager",
        salaryRange: "Strategy & Brand Equity",
        sectors: ["FMCG", "D2C Brands", "Consumer Tech"],
        description:
          "Oversee marketing strategy, campaigns, spend, and brand image development.",
      },
      {
        role: "Digital Marketing Manager",
        salaryRange: "SEO, Paid & Lifecycle",
        sectors: ["SaaS", "E-Commerce", "Agencies"],
        description:
          "Lead digital marketing efforts across SEO, social media, paid advertising, content, and email.",
      },
      {
        role: "Product / Product Marketing Manager",
        salaryRange: "GTM & Consumer Fit",
        sectors: ["Tech", "FinTech", "Enterprise"],
        description:
          "Ensure products meet consumer needs and connect them effectively to target markets.",
      },
      {
        role: "Market Research & Advertising Manager",
        salaryRange: "Insights & Creative Media",
        sectors: ["Media", "Consulting", "Research Firms"],
        description:
          "Analyse consumers, competition, and trends while managing creative and media agencies.",
      },
      {
        role: "Sales / Business Development & CRM Manager",
        salaryRange: "Revenue & Retention",
        sectors: ["B2B Services", "Telecom", "Retail"],
        description:
          "Expand sales pipelines, client bases, and customer loyalty programs.",
      },
      {
        role: "E-Commerce & Retail Marketing Lead",
        salaryRange: "Omnichannel Growth",
        sectors: ["E-Commerce", "Retail Chains", "D2C"],
        description:
          "Manage online storefronts, omnichannel marketing, and end-to-end customer experience.",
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
        title: "Working, Sales & Digital Pros",
        description:
          "Professionals in sales, digital, or advertising wanting a recognised MBA to step into management without leaving work.",
        highlight: "Advance Without Quitting",
      },
      {
        title: "Career Changers & Mid-Career Learners",
        description:
          "Professionals from IT, teaching, ops, or banking—or learners in their 30s/40s+—transitioning into brand and digital roles.",
        highlight: "Age Is No Barrier",
      },
      {
        title: "Business Owners, Freelancers & Restarters",
        description:
          "Entrepreneurs scaling sales, consultants building credibility, and individuals returning after a career break.",
        highlight: "Grow Revenue & Credibility",
      },
      {
        title: "Gulf & Indian Residents",
        description:
          "Learners in Kerala, Dubai, or anywhere in India/GCC studying online with zero relocation.",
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
        title: "MBA in Marketing (Single Specialism)",
        duration: "24 Months",
        idealFor: "Focused marketing learners at Amrita, MUJ, GLA, or Yenepoya",
        focus:
          "Consumer behaviour, brand management, sales & distribution, marketing research, and CRM.",
      },
      {
        title: "MBA with Marketing (Dual Specialization)",
        duration: "24 Months",
        idealFor: "Professionals pairing Marketing with Finance or HR (SMU, MUJ, Yenepoya)",
        focus:
          "Marketing as primary specialism combined with a second functional area.",
      },
      {
        title: "MBA in Digital Marketing",
        duration: "24 Months",
        idealFor: "Digital specialists (dedicated at MUJ; elective track at Amrita)",
        focus:
          "Digital marketing, social media, e-marketing, media planning, and digital entrepreneurship.",
      },
      {
        title: "MBA in Retail Management",
        duration: "24 Months",
        idealFor: "Retail & e-commerce managers (available at Manipal University Jaipur)",
        focus:
          "Retail marketing, e-retailing, retail CRM, buying, and merchandising.",
      },
      {
        title: "Advertising, Sales, Analytics & International Tracks",
        duration: "24 Months",
        idealFor: "Targeted brand, B2B sales, data-driven marketing, or global expansion roles",
        focus:
          "Advertising & brand management, sales & distribution, marketing analytics, or international marketing.",
      },
    ],
    whyChooseUs: [
      {
        title: "Personalised, Not Sales-Orientated",
        description:
          "Free academic advisory recommending what genuinely fits your needs and circumstances.",
      },
      {
        title: "30+ UGC & NAAC Universities",
        description:
          "Partnered with Amrita, Manipal University Jaipur, Sikkim Manipal University, GLA, and Yenepoya.",
      },
      {
        title: "Comprehensive Support & EMI",
        description:
          "Full support from programme selection and documents to transparent pricing and EMI.",
      },
      {
        title: "Post-Admission & Attestation Support",
        description:
          "Continued help with LMS access, learning resources, UAE attestation, and placement assistance.",
      },
      {
        title: "Offices in Kozhikode & Dubai",
        description:
          "Visit us at HILITE Business Park, Kozhikode or Century Mall, Al Mamzar, Dubai.",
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
