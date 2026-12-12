// All text on the site lives here. Edit this file to update the portfolio.

export const site = {
  name: "Shyam Kumar",
  role: "Lead Software Engineer",
  headline: "Lead Software Engineer | AI-Augmented Engineering | Full-Stack Fintech",
  focus: ["AI-augmented engineering", "Full-stack fintech"],
  url: "https://www.shyamportfolio.dev",
  location: "Dubai, UAE",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "shyamkumar2794@gmail.com",
  phone: "+971 58 220 4261",
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || null,
  linkedin: "https://www.linkedin.com/in/shyam-kumar94",
  github: "https://github.com/loop-infinitly94",
  // Shown once the file exists in public/.
  resume: "/Shyam_Kumar_CV_2026.pdf",
  description:
    "Lead Software Engineer in Dubai building multi-agent delivery on Claude Code, with 10 years of full-stack fintech experience across web, mobile and backend.",
}

export const hero = {
  title: "I build software with teams of AI agents.",
  intro:
    "Lead Software Engineer in Dubai. I design multi-agent delivery on Claude Code: a parent agent, specialist subagents, nightly end-to-end runs and human approval gates. 10 years across web, mobile and backend.",
}

export const results = [
  { figure: "40–50%", label: "higher team delivery velocity with AI-augmented delivery" },
  { figure: "60–70%", label: "faster bug-fix delivery with agentic triage" },
  { figure: "1,000+", label: "merged pull requests across 30+ repositories since July 2024" },
]

// AI-augmented delivery, written as prose.
export const practice = [
  "I lead AI-augmented delivery with Claude Code. A multi-agent system with orchestrator, specifier, planner and coder roles works from a spec, with human approval gates along the way.",
  "The same approach covers bugs and testing: agents classify the bug queue and route it to owners, and unattended nightly Maestro runs fix what they can and publish a report.",
  "These workflows have raised team delivery velocity by 40–50% and made bug-fix delivery 60–70% faster.",
  "Custom skills, slash commands and MCP integrations cut repetitive design-to-code and CI handoff time by about 40%.",
]

// Illustrated agent sessions. They show the shape of each workflow; they are not real logs.
export type SessionLine = { kind: "prompt" | "lead" | "sub" | "gate" | "done" | "fail"; who: string; text: string }
export type Session = { title: string; lines: SessionLine[] }

export const heroSession: Session = {
  title: "Claude Code",
  lines: [
    { kind: "prompt", who: ">", text: "Ship this story" },
    { kind: "lead", who: "orchestrator", text: "Delegating to 3 subagents" },
    { kind: "sub", who: "specifier", text: "spec written" },
    { kind: "sub", who: "planner", text: "tasks planned" },
    { kind: "sub", who: "coder", text: "code complete" },
    { kind: "done", who: "maestro", text: "end-to-end passed" },
    { kind: "gate", who: "human", text: "approved" },
  ],
}

export const sessions: Session[] = [
  {
    title: "Parent agent and subagents",
    lines: [
      { kind: "prompt", who: ">", text: "Build the new feature from the spec" },
      { kind: "lead", who: "orchestrator", text: "Splitting the work into subagents" },
      { kind: "sub", who: "specifier", text: "Writes the spec and acceptance checks" },
      { kind: "sub", who: "planner", text: "Breaks the spec into tasks" },
      { kind: "gate", who: "human", text: "Plan approved" },
      { kind: "sub", who: "coder 1", text: "Builds the screen from Figma frames" },
      { kind: "sub", who: "coder 2", text: "Builds the API contract and endpoint" },
      { kind: "done", who: "orchestrator", text: "Tests pass. Pull request ready for review" },
    ],
  },
  {
    title: "Bug triage and fix",
    lines: [
      { kind: "lead", who: "triage", text: "Reads and classifies the bug queue" },
      { kind: "sub", who: "router", text: "Assigns each bug to an owner" },
      { kind: "sub", who: "fixer", text: "Fixes related bugs in one pull request" },
      { kind: "sub", who: "evidence", text: "Attaches screenshots and API traces" },
      { kind: "done", who: "handoff", text: "Sent to QA with build number" },
    ],
  },
  {
    title: "Nightly end-to-end loop",
    lines: [
      { kind: "lead", who: "scheduler", text: "Starts Maestro flows, unattended" },
      { kind: "fail", who: "maestro", text: "A flow fails on one screen" },
      { kind: "sub", who: "fixer", text: "Finds the cause and patches it" },
      { kind: "sub", who: "maestro", text: "Runs the flow again: passed" },
      { kind: "done", who: "reporter", text: "Publishes report and tester notes" },
    ],
  },
]

