// All the content of the site lives here. Edit this file to change what visitors see.

export const profile = {
  name: "Heng Jing Yu",
  role: "Backend Developer",
  email: "jingyu20958@gmail.com",
  phone: "+6011-5369-1109",
  showPhone: false, // never shown on the site (D15); set to true to show the phone number
  github: "https://github.com/jingyu09",
  linkedin: "https://www.linkedin.com/in/heng-jing-yu-212015392",
  resume: "/CV_HENG_JING_YU.pdf"
};

// Hero (redesign): one-line positioning and the four-column meta row under it.
export const hero = {
  positioning: "Backend · Java / Spring Boot · High-concurrency systems",
  // The animated request path beside the name (a simplified run of Blueprint Seckill).
  flow: {
    caption: "Blueprint Seckill, simplified",
    layers: ["Rate limiting", "Redis + Lua", "RabbitMQ", "MySQL"],
    alt: "Simplified simulation of Blueprint Seckill: requests pass rate limiting, Redis and RabbitMQ, and MySQL stores exactly 40 orders for 40 items."
  },
  meta: [
    { label: "Role", value: "CS Year 2 · UM" },
    { label: "Based in", value: "Kuala Lumpur, MY" },
    { label: "Status", value: "Open to internship", signal: true },
    { label: "Local time", clock: "Asia/Kuala_Lumpur", suffix: "MYT" }
  ]
};

// Top navigation (redesign). Each id is the anchor of a section on the long page (D5 order).
export const nav = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" }
];

// ---------------------------------------------------------------------------
// Long-page sections (redesign). Order on the page: Work, About, Experience, Skills,
// Education & Certifications, Contact (D28: Experience moved up under About).
// ---------------------------------------------------------------------------

const seckillBullets = [
  "Built the backend of a high-concurrency flash-sale system (Blueprint Seckill) with Java and Spring Boot.",
  "Prevented overselling under concurrent requests using Redis + Lua scripting for atomic inventory deduction.",
  "Decoupled database writes with RabbitMQ and kept data consistent using Snowflake IDs and MySQL unique indexes.",
  "Validated the system with Apache JMeter load testing: 0% error rate and zero oversold items.",
  "Built a Vanilla JS frontend console for real-time order polling."
];

// 01 Selected Work
export const work = {
  featured: {
    name: "Blueprint Seckill",
    kind: "Featured project · Backend",
    summary: "The backend of a high-concurrency flash-sale system, built with Java and Spring Boot.",
    url: "https://github.com/jingyu09/blueprint-seckill",
    desc: "4-layer flash-sale architecture: rate limiting, Redis, message queue, MySQL",
    stats: [
      { value: "0%", label: "Error rate in JMeter load test" },
      { value: "0", label: "Oversold items" },
      { value: "4", label: "Layer architecture" }
    ],
    // D13: drawn in code, left to right = the path of a request
    architecture: [
      { name: "Rate limiting" },
      { name: "Redis + Lua", note: "Atomic inventory deduction" },
      { name: "RabbitMQ", note: "Decoupled database writes" },
      { name: "MySQL", note: "Snowflake IDs · unique indexes" }
    ],
    bullets: seckillBullets.slice(1),
    stack: ["Java", "Spring Boot", "Redis", "Lua", "RabbitMQ", "MySQL", "Apache JMeter", "Vanilla JS"]
  },
  // D27: award-winning team project. Only Jing Yu's own part is claimed (ML, UI/UX, strategy,
  // live demo). The agent loop, safety gate, LLM layer and deployment were teammates' work.
  award: {
    name: "JERAT",
    kind: "Award · National Agentic AI Challenge 2026",
    summary:
      "A training agent that safely simulates scams across SMS, chat, email and phone calls, so people learn to spot the real ones. Built by Team SateKing (University of Malaya) for Festival IDEA Putrajaya 2026.",
    rank: { place: 4, of: 148 }, // drawn as 148 ticks
    stats: [
      { value: "4th", label: "Place out of 148 entries · IPT category" },
      { value: "RM2k", label: "R&D matching grant" },
      { value: "0.945", label: "Best F1 · linear SVM" }
    ],
    role: "My role: ML engineer, UI/UX designer and strategy planner",
    bullets: [
      "Benchmarked 7 classifiers on a 241-message scam corpus with scikit-learn; the best, a linear SVM, reached F1 0.945.",
      "Integrated Naive Bayes and Logistic Regression as a second-opinion scam detector in the product.",
      "Designed the user experience for scam simulations across SMS, chat, email and phone-call scenarios, and shaped the product strategy and pitch.",
      "Ran the live product demo on stage at the national Grand Final."
    ],
    stack: ["Python", "scikit-learn", "Linear SVM", "Naive Bayes", "Logistic Regression", "UI/UX"],
    period: "Nov 2026"
  },
  others: [
    {
      name: "Dating-App · Random Forest",
      repo: "Dating-App---Random-Forest",
      url: "https://github.com/jingyu09/Dating-App---Random-Forest",
      desc: "My part of a group project: Random Forest on PCA data, tuning and FLAML benchmarking",
      stack: ["Python", "scikit-learn", "FLAML"]
    }
  ]
};

