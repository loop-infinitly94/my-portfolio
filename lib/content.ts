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
  "I have 10 years of experience in IT and I work across the whole product: React Native apps, React and Next.js on the web, and backends in Spring Boot, Node.js and Python.",
]

// Agentic development, written as prose.
export const practice = [
  "Agentic development is part of how I deliver. Once a story is clear enough to build, agents implement it across the app and the backend and open a pull request. An engineer reads it and decides whether it ships.",
  "Bugs go the same way. An agent reads the report and its screenshots, works out whether the fault is in the frontend or the backend, and proposes a fix for review.",
  "Testing runs end to end, with Maestro for React Native (35 flows in Bayni) and Playwright and Cypress for the web. Around that I build review agents, MCP servers and Figma-to-code workflows using Claude Code and GitHub Copilot.",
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

export const experience = [
  {
    company: "RAKBANK",
    role: "Lead Engineer",
    period: "2024 to now",
    summary:
      "Currently platforming the personal banking app and working on the business banking app. I lead an engineering squad and bring agentic development into how we deliver.",
  },
  {
    company: "RAKBANK",
    role: "Senior Engineer",
    period: "2023",
    summary: "Led business banking onboarding work with React and Spring Boot.",
  },
  {
    company: "Lisec Automation",
    role: "Team Lead and Senior Developer",
    period: "2021 to 2023",
    summary: "Led and mentored a team building SaaS products, including a custom drag-and-drop dashboard.",
  },
  {
    company: "Lisec Automation",
    role: "Web Developer",
    period: "2017 to 2021",
    summary: "Led development of a reusable React UI framework and set up Jenkins CI/CD.",
  },
  {
    company: "Ebizon NetInfo",
    role: "Software Analyst",
    period: "2016 to 2017",
    summary: "Built websites, themes and plugins on WordPress and Drupal with a PHP backend.",
  },
]

export const work = [
  {
    title: "Bayni",
    org: "Personal project, in development",
    description:
      "My own product: a business app for creators, covering brand deals, invoices and payments, calendar, contract checks and a media kit. It has a React Native app, a React web app and a Python backend.",
    stack: ["React Native", "Expo", "React", "Nx", "Python", "FastAPI", "MongoDB"],
    href: null,
  },
  {
    title: "Personal Banking App",
    org: "RAKBANK",
    description: "Currently platforming the app for personal banking customers.",
    stack: ["React Native", "Nx", "TypeScript"],
    href: null,
  },
  {
    title: "Business Banking App",
    org: "RAKBANK",
    description: "Currently working on the app for business banking customers.",
    stack: [],
    href: null,
  },
  {
    title: "QuickApply Business Banking",
    org: "RAKBANK",
    description: "Online account opening for businesses.",
    stack: ["React", "Spring Boot"],
    href: "https://quickapply.rakbank.ae/digitalbank",
  },
  {
    title: "LIS.analytics",
    org: "Lisec",
    description: "Live production monitoring with a drag-and-drop dashboard.",
    stack: ["React", "Redux Toolkit", "Chart.js", "SVG"],
    href: "https://www.lisec.com/solutions/software/detail/data-insight/lisanalytics",
  },
  {
    title: "LIS.dispatch",
    org: "Lisec",
    description: "Delivery logistics covering planning, routing and tracking.",
    stack: ["React", "Redux Toolkit", "Google Maps API"],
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

// The skills table near the top of the page. "core" is what a reader should spot first.
export const skills = [
  {
    area: "Mobile",
    summary: "iOS and Android apps from one codebase",
    core: ["React Native", "Expo", "TypeScript"],
    also: "Maestro end-to-end tests",
  },
  {
    area: "Web",
    summary: "Web apps, design systems and microfrontends",
    core: ["React", "Next.js", "TypeScript"],
    also: "JavaScript, HTML, CSS, Tailwind CSS, SCSS, Redux Toolkit, RTK Query, Zustand, Storybook",
  },
  {
    area: "Backend and data",
    summary: "APIs, services and the data behind them",
    core: ["Spring Boot", "Node.js", "Python"],
    also: "NestJS, FastAPI, REST, microservices, event-driven design, Kafka, PostgreSQL, Oracle, MongoDB",
  },
  {
    area: "Agentic development",
    summary: "Feature work, bug fixing and testing with agents",
    core: ["Claude Code", "GitHub Copilot", "MCP servers"],
    also: "Agentic orchestration, feature and bug-fix agents, Figma to code",
  },
  {
    area: "Testing and quality",
    summary: "End-to-end coverage and quality gates",
    core: ["Maestro", "Playwright", "Cypress"],
    also: "Jest, SonarQube, shift-left testing",
  },
  {
    area: "Architecture and DevOps",
    summary: "Structure, security and release",
    core: ["Nx", "Module Federation", "Docker"],
    also: "Yarn Workspaces, Webpack, Vite, performance tuning, OAuth 2.0, OpenID Connect, JWT, Keycloak, GitHub Actions, Azure DevOps, Jenkins, Sentry, AWS CloudWatch",
  },
  {
    area: "Leading teams",
    summary: "Squad leadership and delivery",
    core: ["Mentoring", "Design reviews", "Release sign-off"],
    also: "SAFe, Scrum, Kanban, UAT",
  },
]

export const awards = "At RAKBANK I received the Winning Performance Award twice in 2025 and Best Performer in 2024."

export const education = {
  degree: "B.Tech, Computer Science",
  school: "University of Kerala, India",
  period: "2012 to 2016",
  languages: "English (fluent), Hindi, Malayalam",
}
