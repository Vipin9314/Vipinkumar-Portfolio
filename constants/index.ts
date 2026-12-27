import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { RxLinkedinLogo } from "react-icons/rx";
import { MdEmail, MdLocationOn } from "react-icons/md";

export const PROFILE = {
  name: "Vipin Kumar",
  firstName: "Vipin",
  lastName: "Kumar",
  initials: "VK",
  title: "Bench Sales Recruiter",
  tagline: "US IT Staffing • Consultant Marketing • Vendor Partnerships",
  location: "Hyderabad, Telangana, India",
  phone: "+91-6396579476",
  phoneHref: "tel:+916396579476",
  whatsappHref: "https://wa.me/916396579476",
  email: "vipin9314@gmail.com",
  emailHref: "mailto:vipin9314@gmail.com",
  linkedin: "https://www.linkedin.com/in/vipin-kumar-gaur-75308b88",
  linkedinDisplay: "linkedin.com/in/vipin-kumar-gaur-75308b88",
  resumePath: "/Vipin_Kumar_Resume.pdf",
  photoPath: "/vipin-photo.jpg",
  summary:
    "Results-oriented US IT Staffing professional with 3+ years of experience running full-cycle Bench sales and consultant marketing. Proven record of sourcing opportunities through job portals and Boolean search, building and expanding Tier-1 vendor relationships, negotiating rates, and placing consultants across C2C, W2, and 1099 engagements. Strong command of compliance documentation (NCA/NDA, background checks, onboarding), pipeline tracking, and KPI reporting in Excel and Google Sheets. Adaptable, detail-oriented communicator who coaches consultants, trains new team members, and consistently meets marketing and submission targets.",
  shortIntro:
    "Driving full-cycle bench sales, Tier-1 vendor partnerships, and high-converting consultant placements across C2C, W2, and 1099 US IT engagements.",
} as const;

export const TICKER_ITEMS = [
  "C2C Engagements",
  "W2 Placements",
  "1099 Contracts",
  "H1B Marketing",
  "OPT & CPT",
  "H4-EAD & L2-EAD",
  "Green Card & US Citizen",
  "Dice",
  "Monster",
  "CareerBuilder",
  "LinkedIn Recruiter",
  "Corp-Corp",
  "Boolean Search",
  "CEIPAL ATS",
  "JobDiva",
  "Tier-1 Vendors",
  "Prime Vendors",
  "Rate Negotiation",
  "Hotlist Distribution",
  "NCA / NDA Compliance",
] as const;

export const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Requirement Sourcing",
    description:
      "Boolean search & advanced filters across Dice, Monster, CareerBuilder, LinkedIn Recruiter & Corp-Corp.",
    accent: "blue",
  },
  {
    step: "02",
    title: "Profile Branding",
    description:
      "Customizing and formatting consultant resumes to match client requirements for higher submittal quality.",
    accent: "cyan",
  },
  {
    step: "03",
    title: "Vendor & Hotlist Outreach",
    description:
      "Cold calling, email marketing & hotlist distribution to prime vendors, implementation partners & Tier-1 clients.",
    accent: "gold",
  },
  {
    step: "04",
    title: "Rate Negotiation",
    description:
      "Negotiating competitive C2C, W2, and 1099 rates to maximize placement success and vendor trust.",
    accent: "amber",
  },
  {
    step: "05",
    title: "Interview Management",
    description:
      "Scheduling interviews, sharing client-specific prep tips, and giving regular feedback to boost performance.",
    accent: "blue",
  },
  {
    step: "06",
    title: "Compliance & Onboarding",
    description:
      "NCA/NDA processing, background checks, documentation, payroll coordination & smooth consultant joining.",
    accent: "emerald",
  },
] as const;

export const HERO_STATS = [
  { number: "3+", label: "Years Experience" },
  { number: "7", label: "Sourcing & ATS Tools" },
  { number: "8", label: "Visa Categories" },
  { number: "3", label: "Engagement Models" },
] as const;