// 02 About
export const about = {
  statement:
    "Computer Science student focused on backend development with Java and Spring Boot.",
  detail:
    "Built a high-concurrency flash-sale system with zero oversold items, and placed 4th of 148 entries at a national Agentic AI challenge.",
  facts: [
    { label: "Studying", value: "B.CS (Information System), University of Malaya" },
    { label: "CGPA", value: "3.90 (UM) · 4.00 (Matriculation)" },
    { label: "Focus", value: "Backend, Java, databases, high-concurrency" },
    { label: "Languages", value: "English, Chinese, Malay (fluent) · French (conversational)" }
  ]
};

// 03 Skills (D20: no Networking row)
export const skills = [
  { title: "Languages", items: ["Java", "SQL", "JavaScript"] },
  {
    title: "Frameworks & tools",
    items: ["Spring Boot", "MyBatis", "RESTful APIs", "Git / GitHub", "Docker", "Apache JMeter"]
  },
  { title: "Databases & middleware", items: ["MySQL", "Redis", "RabbitMQ"] },
  {
    title: "Core concepts",
    items: [
      "High-concurrency architecture",
      "OOP",
      "Distributed systems",
      "Data structures",
      "API integration",
      "Database optimization"
    ]
  },
  { title: "Also used", items: ["Python (scikit-learn)", "FLAML"] }
];

// 04 Education & Certifications
export const education = [
  {
    title: "Bachelor of Computer Science (Information System)",
    org: "University of Malaya",
    period: "Oct 2025 – Mar 2029",
    bullets: [
      "CGPA: 3.90",
      "Core courses: OOP, Data Structures, Distributed Systems",
      "Specializing in high-concurrency architecture and backend development"
    ]
  },
  {
    title: "Computer Science Program",
    org: "Johor Matriculation College",
    period: "2024 – 2025",
    bullets: ["CGPA: 4.00"]
  },
  {
    title: "SPM (Sijil Pelajaran Malaysia)",
    org: "SMK Sri Perhentian",
    period: "2019 – 2023",
    bullets: ["Result: 9As (3A+, 6A, 1B+)"]
  }
];

// Newest first. The AWS and Cisco entries are course / training credentials, not certification
// exams: never write "CCNA Certified" or "AWS Certified". An entry without url shows its
// credential ID instead.
export const certifications = [
  {
    title: "Omada Certified Network Administrator (OCNA) – Wireless",
    org: "Omada by TP-Link",
    period: "Dec 2026",
    credentialId: "3D4EBAF52BF7472C"
  },
  {
    title: "AWS Academy Graduate – Cloud Foundations (Training Badge)",
    org: "Amazon Web Services",
    period: "Nov 2026",
    url: "https://www.credly.com/badges/0316b1ee-cbbb-4eca-bb7b-859905d5f434"
  },
  {
    title: "AWS Cendekiawan Malaysia AI Learning Path",
    org: "Elitery",
    period: "Nov 2026",
    credentialId: "032149BECF"
  },
  {
    title: "CCNA: Introduction to Networks",
    org: "Cisco Networking Academy · Universiti Malaya",
    period: "Jul 2026",
    url: "https://www.credly.com/badges/044cd5d5-4e2f-4fee-8443-9bbd1f1ced58"
  }
];

// 03 Experience (D28: verb-led, one result per line)
export const experience = [
  {
    title: "HOD of Logistics",
    org: "Mental Health Week 2025",
    period: "Oct 2025 – Dec 2025",
    bullets: [
      "Led the logistics committee for a **178-attendee** campus event, with **zero** delivery delays.",
      "Managed a strict **RM3,000** budget across **85** procured items, negotiating vendor quotes for custom apparel.",
      "Built an inventory and budget tracker in Google Sheets to monitor expenses in real time.",
      "Coordinated on-demand courier schedules for material distribution and event transport."
    ]
  },
  {
    title: "7S Exco Kerohanian",
    org: "Kolej Matrikulasi Johor",
    period: "Jul 2024 – May 2025",
    bullets: [
      "Coordinated value-driven activities as the link between students and the Exco Kerohanian unit.",
      "Served on the 7S Exco of the Student Representative Council (Jawatankuasa Perwakilan Pelajar), 2024/2025 session."
    ]
  },
  {
    title: "PAL Leader",
    org: "Kolej Matrikulasi Johor",
    period: "Jul 2024 – May 2025",
    bullets: ["Facilitated peer learning sessions to help students strengthen their understanding of core subjects."]
  }
];

// 06 Contact
export const contact = {
  headline: "Let’s talk."
};
