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
  resume: "/Ashish_Rathee_Resume.pdf?v=2026-12-01",
  tags: ["Full Stack Developer", "MERN · C++ · AI integration", "Bangalore, India"],
  headline: "I build secure, well-tested web apps, from database schema to React UI.",
  intro:
    "Full Stack Developer Intern at Cadencz, shipping features end to end with React, Node.js, Express and MongoDB. I care about the unglamorous parts that make software trustworthy: correct money math, access control, input validation and tests that catch real bugs.",
};

export const about = [
  "I'm a Computer Science graduate from BMS College of Engineering, Bangalore. At Cadencz I work on an AI-powered social media management platform for startup founders, owning features from the MongoDB schema and Express APIs through to the React interface and production release.",
  "Outside work I build projects that push me past CRUD. PaisaPilot, my personal finance tracker, taught me integer-paise arithmetic, MongoDB aggregation, broken-object-level-authorization fixes and testing with an in-memory database. To go deeper on systems, I built a multithreaded HTTP/HTTPS server in C++20 from raw sockets, benchmarked it against nginx and tested it under sanitizers on Linux and Windows. I'm currently pursuing IIT Roorkee's certification program in Data Science and AI.",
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
    note: "The live demo runs on a free server that sleeps when idle, so the first load can take up to a minute.",
  },
  {
    name: "AURA",
    tagline: "Autonomous research and action agent",
    featured: false,
    status: "In progress",
    description:
      "An AI agent that researches prospects and acts on its findings: a Gemini-driven plan, tool-call and synthesis loop over company data, web scraping, Gmail and n8n workflows, with per-turn budgets, human approval before any outbound action and a recorded trace of every step. I'm building an offline evaluation harness to benchmark the agent, and hardening it against prompt injection and SSRF.",
    tech: ["TypeScript", "React 19", "Node.js", "Express", "SQLite", "Gemini API", "Firebase", "Zod", "Docker"],
  },
];

// Measured in the server's repository: docs/BENCHMARKS.md, raw output in benchmarks/results/.
const httpServer = {
  name: "HTTPS Multithreaded Server",
  tagline: "HTTP/1.1 + TLS server and library in C++20",
  featured: true,
  links: {
    github: "https://github.com/ashishrathee20/HTTPS-Multi-threaded-server-cpp",
    benchmarks: "https://github.com/ashishrathee20/HTTPS-Multi-threaded-server-cpp/blob/main/docs/BENCHMARKS.md",
  },
  benchmarks: {
    title: "Throughput, thousands of requests per second (higher is better)",
    groups: [
      {
        title: "Small responses · 256 connections · 8 threads",
        bars: [
          { label: "This server (event loop)", value: 535, note: "p99 1.2 ms", detail: "median of 3 runs", highlight: true },
          { label: "nginx 1.28", value: 518, note: "p99 1.1 ms", detail: "same machine and limits" },
        ],
      },
      {
        title: "1,024 connections · 8 threads",
        bars: [
          { label: "This server (event loop)", value: 494, note: "p99 5.1 ms", detail: "median of 3 runs", highlight: true },
          { label: "Thread-per-connection", value: 269, note: "p99 349 ms", detail: "same parser and handlers" },
        ],
      },
    ],
    caption:
      "Median of 3 runs with wrk over loopback on a Ryzen 7 5800H laptop (WSL2), server pinned to 4 cores. Method, limitations and raw data are in BENCHMARKS.md.",
  },
  description:
    "An HTTP/1.1 and HTTPS server and library written from the socket layer up: event-loop I/O on epoll (Linux) and WSAPoll (Windows) with an optional worker pool, TLS through OpenSSL, routing, middleware, static files and Prometheus metrics. It ships as a configurable binary, a Docker image and a Debian package.",
  points: [
    "535k requests/s for small responses, on par with nginx 1.28 on the same machine; at 1,024 connections it holds 494k req/s with a 5 ms p99, where a thread-per-connection design sharing the same parser manages 269k at 349 ms.",
    "Profiled with callgrind and removed three hot spots (zero-filled buffers, per-request date formatting): 3.2–3.7× fewer instructions per request and 23–52% more throughput.",
    "A strict incremental HTTP parser that rejects request-smuggling ambiguities, fuzzed with libFuzzer; static files behind a three-layer path-traversal guard.",
    "TLS on OpenSSL memory BIOs inside the event loop: TLS 1.2+, AEAD ciphers, and an absolute handshake timeout against slow clients.",
    "Every resource is bounded (connections, buffers, queues, timeouts), so overload answers 503, 429 or 408 instead of exhausting memory.",
    "413 tests under AddressSanitizer, ThreadSanitizer and Valgrind with 92.9% line coverage; CI on Linux and Windows (GCC, Clang, MSVC).",
  ],
  tech: ["C++20", "epoll / WSAPoll", "OpenSSL", "CMake", "GoogleTest", "libFuzzer", "Docker", "GitHub Actions"],
};

// Same order as the resume: the C++ server first.
projects.unshift(httpServer);

export const skills = [
  { group: "Languages", items: ["JavaScript (ES6+)", "C++20", "Python", "Java", "C", "SQL", "Dart"] },
  { group: "Backend", items: ["Node.js", "Express.js", "RESTful APIs", "JWT auth", "Zod", "Helmet · CORS · rate limiting"] },
  { group: "Systems", items: ["Multithreading", "epoll", "TCP sockets", "OpenSSL / TLS", "CMake", "GoogleTest", "ASan / TSan", "Valgrind", "libFuzzer"] },
  { group: "Frontend & Mobile", items: ["React.js", "Tailwind CSS", "HTML", "CSS", "Recharts", "Flutter", "Firebase"] },
  { group: "Databases", items: ["MongoDB", "Aggregation pipelines", "Indexing", "Mongoose", "SQL", "Cassandra"] },
  { group: "AI & Testing", items: ["Gemini API", "LLM integration", "Vitest", "Supertest"] },
  { group: "DevOps & Tools", items: ["Git", "Docker", "GitHub Actions", "Vercel", "Render", "Postman", "Linux", "Unix shell"] },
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
