import { Section } from "@/components/section"
import { ThemeToggle } from "@/components/theme-toggle"
import { about, agentic, awards, education, experience, loop, sideProjects, site, skills, stack, stats, work } from "@/lib/content"

const nav = [
  { href: "#agentic", label: "Agentic" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
]

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
  sameAs: [site.linkedin, site.github],
}

const primary = site.email ? `mailto:${site.email}` : site.linkedin

const sessionLink =
  site.bookingUrl ?? (site.email ? `mailto:${site.email}?subject=${encodeURIComponent("Session request")}` : site.linkedin)

const contactOptions = [
  {
    title: "Send an email",
    text: "For roles, projects and collaborations.",
    action: site.email ?? "Message me on LinkedIn",
    href: primary,
  },
  {
    title: "Book a session",
    text: "Talk through agentic development, React Native or architecture.",
    action: site.bookingUrl ? "Pick a time" : "Request a session",
    href: sessionLink,
  },
]

function Points({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="relative pl-5 before:absolute before:top-[0.8em] before:left-0 before:h-px before:w-2 before:bg-accent">
          {item}
        </li>
      ))}
    </ul>
  )
}

const label = "font-mono text-xs tracking-[0.16em] uppercase"
const [featured, ...otherWork] = work

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

      <header className="sticky top-0 z-10 border-b border-line bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-6">
          <a href="#top" aria-label={site.name} className="font-semibold tracking-tight whitespace-nowrap">
            <span className="hidden sm:inline">{site.name}</span>
            <span className="sm:hidden">SK</span>
            <span className="text-accent">_</span>
          </a>
          <div className="flex items-center gap-3 sm:gap-7">
            <nav aria-label="Sections" className="flex gap-2.5 text-xs text-muted sm:gap-7 sm:text-sm">
              {nav.map((item) => (
                <a key={item.href} href={item.href} className="transition-colors hover:text-ink">
                  {item.label}
                </a>
              ))}
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6">
        <section className="grid gap-14 py-16 sm:py-24 lg:grid-cols-[1fr_21rem] lg:items-end">
          <div className="rise">
            <p className={`${label} mb-6 text-muted`}>
              {site.role} · {site.location}
            </p>
            <h1 className="text-[clamp(2.25rem,7.5vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">
              Mobile, web and backend products, built with <span className="text-accent">agentic development.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
              Hi, I’m Shyam. At RAKBANK I’m platforming the personal banking app and currently working on business
              banking. Bayni is my personal project.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm">
              <a href={primary} className="bg-ink px-6 py-3.5 font-medium text-paper transition-opacity hover:opacity-80">
                Get in touch
              </a>
              <a href={site.linkedin} className="link">
                LinkedIn
              </a>
              <a href={site.github} className="link">
                GitHub
              </a>
            </div>
          </div>

          <figure className="rise border border-line [animation-delay:120ms]">
            <figcaption className={`${label} border-b border-line px-5 py-4 text-muted`}>My delivery loop</figcaption>
            <ol className="px-5 py-2">
              {loop.map((item, index) => (
                <li key={item.step} className="relative flex gap-4 py-3.5">
                  {index < loop.length - 1 && <span aria-hidden="true" className="absolute top-8 -bottom-4 left-[5px] w-px bg-line" />}
                  <span
                    aria-hidden="true"
                    className="signal mt-1.5 size-[11px] shrink-0 rounded-full border border-muted"
                    style={{ animationDelay: `${index * 1.5}s` }}
                  />
                  <div>
                    <p className="font-mono text-sm">{item.step}</p>
                    <p className="text-sm text-muted">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </figure>
        </section>

        <dl className="grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-2 bg-paper p-5 sm:p-7">
              <dt className="max-w-44 text-sm leading-snug text-muted">{stat.label}</dt>
              <dd className="text-2xl font-semibold tracking-tight whitespace-nowrap sm:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <section aria-label="About" className="py-16 sm:py-24">
          <div className="max-w-4xl space-y-6 text-xl leading-snug tracking-tight sm:text-3xl">
            <p>{about[0]}</p>
            <p className="text-muted">{about[1]}</p>
          </div>
        </section>

        <Section id="agentic" title="Agentic development" intro="Agents do real delivery work. Engineers stay in charge of what ships.">
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {agentic.map((item, index) => (
              <li key={item.title} className="bg-paper p-6 sm:p-8">
                <p aria-hidden="true" className="font-mono text-xs text-accent">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-8 text-xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="work" title="Products and work">
          <article className="grid border border-line lg:grid-cols-[3fr_2fr]">
            <div className="p-6 sm:p-10">
              <p className={`${label} text-accent`}>{featured.org} · In development</p>
              <h3 className="mt-5 text-5xl font-semibold tracking-tight sm:text-7xl">{featured.title}</h3>
              <p className="mt-6 max-w-xl leading-relaxed text-muted">{featured.description}</p>
            </div>
            <ul className="grid content-center border-t border-line font-mono text-sm lg:border-t-0 lg:border-l">
              {featured.stack.map((tool) => (
                <li key={tool} className="border-b border-line px-6 py-3 last:border-b-0 sm:px-10">
                  {tool}
                </li>
              ))}
            </ul>
          </article>

          <ul className="mt-10 border-t border-line">
            {otherWork.map((project) => (
              <li key={project.title} className="grid gap-3 border-b border-line py-7 md:grid-cols-[18rem_1fr_5rem] md:gap-8">
                <div>
                  <h3 className="font-semibold tracking-tight">{project.title}</h3>
                  <p className="text-sm text-muted">{project.org}</p>
                </div>
                <div>
                  <p className="leading-relaxed text-muted">{project.description}</p>
                  <p className="mt-2 font-mono text-xs text-muted">{project.stack.join(" · ")}</p>
                </div>
                {project.href && (
                  <a href={project.href} aria-label={`Visit ${project.title}`} className="link justify-self-start text-sm md:justify-self-end">
                    Visit ↗
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projects" title="Freelance and side projects">
          <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
            {sideProjects.map((project) => (
              <li key={project.title} className="flex flex-col bg-paper p-6 last:odd:md:col-span-2 sm:p-8">
                <p className={`${label} text-accent`}>{project.kind}</p>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">{project.title}</h3>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">{project.description}</p>
                {project.stack.length > 0 && <p className="mt-4 font-mono text-xs text-muted">{project.stack.join(" · ")}</p>}
                {project.href && (
                  <a href={project.href} aria-label={`Visit ${project.title}`} className="link mt-6 self-start text-sm">
                    Visit ↗
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="stack" title="Across the stack">
          <ul className="grid gap-10 md:grid-cols-3">
            {stack.map((item) => (
              <li key={item.title} className="border-t-2 border-ink pt-5">
                <h3 className="text-2xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-3 font-mono text-xs leading-relaxed text-accent">{item.tools}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="border-t border-line">
            {experience.map((job) => (
              <li key={`${job.company}-${job.role}`} className="grid gap-4 border-b border-line py-9 md:grid-cols-[18rem_1fr] md:gap-8">
                <div>
                  <h3 className="font-semibold tracking-tight">{job.role}</h3>
                  <p className="text-sm text-muted">{job.company}</p>
                  <p className="mt-2 font-mono text-xs text-muted">
                    {job.period} · {job.place}
                  </p>
                </div>
                <div className="max-w-2xl space-y-4 text-[15px] leading-relaxed text-muted">
                  <p className="text-base text-ink">{job.summary}</p>
                  {job.points.length > 0 && <Points items={job.points} />}
                  {job.more && (
                    <details className="group">
                      <summary className="link inline-block cursor-pointer text-sm text-ink">
                        <span className="group-open:hidden">Show {job.more.length} more</span>
                        <span className="hidden group-open:inline">Show less</span>
                      </summary>
                      <div className="mt-4">
                        <Points items={job.more} />
                      </div>
                    </details>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" title="Toolbox">
          <dl className="grid gap-x-12 gap-y-8 md:grid-cols-2">
            {skills.map((skill) => (
              <div key={skill.group} className="border-t border-line pt-4">
                <dt className={`${label} text-accent`}>{skill.group}</dt>
                <dd className="mt-3 text-[15px] leading-relaxed text-muted">{skill.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="recognition" title="Recognition">
          <ul className="grid gap-px border border-line bg-line md:grid-cols-3">
            {awards.map((award) => (
              <li key={award.detail} className="bg-paper p-6">
                <p className="font-mono text-xs text-accent">{award.date}</p>
                <h3 className="mt-6 font-semibold">{award.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{award.detail} · RAKBANK</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm leading-relaxed text-muted">
            {education.degree}, {education.school} ({education.period}). Languages: {education.languages}.
          </p>
        </Section>

        <Section id="contact" title="Let’s talk." intro="Have something worth building, or want to compare notes on agentic delivery?">
          <ul className="border-t border-line">
            {contactOptions.map((option) => (
              <li key={option.title} className="border-b border-line">
                <a href={option.href} className="group grid gap-2 py-7 md:grid-cols-[18rem_1fr_auto] md:items-center md:gap-8">
                  <h3 className="text-2xl font-semibold tracking-tight group-hover:text-accent">{option.title}</h3>
                  <p className="text-muted">{option.text}</p>
                  <span className="text-sm break-all group-hover:text-accent">{option.action} →</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 text-sm text-muted">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <div className="flex gap-6">
            <a href={site.linkedin} className="link">
              LinkedIn
            </a>
            <a href={site.github} className="link">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