export const SOCIALS = [
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    link: PROFILE.linkedin,
  },
  {
    name: "Email",
    icon: MdEmail,
    link: PROFILE.emailHref,
  },
  {
    name: "WhatsApp",
    icon: FaWhatsapp,
    link: PROFILE.whatsappHref,
  },
  {
    name: "Phone",
    icon: FaPhoneAlt,
    link: PROFILE.phoneHref,
  },
] as const;

export const SKILL_CATEGORIES = [
  {
    category: "Job Portals & Sourcing Platforms",
    accent: "purple",
    skills: [
      "Dice",
      "Monster",
      "CareerBuilder",
      "LinkedIn Recruiter",
      "Corp-Corp",
      "Boolean Search",
    ],
  },
  {
    category: "ATS Tools",
    accent: "cyan",
    skills: ["CEIPAL", "JobDiva (Basic)"],
  },
  {
    category: "Bench Sales Operations",
    accent: "purple",
    skills: [
      "Consultant Marketing",
      "Hotlist Preparation & Distribution",
      "Consultant Placement",
      "Candidate Submissions",
    ],
  },
  {
    category: "Vendor Management",
    accent: "cyan",
    skills: [
      "Vendor Outreach",
      "Vendor Communication",
      "Vendor Relationship Management",
      "Rate Negotiation",
      "Cold Calling",
    ],
  },
  {
    category: "US Staffing Knowledge",
    accent: "purple",
    skills: [
      "C2C",
      "W2",
      "1099",
      "Prime Vendors",
      "Implementation Partners",
      "Direct Clients",
    ],
  },
  {
    category: "Visa Knowledge",
    accent: "cyan",
    skills: [
      "H1B",
      "OPT",
      "CPT",
      "Green Card (GC)",
      "US Citizen",
      "EAD",
      "H4-EAD",
      "L2-EAD",
    ],
  },
  {
    category: "Resume Management",
    accent: "purple",
    skills: [
      "Resume Formatting",
      "Resume Branding",
      "Profile Marketing",
      "Resume Customization",
    ],
  },
  {
    category: "Reporting & Communication",
    accent: "cyan",
    skills: [
      "Advanced MS Excel",
      "Google Sheets",
      "Recruitment Reporting",
      "Email Marketing",
      "Follow-ups",
      "Consultant Availability Tracking",
    ],
  },
  {
    category: "Core Competencies",
    accent: "purple",
    skills: [
      "Full-Cycle Bench Sales",
      "Pipeline Management",
      "Negotiation",
      "Compliance & Documentation",
      "Stakeholder Communication",
      "Market Research",
      "Training & Mentoring",
      "Target-Driven Execution",
    ],
  },
] as const;

export const EXPERIENCE_DATA = [
  {
    role: "Bench Sales Recruiter",
    company: "M9 Consulting Inc.",
    location: "Hyderabad, Telangana, India",
    duration: "Oct 2023 – Present",
    highlights: [
      {
        heading: "Consultant Marketing & Placement",
        points: [
          "Marketed OPT, CPT, H1B, H4-EAD, Green Card, and US Citizen consultants across multiple job boards and vendor channels for C2C, W2, and 1099 roles.",
          "Customized and branded consultant profiles to match each job requirement, maintaining a high submittal ratio and quality of submissions.",
          "Improved the submission-to-interview ratio by implementing more efficient marketing tactics.",
          "Applied Boolean search techniques and advanced portal filters to identify targeted requirements and match them to consultant skill sets.",
          "Prepared and distributed hotlists and used email marketing to keep consultant availability visible to vendors.",
          "Monitored job market trends and adapted marketing strategies accordingly.",
          "Coordinated consultant selection, client onboarding, documentation, and final placement, ensuring a smooth joining process.",
        ],
      },
      {
        heading: "Vendor & Client Relationship Management",
        points: [
          "Developed strong vendor relationships and onboarded new Tier-1 clients, expanding the pool of requirements available to bench consultants.",
          "Engaged in cold calling and direct vendor communication to generate new business.",
          "Negotiated rates with prime vendors, implementation partners, and direct clients to close placements on competitive terms.",
          "Secured a consistent flow of job opportunities for bench consultants through sustained vendor engagement.",
        ],
      },
      {
        heading: "Consultant Lifecycle & Interview Management",
        points: [
          "Managed interview scheduling and prepared consultants with client-specific interview tips.",
          "Provided regular feedback to consultants to strengthen resume quality and interview performance.",
          "Followed up regularly with consultants to keep availability status current.",
          "Tracked marketing activities, submission status, interview feedback, and placement progress to maintain effective pipeline management.",
        ],
      },
      {
        heading: "Compliance, Onboarding & Operations",
        points: [
          "Managed consultant onboarding, NCA/NDA processing, and initial screening.",
          "Ensured compliance with client documentation, background check, and onboarding requirements.",
          "Maintained and updated consultant databases with accurate skill, visa, and contact details.",
          "Coordinated with internal teams on consultant payroll and invoicing support.",
        ],
      },
      {
        heading: "Reporting & Team Contribution",
        points: [
          "Maintained dashboards, trackers, and reports to monitor team and individual KPIs.",
          "Provided training and guidance to new team members.",
        ],
      },
    ],
    technologies: [
      "Dice",
      "Monster",
      "CareerBuilder",
      "LinkedIn Recruiter",
      "Corp-Corp",
      "CEIPAL",
      "JobDiva (Basic)",
      "Boolean Search",
      "C2C / W2 / 1099",
      "MS Excel & Google Sheets",
    ],
  },
] as const;

