const coderhouse = "Coderhouse";
const coderhouseUrl = "https://www.coderhouse.com/ar/";

export const teaching = {
  ai: {
    title: "AI Automation Instructor (Foundational & Advanced)", company: coderhouse, link: coderhouseUrl,
    dates: "01/2026 — Present · Remote",
    description: [
      "Teach live cohorts of 100+ students in n8n (Cloud and Docker self-hosted), Make, LLMs, prompt engineering, REST APIs, webhooks, and integrations with Notion, Airtable, Google Workspace, WhatsApp, Telegram, and databases.",
      "The advanced track covers Manager–Worker, AI Evaluator, LLM-as-a-Judge, RAG with semantic search and vector databases, MCP, local models, data governance and privacy, error handling, audit trails, monitoring, A/B testing, and ROI/TCO scoping.",
    ],
    tags: [{ type: "n8n" }, { type: "Make" }, { type: "RAG" }],
  },
  iac: {
    title: "Programming Analyst Instructor", company: "Instituto Argentino de Computación (IAC Paraná)",
    dates: "01/2026 — Present",
    description: ["Teach algorithmic logic, pseudocode, structured programming, OOP, VB.NET, SQL, and Git in Analista Programador 1."],
    tags: [{ type: "VB.NET" }, { type: "SQL" }, { type: "Git" }],
  },
  react: {
    title: "React JS Instructor & Curriculum Developer", company: coderhouse, link: coderhouseUrl,
    // TODO: verify May 2025 vs. ongoing, and July vs. August 2023 for content development.
    dates: "06/2021 — 05/2025",
    description: [
      "Trained 1,000+ students across nearly 20 live cohorts building e-commerce apps with components, state, lifecycle, Context API, reconciliation, Virtual DOM, memoization, REST APIs, and Firebase/Firestore.",
      "As Bootcamp Content Developer (04/2023 — 07/2023), wrote scripts, instructional guidelines, coding challenges, and practical projects for the frontend curriculum.",
    ],
    tags: [{ type: "React" }, { type: "Firebase" }, { type: "Curriculum Design" }],
  },
  hackaboss: {
    title: "React JS Instructor", company: "HackABoss", link: "https://www.hackaboss.com",
    // TODO: verify the separate AI Automation Instructor role reported from October 2025.
    dates: "08/2023 — 10/2024",
    description: ["Mentored live React modules in Full Stack bootcamps, with an emphasis on clean code, Express API integration, and code reviews."],
    tags: [{ type: "React" }, { type: "Express" }],
  },
  school: {
    title: "Computer Workshop Teacher", company: "Escuela Rep. de Chile Nº132",
    dates: "03/2013 — 11/2014",
    description: ["Taught primary-level digital literacy through workshops on email, blogs, spreadsheets, basic programming logic, and online safety."],
    tags: [{ type: "Digital Literacy" }],
  },
};

export const experience = [
  teaching.ai,
  teaching.iac,
  {
    title: "AI Automation & Full Stack Developer", company: "Freelance (Punto Nube)",
    // TODO: verify whether to link https://puntonube.netlify.app/ from Side A.
    dates: "2015 — Present · AI Automation since 07/2025",
    description: [
      "Build web apps, e-commerce sites, and REST APIs with React, Next.js, TypeScript, Node.js, PostgreSQL, and MongoDB. Manage Linux, DNS, SSL, and Cloudflare infrastructure.",
      "Deploy n8n, Make, RAG, and webhook workflows for telecom support triage, water utility monitoring, email classification and drafting, and automated content and newsletters.",
    ],
    tags: [{ type: "TypeScript" }, { type: "n8n" }, { type: "Make" }],
  },
  teaching.react,
  teaching.hackaboss,
  {
    title: "WordPress & PHP Web Developer", company: "Multimedios Paraná", link: "https://multimediosparana.com.ar/",
    // TODO: verify January 2023 vs. December 2022 in the previous portfolio.
    dates: "02/2019 — 01/2023",
    description: ["Built and maintained corporate sites, landing pages, and e-commerce with WordPress, PHP, MySQL, CSS, Elementor, ACF, WooCommerce, and Yoast SEO. Managed hosting, security, caching, and performance."],
    tags: [{ type: "WordPress" }, { type: "PHP" }],
  },
  {
    title: "Graphic Designer", company: "FGS Media",
    // TODO: verify against May 2014 — December 2020 in older CVs.
    dates: "05/2015 — 12/2022",
    description: ["Created print, digital, branding, and audiovisual assets and managed social content and Meta and Google Ads campaigns with Photoshop, Illustrator, After Effects, Affinity, and Figma."],
    tags: [{ type: "Graphic Design" }],
  },
];

export const education = [
  // TODO: verify the UADER start year and whether to display Incomplete.
  { title: "Systems Analyst studies — Autonomous University of Entre Ríos (UADER)", detail: "2012 — 2013" },
  { title: "Computer Technician — Technical Education School No. 1", detail: "2002 — 2008 · Entre Ríos, Argentina" },
];

export const certifications = [
  { title: "Generative AI with AWS", detail: "AWS · 2025" },
  { title: "Machine Learning Foundations & Introduction to Cloud Services", detail: "AWS Educate" },
  { title: "Blockchain: EVM Certification", detail: "Encode Bootcamp · 2024" },
  { title: "Full Stack Application Development", detail: "IBM · 2021" },
  { title: "Accessibility and User Experience", detail: "University of Michigan · 2020" },
  { title: "Microsoft Professional Orientation for Front End Development", detail: "Microsoft · 2019" },
];