// Screenshots are the public App Store listing images.
export const apps = [
  {
    title: "RAKBANK retail app",
    org: "RAKBANK · React Native",
    description: "Rebuilt from scratch on the latest React Native with a full rebrand.",
    shots: [
      { src: "/apps/retail-1.jpg", alt: "RAKBANK app account overview" },
      { src: "/apps/retail-2.jpg", alt: "RAKBANK app in-app assistant" },
    ],
  },
  {
    title: "RAKBANK Business app",
    org: "RAKBANK · React Native",
    description:
      "Migrated from Angular/Cordova to React Native, with a native bridge for document upload and camera permission pre-checks in WebView journeys.",
    shots: [
      { src: "/apps/business-1.jpg", alt: "RAKBANK Business welcome screen" },
      { src: "/apps/business-2.jpg", alt: "RAKBANK Business login type choice" },
      { src: "/apps/business-3.jpg", alt: "RAKBANK Business biometric login" },
    ],
  },
]

export const projects = [
  {
    title: "Agentic SDLC on Claude Code",
    org: "RAKBANK",
    description:
      "A multi-agent delivery system with orchestrator, specifier, planner and coder roles, spec-driven development and human approval gates. Custom skills, slash commands and MCP integrations are used across the team, and an automated Figma compare screenshots the running app against design frames and fixes deviations per breakpoint. Team velocity up 40–50%.",
    stack: ["Claude Code", "Spec Kit", "MCP", "Figma", "Azure DevOps", "GitHub", "Grafana", "Maestro"],
  },
  {
    title: "Agentic QA and bug triage",
    org: "RAKBANK",
    description:
      "Classifies the bug queue, routes bugs to owners, fixes related ones in a single pull request with test evidence and hands off to QA with build numbers, making bug-fix delivery 60–70% faster. Unattended nightly end-to-end loops fix failures and publish a report, with per-build tester release notes and English/Arabic screenshot and API-trace evidence.",
    stack: ["Claude Code", "Maestro"],
  },
  {
    title: "Shared UI platform and design system",
    org: "RAKBANK",
    description:
      "One package per component, adopted by all 12 squads. English/Arabic with right-to-left support through a headless CMS, Islamic and conventional theming, a React Compiler rollout and a mock server for offline development.",
    stack: ["React", "Storybook", "Nx Cloud", "i18n / RTL"],
  },
  {
    title: "Journey observability",
    org: "RAKBANK",
    description:
      "An internal dashboard, used in testing and production, that shows each application’s end-to-end journey and backend call trace with masked data. Issue-resolution SLAs cut by 30%.",
    stack: ["Grafana", "Loki", "Prometheus", "Tracing"],
  },
]

export const personalProjects = [
  {
    title: "Bayni",
    org: "Personal project, in development",
    description:
      "My own product: a business app for creators, covering brand deals, invoices and payments, calendar, contract checks and a media kit. It has a React Native app, a React web app and a Python backend.",
    stack: ["React Native", "Expo", "React", "Nx", "Python", "FastAPI", "MongoDB"],
  },
  {
    title: "Little Lines",
    org: "Web app for kids",
    description: "Calm colouring and letter tracing for ages 3 to 8, with no ads and nothing to download.",
    stack: ["JavaScript", "Web"],
  },
  {
    title: "MakeMeRich",
    org: "Personal project",
    description: "A side project of mine.",
    stack: [],
  },
]