export const EDUCATION_DATA = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    institution: "A.K.T.U University",
    duration: "2022",
    description:
      "Completed undergraduate engineering degree, building analytical, technical, and problem-solving foundations.",
  },
  {
    degree: "Diploma in Computer Science & Engineering (CSE)",
    institution: "B.T.E University",
    duration: "2019",
    description:
      "Built core foundations in computer science and engineering, supporting strong comprehension of IT consultant profiles and technical requirements.",
  },
  {
    degree: "12th Grade",
    institution: "S.D.D.T School",
    duration: "2015",
    description: "Senior secondary education.",
  },
  {
    degree: "10th Grade",
    institution: "D.B.S.S School",
    duration: "2013",
    description: "Secondary education.",
  },
] as const;

export const ACHIEVEMENTS = [
  {
    title: "Timely Consultant Placements",
    description:
      "Successfully placed multiple consultants within tight client deadlines.",
    category: "Placements",
    tags: ["C2C", "W2", "1099", "Deadlines"],
  },
  {
    title: "Expanded Vendor Network",
    description:
      "Expanded the vendor network and enhanced placement ratios.",
    category: "Vendor Growth",
    tags: ["Tier-1 Clients", "Prime Vendors", "Placement Ratio"],
  },
  {
    title: "Higher Submission-to-Interview Conversion",
    description:
      "Converted consultant submissions into interview opportunities through effective marketing strategies.",
    category: "Marketing",
    tags: ["Profile Branding", "Targeted Outreach", "Interviews"],
  },
  {
    title: "Consistent Opportunity Pipeline",
    description:
      "Built strong vendor relationships and secured consistent job opportunities for bench consultants.",
    category: "Relationships",
    tags: ["Cold Calling", "Vendor Outreach", "Bench Sales"],
  },
  {
    title: "Streamlined Onboarding & Compliance",
    description:
      "Streamlined consultant onboarding and documentation processes to ensure timely placements.",
    category: "Operations",
    tags: ["NCA/NDA", "Background Checks", "Onboarding"],
  },
  {
    title: "Target-Driven Execution",
    description:
      "Consistently achieved marketing and submission targets while maintaining strong vendor relationships.",
    category: "Performance",
    tags: ["KPIs", "Submissions", "Vendor Trust"],
  },
  {
    title: "Daily & Weekly KPI Reporting",
    description:
      "Maintained daily and weekly reports in MS Excel and Google Sheets covering submissions, interviews, and placement progress.",
    category: "Reporting",
    tags: ["MS Excel", "Google Sheets", "Dashboards"],
  },
] as const;

