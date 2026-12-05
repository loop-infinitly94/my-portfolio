import { Section } from "@/components/section"
import { ThemeToggle } from "@/components/theme-toggle"
import { about, awards, education, experience, loop, practice, sideProjects, site, skills, work } from "@/lib/content"

const nav = [
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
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

const sessionLink =
  site.bookingUrl ?? (site.email ? `mailto:${site.email}?subject=${encodeURIComponent("Session request")}` : null)

const contactLinks = [
  ...(site.email ? [{ label: site.email, href: `mailto:${site.email}` }] : []),
  ...(sessionLink ? [{ label: "Book a session", href: sessionLink }] : []),
  { label: "LinkedIn", href: site.linkedin },
  { label: "GitHub", href: site.github },
]

function Links() {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-3">
      {contactLinks.map((item) => (
        <li key={item.label}>
          <a href={item.href} className="link [overflow-wrap:anywhere]">
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  )
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-tint px-2.5 py-1 text-sm font-medium">
          {item}
        </li>
      ))}
    </ul>
  )
}

function Entry({
  title,
  meta,
  aside,
  text,
  stack = [],
  href,
}: {
  title: string
  meta: string
  aside?: string
  text: string
  stack?: string[]
  href?: string | null
}) {
  return (
    <li className="border-t border-line py-7 first:border-t-0 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h3 className="text-lg font-semibold">
          {href ? (
            <a href={href} className="link">
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        {aside && <p className="text-sm text-muted tabular-nums">{aside}</p>}
      </div>
      <p className="text-sm text-muted">{meta}</p>
      <p className="mt-2 max-w-[65ch]">{text}</p>
      {stack.length > 0 && (
        <div className="mt-3">
          <Tags items={stack} />
        </div>
      )}
    </li>
  )
}

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

      <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line bg-paper py-4 text-sm">
        <a href="#top" className="font-semibold">
          {site.name}
        </a>
        <div className="flex items-center gap-3 sm:gap-5">
          <nav aria-label="Sections" className="flex gap-3 text-muted sm:gap-5">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-ink">
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="top" className="leading-relaxed">
        <section className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_20rem] lg:items-center">
          <div>
            <p className="text-lg font-semibold text-accent">
              {site.role} in {site.location}
            </p>
            <h1 className="mt-3 max-w-3xl text-[2rem] leading-tight font-semibold tracking-[-0.02em] text-balance sm:text-5xl sm:leading-[1.1]">
              I build mobile, web and backend products with{" "}
              <span className="underline decoration-accent decoration-2 underline-offset-[6px]">agentic development.</span>
            </h1>
            <p className="mt-6 max-w-[65ch] text-lg">
              I’m Shyam. {about[0]} At RAKBANK I’m platforming the personal banking app and currently working on business
              banking. Bayni is my personal project.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href="#contact" className="rounded-md bg-ink px-5 py-3 font-semibold text-paper hover:opacity-85">
                Get in touch
              </a>
              <Links />
            </div>
          </div>

          <figure className="rounded-lg border border-line">
            <figcaption className="border-b border-line px-5 py-3.5 font-semibold">My delivery loop</figcaption>
            <ol className="px-5 py-2">
              {loop.map((item, index) => (
                <li key={item.step} className="relative flex gap-4 py-3">
                  {index < loop.length - 1 && <span aria-hidden="true" className="absolute top-8 -bottom-3 left-[5px] w-px bg-line" />}
                  <span
                    aria-hidden="true"
                    className="signal mt-1.5 size-[11px] shrink-0 rounded-full border border-muted"
                    style={{ animationDelay: `${index * 1.5}s` }}
                  />
                  <div>
                    <p className="font-semibold">{item.step}</p>
                    <p className="text-sm leading-snug text-muted">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </figure>
        </section>

        <Section id="skills" title="Skills">
          <dl>
            {skills.map((skill) => (
              <div key={skill.area} className="grid gap-3 border-t border-line py-5 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <dt>
                  <span className="block font-semibold">{skill.area}</span>
                  <span className="block text-sm leading-snug text-muted">{skill.summary}</span>
                </dt>
                <dd>
                  <Tags items={skill.core} />
                  <p className="mt-2 text-sm text-muted">{skill.also}</p>
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="work" title="Work">
          <ul>
            {work.map((item) => (
              <Entry key={item.title} title={item.title} meta={item.org} text={item.description} stack={item.stack} href={item.href} />
            ))}
          </ul>
        </Section>

        <Section id="projects" title="Freelance and side projects">
          <ul>
            {sideProjects.map((item) => (
              <Entry key={item.title} title={item.title} meta={item.kind} text={item.description} stack={item.stack} href={item.href} />
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Experience">
          <ol>
            {experience.map((job) => (
              <Entry key={`${job.company}-${job.role}`} title={job.role} meta={job.company} aside={job.period} text={job.summary} />
            ))}
          </ol>
          <div className="mt-9 max-w-[65ch] space-y-3 border-t border-line pt-7">
            <p>{awards}</p>
            <p>
              {education.degree}, {education.school}, {education.period}. Languages: {education.languages}.
            </p>
          </div>
        </Section>

        <Section id="agentic" title="How I work">
          <div className="max-w-[65ch] space-y-4">
            {practice.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Get in touch">
          <p className="mb-5 max-w-[65ch]">
            Write to me about a role or a freelance project, or ask for a session on React Native, architecture or
            agentic development.
          </p>
          <Links />
        </Section>
      </main>

      <footer className="border-t border-line py-8 text-sm text-muted">
        © {new Date().getFullYear()} {site.name}
      </footer>
    </div>
  )
}
