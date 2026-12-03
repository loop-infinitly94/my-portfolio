import { Section } from "@/components/section"
import { ThemeToggle } from "@/components/theme-toggle"
import { about, agentic, awards, education, experience, site, skills, stack, stats, work } from "@/lib/content"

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

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

      <header className="sticky top-0 z-10 border-b border-line bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-4 px-6">
          <a href="#top" aria-label={site.name} className="font-serif text-2xl whitespace-nowrap">
            <span className="hidden sm:inline">{site.name}</span>
            <span className="sm:hidden">SK</span>
            <span className="text-accent">.</span>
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

      <main id="top" className="mx-auto max-w-4xl px-6">
        <section className="py-16 sm:py-28">
          <div className="rise">
            <p className="mb-6 font-mono text-xs tracking-[0.18em] text-muted uppercase">
              {site.role} · {site.location}
            </p>
            <h1 className="font-serif text-5xl leading-[1.02] tracking-tight text-balance sm:text-7xl">
              I build mobile, web and backend products with <em className="text-accent">agentic development.</em>
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted">
              Hi, I’m Shyam. At RAKBANK I’m platforming the personal banking app and building a new business banking
              experience. Bayni is my personal project.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm">
              <a
                href={primary}
                className="rounded-full bg-ink px-6 py-3 font-medium text-paper transition-opacity hover:opacity-80"
              >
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
        </section>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line py-12 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="max-w-40 text-sm leading-snug text-muted">{stat.label}</dt>
              <dd className="font-serif text-4xl whitespace-nowrap sm:text-5xl">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <Section id="about" title="About">
          <div className="space-y-5 font-serif text-2xl leading-snug sm:text-[1.75rem]">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section id="agentic" title="Agentic development">
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {agentic.map((item) => (
              <li key={item.title}>
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="stack" title="Mobile, web & backend">
          <ul className="-my-6 divide-y divide-line">
            {stack.map((item) => (
              <li key={item.title} className="py-6">
                <h3 className="font-serif text-3xl">{item.title}</h3>
                <p className="mt-2 font-mono text-xs text-accent">{item.tools}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="space-y-14">
            {experience.map((job) => (
              <li key={`${job.company}-${job.role}`}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h3 className="text-lg font-medium">
                    {job.role} <span className="text-muted">· {job.company}</span>
                  </h3>
                  <p className="shrink-0 font-mono text-xs text-muted">
                    {job.period} · {job.place}
                  </p>
                </div>
                <div className="mt-3 space-y-4 text-[15px] leading-relaxed text-muted">
                  <p>{job.summary}</p>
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

        <Section id="work" title="Selected work">
          <ul className="-my-7 divide-y divide-line">
            {work.map((project) => {
              const body = (
                <>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="font-serif text-3xl transition-colors group-hover:text-accent">{project.title}</h3>
                    <span className="shrink-0 font-mono text-xs text-muted">
                      {project.org}
                      {project.href && <span aria-hidden="true"> ↗</span>}
                    </span>
                  </div>
                  <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">{project.description}</p>
                  <p className="mt-3 font-mono text-xs text-muted">{project.stack.join(" / ")}</p>
                </>
              )
              return (
                <li key={project.title}>
                  {project.href ? (
                    <a href={project.href} className="group block py-7">
                      {body}
                    </a>
                  ) : (
                    <div className="py-7">{body}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="space-y-6">
            {skills.map((skill) => (
              <div key={skill.group} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="text-sm font-medium sm:pt-0.5">{skill.group}</dt>
                <dd className="text-[15px] leading-relaxed text-muted">{skill.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="recognition" title="Recognition">
          <ul className="space-y-6">
            {awards.map((award) => (
              <li key={award.detail} className="flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-medium">{award.title}</h3>
                  <p className="text-[15px] text-muted">{award.detail} · RAKBANK</p>
                </div>
                <span className="font-mono text-xs text-muted">{award.date}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="education" title="Education">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-medium">{education.degree}</h3>
            <span className="font-mono text-xs text-muted">{education.period}</span>
          </div>
          <p className="text-[15px] text-muted">{education.school}</p>
          <p className="mt-4 text-[15px] text-muted">Languages: {education.languages}</p>
        </Section>

        <Section id="contact" title="Contact">
          <p className="font-serif text-4xl leading-tight text-balance sm:text-6xl">
            Have something worth building? <em className="text-accent">Let’s talk.</em>
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {contactOptions.map((option) => (
              <li key={option.title}>
                <a
                  href={option.href}
                  className="group flex h-full flex-col rounded-2xl border border-line p-6 transition-colors hover:border-accent"
                >
                  <h3 className="font-serif text-2xl">{option.title}</h3>
                  <p className="mt-2 mb-6 text-[15px] leading-relaxed text-muted">{option.text}</p>
                  <span className="mt-auto text-sm break-all group-hover:text-accent">{option.action} →</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-4xl flex-wrap justify-between gap-4 px-6 py-8 text-sm text-muted">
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
