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
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" }
];

// ---------------------------------------------------------------------------
// Long-page sections (redesign). Order on the page: Work, About, Skills,
// Education & Certifications, Experience, Contact.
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
    summary: seckillBullets[0],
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
    "Year 2 Computer Science (Information Systems) student at the University of Malaya with a strong foundation in backend development, Java, and database systems. Experienced in building high-concurrency systems and managing project logistics. Quick learner, adaptable, and comfortable working in multilingual environments.",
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

// A course-completion certificate, not the CCNA certification exam: never write "CCNA Certified".
export const certifications = [
  {
    title: "CCNA: Introduction to Networks",
    org: "Cisco Networking Academy · Universiti Malaya",
    period: "Jul 2026",
    url: "https://www.credly.com/badges/044cd5d5-4e2f-4fee-8443-9bbd1f1ced58"
  }
];

// 05 Experience
export const experience = [
  {
    title: "HOD of Logistics",
    org: "Mental Health Week 2025",
    period: "Oct 2025 – Dec 2025",
    bullets: [
      "Directed a logistics committee to execute end-to-end campus event operations, ensuring seamless execution for 178 attendees.",
      "Managed a strict RM3,000 budget by strategically procuring 85 essential items, negotiating vendor quotes for custom apparel, and sourcing bulk supplies.",
      "Developed a comprehensive inventory tracking and financial budgeting system using Google Workspace (Google Sheets) to monitor real-time expenses.",
      "Streamlined material distribution and event transport by coordinating on-demand courier schedules, achieving zero delivery delays."
    ]
  },
  {
    title: "7S Exco Kerohanian",
    org: "Kolej Matrikulasi Johor",
    period: "Jul 2024 – May 2025",
    bullets: [
      "Member of the 7S Exco under the Student Representative Council (Jawatankuasa Perwakilan Pelajar), 2024/2025 session.",
      "Acted as a bridge between students and the Exco Kerohanian unit, coordinating meaningful and value-driven activities."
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
