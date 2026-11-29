// All site content lives here. Every fact matches the resume and the PaisaPilot repo;
// edit this file to update the site without touching layout code.

export const profile = {
  name: "Ashish Rathee",
  role: "Full Stack Developer",
  location: "Bangalore, India",
  email: "ashishrathee2002dbz@gmail.com",
  github: "https://github.com/ashishrathee20",
  githubHandle: "ashishrathee20",
  linkedin: "https://in.linkedin.com/in/ashish-rathee-4647943a3",
  resume: "/Ashish_Rathee_Resume.pdf",
  tags: ["Full Stack Developer", "MERN · AI integration", "Bangalore, India"],
  headline: "I build secure, well-tested web apps, from database schema to React UI.",
  intro:
    "Full Stack Developer Intern at Cadencz, shipping features end to end with React, Node.js, Express and MongoDB. I care about the unglamorous parts that make software trustworthy: correct money math, access control, input validation and tests that catch real bugs.",
};

export const about = [
  "I'm a Computer Science graduate from BMS College of Engineering, Bangalore. At Cadencz I work on an AI-powered social media management platform for startup founders, owning features from the MongoDB schema and Express APIs through to the React interface and production release.",
  "Outside work I build projects that push me past CRUD. PaisaPilot, my personal finance tracker, taught me integer-paise arithmetic, MongoDB aggregation, broken-object-level-authorization fixes and testing with an in-memory database. I'm currently pursuing IIT Roorkee's certification program in Data Science and AI, and building a multithreaded HTTP server in C++ to go deeper on systems.",
];

// Measured from the PaisaPilot repository (see its README and CI).
export const stats = [
  { value: "109", label: "automated tests" },
  { value: "92%", label: "backend line coverage" },
  { value: "51", label: "REST endpoints" },
  { value: "32 → 1", label: "dependency vulnerabilities" },
];

export const experience = [
  {
    company: "Cadencz",
    url: "https://cadencz.com",
    logo: "/logos/cadencz.png",
    role: "Full Stack Developer Intern",
    location: "New Delhi, India",
    dates: "Jul 2026 – Present",
    points: [
      "Own end-to-end delivery of features for an AI-powered social media management platform for startup founders, from MongoDB schema design and backend APIs to React UI and production release.",
      "Engineer RESTful APIs with Node.js and Express.js and design MongoDB data models for content planning, post approval and multi-channel scheduling.",
      "Develop reusable, responsive React.js components and integrate them with backend services and third-party social media platform APIs.",
      "Debug and resolve issues across the stack, test changes before deployment and maintain shipped features, collaborating through Git/GitHub pull requests and code reviews.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Git"],
  },
];

export const projects = [
  {
    name: "PaisaPilot",
    tagline: "AI-powered personal finance tracker",
    featured: true,
    logo: "/logos/paisapilot.svg",
    image: "/projects/paisapilot-dashboard.png",
    imageAlt: "PaisaPilot dashboard with navy sidebar, balance, income, expense and savings-rate cards with trends, cash-flow chart and spending by category in rupees",
    links: {
      github: "https://github.com/ashishrathee20/PaisaPilot",
      live: "https://paisa-pilot-blond.vercel.app",
    },
    description:
      "A full-stack MERN finance platform in ₹: budgets, recurring bills and EMIs, savings goals, net worth, multi-account transfers, analytics with a cash-flow forecast, CSV statement import, and Gemini-powered chat and receipt scanning, in a fully redesigned, responsive interface with light and dark themes.",
    points: [
      "Idempotent recurring payments (unique rule-occurrence index plus compare-and-set, safe under concurrent runs) and a budgeting engine on MongoDB aggregation pipelines, all in integer paise.",
      "30/60/90-day cash-flow forecast from scheduled obligations and median weekly spending, with a percentile range and a back-test that reports its own error.",
      "Gemini behind a provider abstraction with model fallback for a finance assistant and receipt scanning; AI output is validated server-side before anything is saved.",
      "Redesigned the React frontend around a token-based design system and accessible components (native dialogs, keyboard menus), with URL-synced transaction filters, bulk actions, CSV/Excel export, route-level code splitting (main bundle −24%) and layouts verified from 320px to 1440px.",
      "Found and fixed a broken object-level authorization flaw; added JWT auth, Zod validation, Helmet, a CORS allowlist and rate limiting.",
      "109 tests (Vitest, Supertest, in-memory MongoDB) with 92% backend line coverage, run on every push; Dockerised and deployed on Vercel and Render.",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Gemini API", "Vitest", "Docker", "GitHub Actions"],
  },
  {
    name: "Multithreaded HTTP Server",
    tagline: "C++ · sockets · thread pool",
    status: "In progress",
    description:
      "An HTTP/1.1 server written from raw TCP sockets: a fixed-size thread pool, an incremental request parser that handles partial reads and malformed input, static file serving with path-traversal protection, and keep-alive with timeouts. Benchmarks with wrk will be published when it's done.",
    tech: ["C++17", "POSIX sockets", "Threads", "CMake", "GoogleTest"],
  },
];

export const skills = [
  { group: "Languages", items: ["JavaScript (ES6+)", "C++", "Python", "Java", "C", "SQL", "Dart"] },
  { group: "Backend", items: ["Node.js", "Express.js", "RESTful APIs", "JWT auth", "Zod", "Helmet · CORS · rate limiting"] },
  { group: "Frontend & Mobile", items: ["React.js", "Tailwind CSS", "HTML", "CSS", "Recharts", "Flutter", "Firebase"] },
  { group: "Databases", items: ["MongoDB", "Aggregation pipelines", "Indexing", "Mongoose", "SQL", "Cassandra"] },
  { group: "AI & Testing", items: ["Gemini API", "LLM integration", "Vitest", "Supertest"] },
  { group: "DevOps & Tools", items: ["Git", "Docker", "GitHub Actions", "Vercel", "Render", "Postman", "Unix shell"] },
];

export const education = [
  {
    school: "BMS College of Engineering",
    detail: "B.E. in Computer Science and Engineering",
    place: "Bangalore",
    dates: "Nov 2022 – Jun 2026",
  },
  {
    school: "IIT Roorkee",
    detail: "Certification Program in Data Science and Artificial Intelligence",
    place: "Online",
    dates: "Nov 2026 – Present",
  },
];
