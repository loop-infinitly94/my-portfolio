// All text on the site lives here. Edit this file to update the portfolio.

export const site = {
  name: "Shyam Kumar",
  role: "Lead Engineer",
  url: "https://www.shyamportfolio.dev",
  location: "Dubai, UAE",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || null,
  linkedin: "https://www.linkedin.com/in/shyam-kumar94",
  github: "https://github.com/loop-infinitly94",
  description:
    "Lead Engineer in Dubai building React Native, web and backend products with Spring Boot, Node.js and Python, and agentic development workflows.",
}

export const about = [
  "I have 10 years of IT experience and work across the whole product: React Native apps, React and Next.js on the web, and backends in Spring Boot, Node.js and Python.",
  "I lead a squad of five engineers, and I put agents to work on real delivery: building features, fixing bugs and testing end to end, with engineers reviewing what ships.",
]

export const stats = [
  { value: "10", label: "years in IT" },
  { value: "40–50%", label: "faster team delivery with agentic workflows" },
  { value: "40%+", label: "fewer bugs reaching code review" },
  { value: "~40%", label: "less design-to-code handoff time" },
]

export const agentic = [
  {
    title: "Feature development",
    text: "Stories pass a readiness check, then agents implement them across app and backend and open pull requests for review.",
  },
  {
    title: "Bug fixing",
    text: "Agents pick up defects, read the screenshots, trace each one to frontend or backend, and propose a fix as its own pull request.",
  },
  {
    title: "End-to-end testing",
    text: "Maestro journeys for React Native, with 35 flows in Bayni, plus Playwright and Cypress for web.",
  },
  {
    title: "Review and guardrails",
    text: "Custom agents for code review, test generation and documentation, backed by SonarQube gates and lint rules in CI.",
  },
  {
    title: "Figma to code",
    text: "AI-assisted design-to-code workflows that cut repetitive handoff work.",
  },
  {
    title: "Agent tooling",
    text: "Custom MCP servers and agent workflows built around Claude Code and GitHub Copilot.",
  },
]

export const sideProjects = [
  {
    title: "Little Lines",
    kind: "Web app for kids",
    description: "Calm colouring and letter tracing for ages 3 to 8, with no ads and nothing to download.",
    stack: ["JavaScript", "Web"],
    href: null,
  },
  {
    title: "MakeMeRich",
    kind: "Personal project",
    description: "A side project of mine.",
    stack: [],
    href: null,
  },
]

export const loop = [
  { step: "Story", detail: "Checked for readiness" },
  { step: "Build", detail: "Agents work across app and backend" },
  { step: "Test", detail: "End-to-end journeys" },
  { step: "Review", detail: "Review agents and quality gates" },
  { step: "Ship", detail: "An engineer approves the pull request" },
]

export const stack = [
  {
    title: "Mobile",
    tools: "React Native · Expo",
    text: "iOS and Android apps from one codebase, with end-to-end tests in Maestro.",
  },
  {
    title: "Web",
    tools: "React · Next.js · TypeScript",
    text: "Design systems, Storybook libraries and microfrontends with Module Federation.",
  },
  {
    title: "Backend",
    tools: "Spring Boot · Node.js · NestJS · Python · FastAPI",
    text: "REST APIs, microservices, Kafka, secure auth, and PostgreSQL, Oracle or MongoDB.",
  },
]

export const experience = [
  {
    company: "RAKBANK",
    role: "Lead Engineer",
    period: "2024 — Now",
    place: "Dubai",
    summary:
      "Currently platforming the personal banking app and working on the business banking app, leading a 5-engineer squad with agentic development built into how we deliver.",
    points: [
      "Designed agentic orchestration across the SDLC with custom agents for code review, test generation and documentation, raising delivery velocity by 40–50%.",
      "Built agent workflows for defect triage and fixing, taking reported bugs from analysis to a proposed fix for engineer review.",
      "Set up E2E automation with Maestro for React Native and Playwright and Cypress for web.",
      "Designed and built a business banking KYC journey across web and mobile, frontend and backend.",
      "Led end-to-end delivery of the Core Payments Module across 6 payment types: AANI (UAE Instant Payments), local transfers, SWIFT, RMT, cash pickup and e-wallet.",
    ],
    more: [
      "Own the shared React component library and design system, documented in Storybook and consumed across squads.",
      "Architected a microfrontend foundation with Nx, Module Federation and Yarn Workspaces so teams deploy banking features independently.",
      "Improved load performance across microfrontend modules through code splitting, lazy loading and dependency audits.",
      "Designed secure authentication with Keycloak (OAuth 2.0/OIDC, JWT), with standards enforced across all services.",
      "Reduced bugs reaching code review by 40%+ with SonarQube quality gates and custom lint rules in CI/CD.",
      "Introduced AI-assisted Figma-to-code workflows, cutting repetitive handoff time by about 40%.",
      "Run technical design and code reviews, defined the squad's coding standards, and evaluate vendor SDKs for compliance, performance and security.",
    ],
  },
  {
    company: "RAKBANK",
    role: "Senior Engineer",
    period: "2023",
    place: "Dubai",
    summary: "Led the business banking onboarding journey with React, Redux Toolkit, Redux-Saga and Spring Boot.",
    points: [
      "Cut account opening turnaround time by 60% by integrating OCR and face recognition SDKs.",
      "Automated onboarding with rule-driven prefilled fields from KYC data.",
      "Built microservices for customer authenticity validation, liveness checks and trade licence verification.",
    ],
  },
  {
    company: "Lisec Automation",
    role: "Team Lead & Senior Developer",
    period: "2021 — 2023",
    place: "Dubai",
    summary: "Led and mentored a development team building SaaS products.",
    points: [
      "Designed scalable React architectures and oversaw delivery, including a custom drag-and-drop dashboard.",
      "Ran Git workflows, Agile ceremonies and release cycles; integrated third-party SDKs and charting libraries.",
    ],
  },
  {
    company: "Lisec Automation",
    role: "Web Developer",
    period: "2017 — 2021",
    place: "Dubai",
    summary: "Led development of a reusable React UI framework with Redux and Flux, and integrated Jenkins CI/CD.",
    points: [],
  },
  {
    company: "Ebizon NetInfo",
    role: "Software Analyst",
    period: "2016 — 2017",
    place: "Noida",
    summary: "Built websites, themes and plugins on WordPress and Drupal with a PHP backend.",
    points: [],
  },
]