export const experience = [
  {
    company: "RAKBANK (Digital Banking), Dubai",
    role: "Lead Engineer",
    period: "01/2024 – Present",
    points: [
      "Lead and mentor a 5-engineer squad in a 15-engineer frontend organisation across business banking web, onboarding and the retail and business mobile apps.",
      "Own business banking payments end to end: local and international transfers, FX/cross-currency, payee management and payment history with repeat/modify, plus card block/replace and the post-login dashboard. Built with React, TypeScript, Nx, Redux Toolkit/RTK Query and Tailwind, responsive to the design system’s grid.",
      "Deliver digital business account onboarding across desktop, phone and in-app WebView: eligibility and licence lookup, KYC/identity verification (OCR document scan, face verification), multi-stakeholder journeys, e-signature, straight-through fulfilment and save-and-resume. Account opening went from 24 hours to instant for straight-through journeys.",
      "Built a portal for relationship officers with search, dashboard and invites.",
      "Work full stack across the Java 21/Spring Boot backend-for-frontend, OpenAPI contracts, API gateway routes and shared SDK: pre-login, post-login and refresh token flows, web-to-mobile QR hand-off and error pass-through.",
      "Migrated 300k retail customers to the new platform with zero downtime, and moved agents and in-flight applications off legacy onboarding apps with a secure one-time-code hand-off, a grace period and business-rule parity.",
      "Build fraud and security into each journey: device-profiling/fraud SDK, bot protection on identity endpoints and centralised suspension handling through a global interceptor.",
      "Set SonarQube quality gates, lint parity and coding standards, with 40%+ fewer bugs reaching code review.",
    ],
  },
  {
    company: "RAKBANK, Dubai",
    role: "Senior Engineer",
    period: "04/2023 – 12/2023",
    points: [
      "Led the business banking onboarding journey (React, Redux Toolkit, Redux-Saga, Spring Boot) and cut account opening turnaround time by 60% by integrating OCR and face recognition SDKs.",
      "Built rule-driven prefilled fields from KYC data, and microservices for customer authenticity, liveness and trade licence checks.",
    ],
  },
  {
    company: "Lisec Automation FZ LLC, Dubai",
    role: "Team Lead and Senior Developer",
    period: "08/2021 – 04/2023",
    points: [
      "Led and mentored developers and built a culture of continuous improvement.",
      "Designed scalable React architectures for SaaS products and owned delivery end to end.",
      "Built a custom drag-and-drop dashboard where users arrange widgets and charts.",
      "Ran Git workflows, Agile practices and release cycles, and integrated third-party SDKs and charting.",
    ],
  },
  {
    company: "Lisec Automation FZ LLC, Dubai",
    role: "Web Developer",
    period: "11/2017 – 07/2021",
    points: ["Built a reusable React UI framework, managed state with Redux and Flux, set up Jenkins CI/CD and worked in Agile and Kanban."],
  },
  {
    company: "Ebizon NetInfo Pvt Ltd, Noida, India",
    role: "Software Analyst",
    period: "09/2016 – 10/2017",
    points: ["Built websites, custom themes and plugins on WordPress and Drupal with PHP."],
  },
]

export const loop = [
  { step: "Specify", detail: "Spec-driven with Spec Kit" },
  { step: "Plan", detail: "A planner agent breaks down the work" },
  { step: "Build", detail: "Coder agents implement it" },
  { step: "Test", detail: "Nightly end-to-end runs" },
  { step: "Approve", detail: "Human approval gates" },
]

// The skills table near the top of the page. "core" is what a reader should spot first.
export const skills = [
  {
    area: "AI and agentic engineering",
    core: ["Claude Code", "Multi-agent orchestration", "MCP integrations"],
    also: "Spec Kit, custom skills and slash commands",
  },
  {
    area: "Frontend",
    core: ["TypeScript", "React", "Next.js"],
    also: "Nx, Redux Toolkit/RTK Query, react-hook-form + zod, Tailwind CSS, Storybook, Vitest, i18n (English/Arabic, RTL), microfrontends",
  },
  {
    area: "Mobile",
    core: ["React Native", "Maestro"],
    also: "Angular/Cordova to React Native migration, WebView bridges",
  },
  {
    area: "Backend and APIs",
    core: ["Java 21", "Spring Boot (BFF)", "Node.js"],
    also: "OpenAPI, Kong API gateway, REST, OAuth2/OIDC token flows, NestJS, Kafka",
  },
  {
    area: "DevOps and observability",
    core: ["Kubernetes", "Docker", "GitHub Actions"],
    also: "Nx Cloud, Azure DevOps, SonarQube, Grafana, Loki, Prometheus",
  },
  {
    area: "Banking domain",
    core: ["Payments and FX", "KYC and onboarding", "Fraud controls"],
    also: "Retail and business digital banking, card servicing, Islamic and conventional banking, English/Arabic (RTL)",
  },
]

export const awards = [
  { title: "Winning Performance Award ×2", when: "RAKBANK, 01/2025", detail: "Business banking onboarding and lending squad; customer satisfaction module." },
  { title: "Best Performer", when: "RAKBANK, 03/2024", detail: "Revamped business banking onboarding journey." },
]

export const education = {
  degree: "B.Tech, Computer Science",
  school: "University of Kerala, India",
  period: "2012–2016",
  languages: "English, Hindi, Malayalam",
}
