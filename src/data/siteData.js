/**
 * Centralized Dynamic Architecture & Data Tokens
 * 2nd Venture LLC — Technical Staffing & Workforce Solutions
 */

export const siteData = {
  company: {
    name: "2nd Venture LLC",
    tagline: "Connecting Businesses with Exceptional Technical Talent",
    brandStatement: "2ND VENTURE LLC — CONNECTING BUSINESSES WITH EXCEPTIONAL TECHNICAL TALENT",
    shortDescription: "2nd Venture LLC helps organizations build stronger technology teams through reliable IT staffing, technical recruitment, direct-hire placement, and flexible workforce solutions tailored to their business needs.",
    experienceYears: 6,
    experienceDisplay: "6 Years",
    stats: [
      { label: "Industry Experience", value: "6 Years", highlight: "Established Practice" },
      { label: "Staffing Coverage", value: "Nationwide", highlight: "Coast-to-Coast Reach" },
      { label: "Engagement Models", value: "Transparent", highlight: "Direct Hire & Augmentation" },
      { label: "Specialization", value: "Technical & IT", highlight: "Engineers, Architects & Leads" }
    ]
  },

  // 1. Navigation Items (100% Aligned with Website Sequential Flow)
  navigation: [
    { name: "Clients", href: "#partners" },
    { name: "Services", href: "#services" },
    { name: "Why Us", href: "#why-choose-us" },
    { name: "Process", href: "#process" },
    { name: "About", href: "#about" },
    { name: "Reviews", href: "#testimonials" },
    { name: "FAQ", href: "#faq" }
  ],

  // 2. Hero Section (Staffing-Only Positioning)
  hero: {
    preTitle: "IT STAFFING & WORKFORCE SOLUTIONS",
    headlinePrimary: "Connecting Businesses with",
    headlineSeparator: "",
    headlineSecondary: "Exceptional Technical Talent",
    subtitle: "2nd Venture LLC helps organizations build stronger technology teams through reliable IT staffing, technical recruitment, direct-hire placement, and flexible workforce solutions tailored to their business needs.",
    ctaText: "Hire Technical Talent",
    ctaLink: "#contact",
    secondaryCtaText: "Explore Staffing Solutions",
    secondaryCtaLink: "#services",
    tertiaryCtaText: "Contact Our Recruitment Team",
    tertiaryCtaLink: "#contact",
    heroImage: "/images/hero-technical-staffing.jpg",
    heroImageAlt: "2nd Venture LLC enterprise technical staffing and recruitment team in executive consultation",
    highlights: [
      "Rigorous Technical Vetting",
      "Direct Hire & Team Augmentation",
      "Rapid Candidate Sourcing"
    ]
  },

  // 3. About Section (Staffing & Recruitment Provider)
  aboutUs: {
    badge: "About 2nd Venture LLC",
    experienceYears: "6 Years",
    title: "6 Years of Dependable IT Staffing & Technical Recruitment",
    lead: "2nd Venture LLC is a specialized technical staffing and workforce solutions firm. We help enterprise organizations, mid-market businesses, and high-growth engineering teams source, evaluate, and retain qualified technical professionals.",
    mission: {
      title: "Recruitment Mission",
      statement: "To deliver reliable workforce solutions and connect organizations with skilled technical professionals through transparent, efficient, and quality-driven hiring workflows."
    },
    experience: {
      title: "6 Years of Staffing Excellence",
      description: "Delivering qualified technical talent across direct-hire placement, permanent recruiting, and team augmentation nationwide."
    },
    specialization: {
      title: "Technical Talent Specialization",
      description: "Our recruitment recruiters and technical screening leads evaluate talent across key software and infrastructure disciplines.",
      tags: [
        "Full-Stack & Backend Developers",
        "Cloud & DevOps Engineers",
        "Data Engineers & Architects",
        "QA & Test Automation Engineers",
        "Systems & Security Specialists",
        "Technical Product & Project Leads"
      ]
    },
    security: {
      title: "Vetting Rigor & Confidentiality",
      description: "Comprehensive background screening, structured technical assessments, transparent candidate profiles, and mutual NDAs on every staffing engagement."
    }
  },

  // 4. Staffing Services (The 4 Core Staffing Categories)
  services: {
    badge: "Staffing Solutions",
    title: "Specialized Technical Staffing Services",
    subtitle: "Flexible, efficient recruitment and workforce solutions designed to meet your project deadlines, skill requirements, and hiring goals.",
    categories: ["All", "Technical Staffing", "Talent Acquisition", "Direct-Hire Recruitment", "IT Team Augmentation"],
    items: [
      {
        id: "technical-staffing",
        title: "Technical Staffing",
        category: "Technical Staffing",
        icon: "Users",
        color: "blue",
        shortDesc: "Provide qualified IT professionals for specialized project-based and dedicated technical requirements to maintain engineering momentum.",
        businessNeed: "Address sudden workload spikes, critical skill gaps, or milestone-driven project demands without long-term overhead.",
        recruitmentProcess: "Detailed requirement intake, targeted sourcing across active technical talent pools, rigorous screening, and rapid candidate submittal.",
        clientExpectations: "Pre-screened, deployment-ready IT professionals who integrate smoothly into existing workflows with straightforward, transparent billing.",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
        securityNotes: [
          "Multi-stage technical screening and qualification checks",
          "Candidate background and credential verification",
          "Mutual NDAs and client intellectual property protection"
        ],
        details: [
          "Dedicated software engineers, cloud architects, and systems specialists",
          "Transparent engagement models tailored to enterprise milestones and programs",
          "Rapid turnaround to fill urgent technology staffing vacancies",
          "Dedicated staffing account management and ongoing engagement support"
        ],
        tags: ["Dedicated Placement", "Engineering Talent", "Project Staffing"]
      },
      {
        id: "talent-acquisition",
        title: "Talent Acquisition & Search",
        category: "Talent Acquisition",
        icon: "UserCheck",
        color: "red",
        shortDesc: "Help businesses identify, attract, and secure high-caliber technical professionals through proactive search and thorough skill assessment.",
        businessNeed: "Solve critical skill gaps and leadership needs with precision sourcing, rigorous technical vetting, and transparent placement terms.",
        recruitmentProcess: "Collaborative role scoping, targeted market outreach, in-depth technical evaluations, and transparent alignment on compensation and expectations.",
        clientExpectations: "Clear hiring milestones, curated candidate profiles with verified benchmarks, and complete transparency from initial sourcing to placement.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
        securityNotes: [
          "Rigorous technical competence verification before presentation",
          "Transparent engagement terms and clear fee structures with no hidden costs",
          "Mutual confidentiality agreements and structured candidate qualification checks"
        ],
        details: [
          "Precision talent search tailored to your specific engineering culture and stack",
          "Comprehensive assessment of technical skills, problem-solving, and communication",
          "Transparent terms, direct communication, and open stakeholder updates",
          "Dedicated talent advisory and candidate coordination throughout the hiring cycle"
        ],
        tags: ["Talent Search", "Specialized Sourcing", "Transparent Hiring"]
      },
      {
        id: "direct-hire",
        title: "Direct-Hire Recruitment",
        category: "Direct-Hire Recruitment",
        icon: "Briefcase",
        color: "blue",
        shortDesc: "Support organizations in sourcing, screening, and identifying qualified technical professionals for permanent positions.",
        businessNeed: "Secure core technical talent for key organizational roles where long-term retention and deep institutional knowledge are essential.",
        recruitmentProcess: "Deep intake of organizational culture and technical stack, proactive market headhunting, in-depth technical vetting, and interview scheduling.",
        clientExpectations: "Curated shortlists of high-fit permanent candidates, salary benchmark guidance, comprehensive candidate profiles, and placement follow-up.",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
        securityNotes: [
          "Thorough reference checks and employment history verification",
          "Comprehensive technical portfolio and architecture assessments",
          "Strict confidentiality for sensitive executive and strategic hires"
        ],
        details: [
          "Direct-hire placement for senior developers, lead architects, and managers",
          "Passive candidate headhunting and specialized technical talent pipelining",
          "Candidate interview coordination, feedback loops, and offer negotiation support",
          "Structured placement guarantees and post-onboarding check-ins"
        ],
        tags: ["Permanent Placement", "Direct Hire", "Executive Search"]
      },
      {
        id: "it-team-augmentation",
        title: "IT Team Augmentation",
        category: "IT Team Augmentation",
        icon: "Layers",
        color: "red",
        shortDesc: "Help companies extend their existing technical teams with professionals whose skills align with their project and workforce requirements.",
        businessNeed: "Accelerate software delivery velocity and inject niche technical capabilities without the overhead of permanent headcount expansion.",
        recruitmentProcess: "Analyze your internal team composition, identify specific tech stack gaps, screen matching engineers, and integrate them into your sprints.",
        clientExpectations: "Immediate productivity, direct day-to-day management by your team leads, seamless collaboration within your tools, and scalable capacity.",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
        securityNotes: [
          "Integration with client version control, VPNs, and security protocols",
          "Bilateral non-disclosure agreements and complete IP assignment",
          "Strict adherence to enterprise data privacy and access standards"
        ],
        details: [
          "Skill-specific engineers integrated directly into your existing sprint rituals",
          "Coverage for specialized frameworks, legacy migrations, and modern cloud stacks",
          "Flexible ramp-up and ramp-down capability aligned with project milestones",
          "Co-located or remote US-based technical talent aligned with your time zone"
        ],
        tags: ["Team Augmentation", "Sprint Capacity", "Specialized Talent"]
      }
    ]
  },

  // 5. Staffing Workflow (How It Works — 4-Step Process)
  process: {
    badge: "Our Recruitment Process",
    title: "A Structured, 4-Step Staffing Workflow",
    subtitle: "From understanding your exact technical requirements to coordinating final placement, our process ensures quality, speed, and cultural fit.",
    steps: [
      {
        step: "01",
        title: "Understand Hiring Requirements",
        description: "We engage directly with your engineering and hiring leads to understand the role, required technical stack, seniority level, project timelines, and business expectations.",
        icon: "ClipboardCheck",
        details: [
          "Detailed role and skill profile intake",
          "Target seniority and tech stack alignment",
          "Timeline, budget, and engagement model review"
        ]
      },
      {
        step: "02",
        title: "Source Suitable Candidates",
        description: "We leverage our active technical talent network and targeted sourcing channels to identify candidates whose verified qualifications match your specific position.",
        icon: "Search",
        details: [
          "Targeted sourcing from pre-screened talent pools",
          "Proactive outreach to passive technical candidates",
          "Preliminary availability and compensation verification"
        ]
      },
      {
        step: "03",
        title: "Screen and Evaluate",
        description: "Our technical recruiters and screening specialists assess relevant project experience, verify coding and architectural skills, and confirm communication and role suitability.",
        icon: "CheckCircle",
        details: [
          "Multi-stage technical interview and assessment",
          "Prior project portfolio and code review",
          "Background, reference, and credential checks"
        ]
      },
      {
        step: "04",
        title: "Coordinate Hiring",
        description: "We present a curated shortlist of suitable candidates, coordinate interviews, gather stakeholder feedback, and support the selection and onboarding process smoothly.",
        icon: "UserPlus",
        details: [
          "Comprehensive candidate summary presentation",
          "Seamless interview scheduling and debriefs",
          "Onboarding facilitation and engagement check-ins"
        ]
      }
    ]
  },

  // 6. Why Choose Us (The 6 Staffing Themes)
  whyChooseUs: {
    badge: "Why Choose 2nd Venture",
    title: "6 Pillars of Our Technical Staffing Practice",
    subtitle: "Our recruitment model is grounded in thorough vetting, honest communication, and dependable hiring outcomes.",
    pillars: [
      {
        id: "candidate-quality",
        icon: "QualityIcon",
        title: "Candidate Quality",
        tagline: "Structured Screening & Skill Assessment",
        description: "Every candidate undergoes multi-stage technical evaluation to confirm hands-on competence, coding discipline, and problem-solving ability before presentation.",
        metric: "Structured Vetting",
        compliance: "Technical Competence Checks",
        image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80",
        specs: [
          "Role-specific technical interviews conducted by experienced leads",
          "Verification of past project deliverables and technology stacks",
          "Communication, teamwork, and cultural alignment assessment"
        ]
      },
      {
        id: "recruitment-efficiency",
        icon: "EfficiencyIcon",
        title: "Recruitment Efficiency",
        tagline: "Organized, Streamlined Hiring",
        description: "We respect your team's time with clear candidate profiles, organized interview coordination, and rapid turnaround times that keep projects on schedule.",
        metric: "Rapid Sourcing",
        compliance: "Streamlined Workflows",
        image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
        specs: [
          "Targeted candidate shortlists delivered without resume spam",
          "Prompt feedback coordination and interview logistics management",
          "Reduced time-to-hire through active technical talent pipelines"
        ]
      },
      {
        id: "flexible-staffing",
        icon: "FlexibleIcon",
        title: "Flexible Staffing",
        tagline: "Transparent Placement Options",
        description: "Choose the engagement model that fits your operational needs, whether you require specialized project talent, team augmentation, or permanent technical leaders with 100% transparent terms.",
        metric: "Transparent Models",
        compliance: "Clear & Honest Terms",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
        specs: [
          "Dedicated project staffing for milestone-driven initiatives",
          "Direct-hire placement for strategic, permanent technology roles",
          "Team augmentation with transparent rates and clear communication"
        ]
      },
      {
        id: "client-centric-recruitment",
        icon: "ClientCentricIcon",
        title: "Client-Centric Recruitment",
        tagline: "Deep Understanding of Requirements",
        description: "We invest time up front to understand not just the job description, but your architecture, engineering standards, team dynamics, and business goals.",
        metric: "Tailored Matches",
        compliance: "Requirement Alignment",
        image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80",
        specs: [
          "Thorough technical discovery with your hiring managers",
          "Custom candidate evaluation rubrics tailored to your stack",
          "Recruitment strategies aligned with your fiscal timelines"
        ]
      },
      {
        id: "transparent-communication",
        icon: "TransparencyIcon",
        title: "Transparent Communication",
        tagline: "Clear Expectations at Every Step",
        description: "Honest status updates, transparent billing rates, realistic hiring timelines, and candid candidate evaluations ensure no surprises at any stage.",
        metric: "Candid Reporting",
        compliance: "Open Stakeholder Updates",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80",
        specs: [
          "Straightforward compensation and bill-rate transparency",
          "Weekly recruiting status reports and pipeline visibility",
          "Direct access to your dedicated technical account lead"
        ]
      },
      {
        id: "long-term-partnerships",
        icon: "PartnershipIcon",
        title: "Long-Term Partnerships",
        tagline: "Focus on Suitable Placements",
        description: "We prioritize successful long-term talent matches and ongoing professional relationships over transactional, one-off placements.",
        metric: "Lasting Value",
        compliance: "Ongoing Account Support",
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
        specs: [
          "Post-placement check-ins with both clients and talent",
          "Proactive workforce planning for upcoming engineering initiatives",
          "Dedicated relationship management with consistent account contacts"
        ]
      }
    ]
  },

  // 7. Verified Client Reviews & Staffing Success Stories
  testimonials: {
    badge: "Client Success Stories",
    title: "What Our Hiring Partners Say",
    subtitle: "Hear directly from our client partners about their staffing experience and the results achieved through our technical recruitment services.",
    items: [
      {
        id: "review-1",
        logoId: "nike",
        company: "Nike",
        role: "Athletic & Consumer Technology",
        rating: 5,
        quote: "Our staffing partnership helped us find top-quality technical talent quickly and efficiently. Their process is smooth, reliable, and results-driven."
      },
      {
        id: "review-2",
        logoId: "cvs-pharmacy",
        company: "CVS Pharmacy",
        role: "Healthcare & Digital Retail",
        rating: 5,
        quote: "The recruitment team truly understands our technical requirements and delivers candidates who fit both technically and culturally. A highly dependable staffing partner."
      },
      {
        id: "review-3",
        logoId: "national-grid",
        company: "National Grid",
        role: "Energy & Infrastructure Utilities",
        rating: 5,
        quote: "Their team provided responsive service and presented qualified technical professionals who integrated smoothly into our enterprise environment."
      },
      {
        id: "review-4",
        logoId: "toyota",
        company: "Toyota",
        role: "Automotive & Mobility Engineering",
        rating: 5,
        quote: "Professional, thorough, and attentive to our specific technology stack. They saved our hiring managers significant time throughout the screening process."
      },
      {
        id: "review-5",
        logoId: "abbvie",
        company: "AbbVie",
        role: "Biopharmaceutical Research & Systems",
        rating: 5,
        quote: "The technical candidates presented were thoroughly vetted and met our exacting project standards. Their organized communication made hiring straightforward."
      },
      {
        id: "review-6",
        logoId: "mckesson",
        company: "McKesson",
        role: "Healthcare Distribution & IT",
        rating: 5,
        quote: "Reliable candidate sourcing and genuine transparency at every stage of the recruitment workflow. We appreciate their client-centric approach."
      },
      {
        id: "review-7",
        logoId: "emids",
        company: "eMids",
        role: "Digital Health Engineering",
        rating: 5,
        quote: "Their recruitment leads understand modern healthcare technology. The candidates they delivered hit the ground running with minimal ramp-up time."
      },
      {
        id: "review-8",
        logoId: "the-maxis-group",
        company: "The Maxis Group",
        role: "IT Workforce & Enterprise Consulting",
        rating: 5,
        quote: "Consistent delivery of pre-screened technical talent. Their ability to match specialized skill requirements has supported our workforce goals effectively."
      },
      {
        id: "review-9",
        logoId: "bank-of-america",
        company: "Bank of America",
        role: "Financial Services & Enterprise Banking",
        rating: 5,
        quote: "A dependable resource for specialized technical roles. Their structured screening process ensured every candidate was qualified and prepared."
      },
      {
        id: "review-10",
        logoId: "mitchell-martin",
        company: "Mitchell Martin",
        role: "Workforce Solutions Partner",
        rating: 5,
        quote: "Their recruitment team communicates proactively, understands hiring priorities, and consistently delivers qualified technical candidates on schedule."
      },
      {
        id: "review-11",
        logoId: "nextgen",
        company: "NextGen",
        role: "Digital Health Solutions",
        rating: 5,
        quote: "Speed without sacrificing candidate quality. Their technical vetting process helped us fill key engineering positions with confidence."
      },
      {
        id: "review-12",
        logoId: "kroger",
        company: "Kroger",
        role: "Retail & Supply Chain Technology",
        rating: 5,
        quote: "Efficient coordination and prompt candidate presentation. They have been a reliable staffing collaborator for our technical staffing requirements."
      },
      {
        id: "review-13",
        logoId: "west-coast-llc",
        company: "West Coast LLC",
        role: "Technology Services & Infrastructure",
        rating: 5,
        quote: "Clear expectations, responsive recruiters, and candidate profiles that accurately matched our technical specifications. Highly recommended."
      },
      {
        id: "review-14",
        logoId: "amn-healthcare",
        company: "AMN Healthcare",
        role: "Healthcare Workforce Solutions",
        rating: 5,
        quote: "Their commitment to quality staffing ensures we get technical professionals who contribute meaningfully to mission-critical healthcare delivery systems."
      },
      {
        id: "review-15",
        logoId: "innova-solutions",
        company: "Innova Solutions",
        role: "Digital Transformation & IT Services",
        rating: 5,
        quote: "Partnering with their recruitment team has strengthened our hiring strategy. Their ability to source skilled professionals has improved our team delivery."
      }
    ]
  },

  // 8. Interactive SwiftHire-Referenced FAQs Adapted for 2nd Venture LLC
  faq: {
    badge: "Frequently Asked Questions",
    title: "Frequently Asked Questions",
    subtitle: "Get answers to common questions about our technical staffing services and recruitment process.",
    items: [
      {
        id: "faq-1",
        number: "1:",
        question: "What technical staffing services do you provide?",
        category: "Staffing Services",
        answer: "2nd Venture LLC provides four core staffing solutions: Dedicated Technical Staffing for project-based engineering requirements, Specialized Talent Acquisition & Search for hard-to-fill technical roles, Direct-Hire Recruitment for permanent engineering placements, and IT Team Augmentation to scale your existing technical teams with complete transparency."
      },
      {
        id: "faq-2",
        number: "2:",
        question: "What makes your staffing and recruitment model transparent?",
        category: "Transparent Staffing",
        answer: "Transparency is at the core of our business model. We provide upfront, honest communication regarding candidate qualifications, market rate benchmarks, placement timelines, and engagement terms. There are no hidden fees, inflated claims, or ambiguous commitments—just straightforward, dependable technical recruiting designed to build lasting client partnerships."
      },
      {
        id: "faq-3",
        number: "3:",
        question: "How do you understand our hiring requirements?",
        category: "Discovery & Scoping",
        answer: "We begin every staffing engagement with a detailed intake discussion with your hiring managers and engineering leads. We review the required technology stack, role responsibilities, team dynamics, project timelines, and business objectives. This enables us to build a precise candidate profile rather than relying solely on a generic job description."
      },
      {
        id: "faq-4",
        number: "4:",
        question: "How do you source and evaluate technical candidates?",
        category: "Candidate Vetting",
        answer: "We source candidates through our active technical talent network, specialized tech communities, and targeted market headhunting. Every candidate is evaluated through multi-stage technical screening, code and architecture assessments, prior project verification, credential checks, and communication evaluations to ensure strong role suitability."
      },
      {
        id: "faq-5",
        number: "5:",
        question: "Can you help with specialized or hard-to-fill IT roles?",
        category: "Specialized Roles",
        answer: "Yes. Our recruitment leads have experience sourcing specialized talent across modern cloud platforms (AWS, Azure, GCP), distributed systems, data engineering, DevOps and CI/CD pipelines, cyber security, full-stack frameworks (React, Node, Python, Java, Go), and technical leadership roles."
      },
      {
        id: "faq-6",
        number: "6:",
        question: "How does direct-hire recruitment work?",
        category: "Direct Placement",
        answer: "In direct-hire recruitment, we handle end-to-end sourcing, screening, and interview coordination for permanent positions. We present a curated shortlist of pre-qualified candidates, manage interview scheduling and candidate debriefs, assist with offer negotiations, and provide post-placement follow-up to support long-term retention."
      },
      {
        id: "faq-7",
        number: "7:",
        question: "How do you support the interview and onboarding process?",
        category: "Interview & Onboarding",
        answer: "We coordinate all interview logistics, brief candidates on your expectations and interview format, collect structured stakeholder feedback, and facilitate clear communication throughout the process. Once a selection is made, we assist with credential verification, onboarding logistics, and initial check-ins to ensure a smooth transition."
      },
      {
        id: "faq-8",
        number: "8:",
        question: "How can businesses discuss their staffing requirements with your team?",
        category: "Getting Started",
        answer: "You can submit your hiring requirements directly through our online Staffing Request form below, email our recruitment team at info@2ndventurellc.com, or call us at +1-214-814-1876. A dedicated technical staffing specialist will contact you within 2 to 4 business hours to discuss your talent needs."
      }
    ]
  },

  // 9. Contact Section & Info (Employer-Centric)
  contact: {
    badge: "Contact Our Recruitment Team",
    title: "Discuss Your Technical Staffing Needs",
    subtitle: "Connect with our technical recruitment leads to source qualified developers, engineers, and IT professionals for your team.",
    phone: "+1-214-814-1876",
    phoneDisplay: "+1-214-814-1876",
    email: "info@2ndventurellc.com",
    address: {
      line: "Frankford road , Dallas, TX, 75252 US"
    },
    location: "Frankford road , Dallas, TX, 75252 US",
    responseTime: "Guaranteed response within 2–4 business hours.",
    businessHours: "Monday – Friday: 8:00 AM – 6:00 PM CST"
  },

  // 10. Footer Meta
  footer: {
    copyright: `© ${new Date().getFullYear()} 2nd Venture LLC. All rights reserved.`,
    tagline: "2nd Venture LLC — Connecting Businesses with Exceptional Technical Talent.",
    legalLinks: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Candidate Vetting & Compliance", href: "#" }
    ]
  }
};