export const work = [
  {
    title: "Bayni",
    org: "Personal project",
    description:
      "My own product, in development: a business app for creators with brand deals, invoices and payments, calendar, contract checks and media kit. React Native app, React web app and a Python backend, with agentic feature work, bug fixing and E2E tests.",
    stack: ["React Native", "Expo", "React", "Nx", "Python", "FastAPI", "MongoDB"],
    href: null,
  },
  {
    title: "RAKBANK Personal Banking App",
    org: "RAKBANK",
    description: "Currently platforming RAKBANK’s app for personal banking customers.",
    stack: ["React Native", "Nx", "TypeScript"],
    href: null,
  },
  {
    title: "RAKBANK Business Banking App",
    org: "RAKBANK",
    description: "Currently working on RAKBANK’s app for business banking customers.",
    stack: ["Mobile banking"],
    href: null,
  },
  {
    title: "Business Banking KYC",
    org: "RAKBANK",
    description: "An end-to-end KYC journey across web and mobile, designed and built from frontend to backend.",
    stack: ["Web", "Mobile", "Backend"],
    href: null,
  },
  {
    title: "QuickApply Business Banking",
    org: "RAKBANK",
    description:
      "Rule-driven account opening, prefilled from KYC documents, with OCR and face recognition built in.",
    stack: ["React", "Redux-Saga", "Spring Boot", "Oracle"],
    href: "https://quickapply.rakbank.ae/digitalbank",
  },
  {
    title: "LIS.analytics",
    org: "Lisec",
    description: "Live production monitoring with a custom drag-and-drop dashboard and SVG visualisation.",
    stack: ["React", "Redux Toolkit", "Chart.js", "SVG"],
    href: "https://www.lisec.com/solutions/software/detail/data-insight/lisanalytics",
  },
  {
    title: "LIS.dispatch",
    org: "Lisec",
    description: "Delivery logistics that maps planning and delivery end to end, with routing and tracking.",
    stack: ["React", "Redux Toolkit", "Google Maps API"],
    href: null,
  },
]

export const skills = [
  { group: "Agentic development", items: "Agentic orchestration, feature and bug-fix agents, custom MCP servers, Figma to code, Claude Code, GitHub Copilot" },
  { group: "Testing & quality", items: "Maestro, Playwright, Cypress, Jest, SonarQube, shift-left testing" },
  { group: "Mobile", items: "React Native, Expo" },
  {
    group: "Web",
    items: "React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, SCSS, Redux Toolkit, RTK Query, Zustand, Storybook",
  },
  {
    group: "Backend & data",
    items: "Spring Boot, Node.js, NestJS, Python, FastAPI, REST, microservices, event-driven design, Kafka, PostgreSQL, Oracle, MongoDB",
  },
  { group: "Architecture", items: "Nx, Yarn Workspaces, Module Federation, Webpack, Vite, design systems, performance tuning" },
  { group: "Security & DevOps", items: "OAuth 2.0, OpenID Connect, JWT, Keycloak, GitHub Actions, Azure DevOps, Jenkins, Docker, Sentry, AWS CloudWatch" },
  { group: "Ways of working", items: "SAFe, Scrum, Kanban, design reviews, mentoring, UAT and release sign-off" },
]

export const awards = [
  { title: "Winning Performance Award", detail: "Led the business banking onboarding and lending squad", date: "2025" },
  { title: "Winning Performance Award", detail: "Delivered the customer satisfaction module", date: "2025" },
  { title: "Best Performer", detail: "Revamped the business banking onboarding journey", date: "2024" },
]

export const education = {
  degree: "B.Tech, Computer Science",
  school: "University of Kerala, India",
  period: "2012 — 2016",
  languages: "English (fluent), Hindi, Malayalam",
}