export const FOCUS_AREAS_BY_CATEGORY = [
  {
    category: "Consultant Marketing & Placement",
    data: [
      {
        title: "Multi-Visa Bench Marketing",
        description:
          "Marketed OPT, CPT, H1B, H4-EAD, Green Card, and US Citizen consultants across Dice, Monster, CareerBuilder, LinkedIn Recruiter, and Corp-Corp for C2C, W2, and 1099 roles.",
        tags: ["OPT / CPT", "H1B / H4-EAD", "GC / USC", "C2C / W2 / 1099"],
      },
      {
        title: "Resume Branding & Customization",
        description:
          "Customized and branded consultant profiles to match each job requirement, improving submission-to-interview ratios and maintaining high submittal quality.",
        tags: ["Resume Formatting", "Branding", "Profile Marketing"],
      },
      {
        title: "Hotlist & Email Marketing",
        description:
          "Prepared and distributed hotlists using email marketing campaigns to keep consultant availability visible to vendors and prime partners.",
        tags: ["Hotlists", "Email Marketing", "Availability Tracking"],
      },
      {
        title: "Boolean Search Sourcing",
        description:
          "Applied Boolean search techniques and advanced portal filters to identify targeted requirements and match them precisely to consultant skill sets.",
        tags: ["Boolean Search", "Dice", "Monster", "CareerBuilder"],
      },
    ],
  },
  {
    category: "Vendor Partnerships & Compliance",
    data: [
      {
        title: "Tier-1 Vendor & Client Onboarding",
        description:
          "Developed strong vendor relationships and onboarded new Tier-1 clients through cold calling and direct outreach, expanding requirement flow for bench consultants.",
        tags: ["Tier-1 Clients", "Cold Calling", "Relationship Management"],
      },
      {
        title: "Rate Negotiation & Deal Closure",
        description:
          "Negotiated rates with prime vendors, implementation partners, and direct clients to close placements on competitive terms across C2C, W2, and 1099 models.",
        tags: ["Rate Negotiation", "Prime Vendors", "Direct Clients"],
      },
      {
        title: "Compliance, NCA/NDA & Onboarding",
        description:
          "Managed initial screening, NCA/NDA processing, background checks, client documentation, and coordination with internal teams on payroll and invoicing support.",
        tags: ["NCA/NDA", "Background Checks", "Payroll Support"],
      },
      {
        title: "KPI Dashboards & Team Mentoring",
        description:
          "Maintained CEIPAL, JobDiva, MS Excel, and Google Sheets trackers for daily/weekly KPIs while coaching consultants and training new team members.",
        tags: ["CEIPAL", "Excel", "Google Sheets", "Mentoring"],
      },
    ],
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Navigation",
    data: [
      {
        name: "About Me",
        icon: undefined,
        link: "#about-me",
      },
      {
        name: "Skills",
        icon: undefined,
        link: "#skills",
      },
      {
        name: "Experience",
        icon: undefined,
        link: "#experience",
      },
      {
        name: "Achievements",
        icon: undefined,
        link: "#achievements",
      },
    ],
  },
  {
    title: "Connect",
    data: [
      {
        name: "LinkedIn",
        icon: RxLinkedinLogo,
        link: PROFILE.linkedin,
      },
      {
        name: "WhatsApp",
        icon: FaWhatsapp,
        link: PROFILE.whatsappHref,
      },
      {
        name: "Download Resume",
        icon: undefined,
        link: PROFILE.resumePath,
      },
    ],
  },
  {
    title: "Contact",
    data: [
      {
        name: PROFILE.email,
        icon: MdEmail,
        link: PROFILE.emailHref,
      },
      {
        name: PROFILE.phone,
        icon: FaPhoneAlt,
        link: PROFILE.phoneHref,
      },
      {
        name: PROFILE.location,
        icon: MdLocationOn,
        link: "#contact",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "About",
    link: "#about-me",
  },
  {
    title: "Skills",
    link: "#skills",
  },
  {
    title: "Experience",
    link: "#experience",
  },
  {
    title: "Achievements",
    link: "#achievements",
  },
  {
    title: "Contact",
    link: "#contact",
  },
] as const;
