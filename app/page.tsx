import { existsSync } from "node:fs"
import { join } from "node:path"
import Image from "next/image"
import { Reveal } from "@/components/reveal"
import { Section } from "@/components/section"
import { AgentSession } from "@/components/session"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  apps,
  awards,
  education,
  experience,
  hero,
  heroSession,
  loop,
  personalProjects,
  practice,
  projects,
  results,
  sessions,
  site,
  skills,
} from "@/lib/content"

const nav = [
  { href: "#agentic", label: "Agentic" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
]

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  knowsLanguage: education.languages.split(", "),
  address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
  sameAs: [site.linkedin, site.github],
}

const sessionLink = site.bookingUrl ?? `mailto:${site.email}?subject=${encodeURIComponent("Session request")}`

const hasResume = existsSync(join(process.cwd(), "public", site.resume))

const contactLinks = [
  { label: site.email, href: `mailto:${site.email}` },
  { label: site.phone, href: `tel:${site.phone.replaceAll(" ", "")}` },
  { label: "Book a session", href: sessionLink },
  { label: "LinkedIn", href: site.linkedin },
  { label: "GitHub", href: site.github },
  ...(hasResume ? [{ label: "Download résumé", href: site.resume }] : []),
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

function Row({ title, meta, children }: { title: string; meta?: string[]; children: React.ReactNode }) {
  return (
    <li className="grid gap-3 border-t border-line py-6 md:grid-cols-[1fr_2fr] md:gap-8">
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        {meta?.map((line) => (
          <p key={line} className="text-sm text-muted tabular-nums">
            {line}
          </p>
        ))}
      </div>
      <div className="min-w-0">{children}</div>
    </li>
  )
}

function ProjectRows({ items }: { items: { title: string; org: string; description: string; stack: string[] }[] }) {
  return (
    <ul>
      {items.map((item) => (
        <Row key={item.title} title={item.title} meta={[item.org]}>
          <p className="max-w-[65ch]">{item.description}</p>
          {item.stack.length > 0 && (
            <div className="mt-3">
              <Tags items={item.stack} />
            </div>
          )}
        </Row>
      ))}
    </ul>
  )
}

const button = "inline-block rounded-lg border border-ink px-5 py-3 font-semibold transition-transform hover:-translate-y-0.5"

export default function Home() {
  const [lead, ...others] = sessions
  const agentic = projects.filter((item) => item.title.startsWith("Agentic"))
  const platform = projects.filter((item) => !item.title.startsWith("Agentic"))

  return (
    <div className="mx-auto max-w-[1100px] px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <Reveal />

      <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 text-sm">
        <a href="#top" className="font-semibold">
          {site.name}
        </a>
        <div className="flex flex-wrap items-center gap-3 sm:gap-6">
          <nav aria-label="Sections" className="flex flex-wrap gap-3 text-muted sm:gap-6">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="underline-offset-4 hover:text-ink hover:underline">
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="top" className="leading-relaxed">
        <section className="grid gap-12 pt-6 pb-16 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14 lg:pt-14">
          <div>
            <h1 className="rise text-4xl leading-[1.06] font-semibold tracking-[-0.025em] text-balance sm:text-[3.6rem]">
              {hero.title}
            </h1>
            <p className="rise mt-5 max-w-[34em] text-xl [animation-delay:0.1s]">{hero.intro}</p>
            <div className="rise mt-7 flex flex-wrap gap-3 [animation-delay:0.2s]">
              <a href={`mailto:${site.email}`} className={`${button} bg-ink text-paper`}>
                Email me
              </a>
              <a href="#agentic" className={button}>
                See how it works
              </a>
            </div>
          </div>
          <div className="min-w-0">
            <AgentSession session={heroSession} autoplay />
            <p className="mt-2 text-sm text-muted">Illustration</p>
          </div>
        </section>

        <ul className="grid gap-8 border-y border-line py-7 md:grid-cols-3">
          {results.map((item) => (
            <li key={item.figure}>
              <p className="text-3xl font-semibold tracking-[-0.02em]">{item.figure}</p>
              <p className="text-sm text-muted">{item.label}</p>
            </li>
          ))}
        </ul>

        <Section id="agentic" title="AI and agentic engineering">
          <ol data-reveal="loop" className="loop mb-8 grid gap-4 md:grid-cols-5">
            {loop.map((item, index) => (
              <li key={item.step} className="border-t-2 border-ink pt-3" style={{ "--i": index } as React.CSSProperties}>
                <p className="font-semibold">{item.step}</p>
                <p className="text-sm text-muted">{item.detail}</p>
              </li>
            ))}
          </ol>
          <div className="grid items-start gap-4 md:grid-cols-2">
            <AgentSession session={lead} className="md:col-span-2" />
            {others.map((session) => (
              <AgentSession key={session.title} session={session} />
            ))}
          </div>
          <p className="mt-2 text-sm text-muted">Illustrations of the workflows, not real session logs.</p>
          <div className="my-8 max-w-[65ch] space-y-4">
            {practice.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <ProjectRows items={agentic} />
        </Section>

        <Section id="work" title="Selected work">
          <div className="space-y-16">
            {apps.map((app) => (
              <article key={app.title} className="grid gap-6 md:grid-cols-[5fr_7fr] md:items-center md:gap-12">
                <div>
                  <h3 className="text-2xl font-semibold">{app.title}</h3>
                  <p className="text-sm text-muted">{app.org}</p>
                  <p className="mt-3">{app.description}</p>
                </div>
                <div
                  data-reveal="shots"
                  className={`shots grid gap-3.5 rounded-2xl bg-tint p-4 sm:p-6 ${app.shots.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}
                >
                  {app.shots.map((shot) => (
                    <Image
                      key={shot.src}
                      src={shot.src}
                      alt={shot.alt}
                      width={392}
                      height={696}
                      sizes="(min-width: 768px) 300px, 45vw"
                      className="h-auto w-full rounded-lg"
                    />
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted">App Store listing images, © RAKBANK.</p>
          <h3 className="mt-16 mb-4 text-2xl font-semibold">Platform work</h3>
          <ProjectRows items={platform} />
        </Section>

        <Section id="experience" title="Experience">
          <ol>
            {experience.map((job) => (
              <Row key={`${job.company}-${job.role}`} title={job.role} meta={[job.company, job.period]}>
                <ul className="max-w-[65ch] list-disc space-y-2 pl-5 marker:text-muted">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </Row>
            ))}
          </ol>
        </Section>

        <Section id="skills" title="Skills">
          <ul>
            {skills.map((skill) => (
              <Row key={skill.area} title={skill.area}>
                <Tags items={skill.core} />
                <p className="mt-2 text-sm text-muted">{skill.also}</p>
              </Row>
            ))}
          </ul>
        </Section>

        <Section id="personal" title="Personal projects">
          <ProjectRows items={personalProjects} />
        </Section>

        <Section id="awards" title="Awards and education">
          <ul>
            {awards.map((award) => (
              <Row key={award.title} title={award.title} meta={[award.when]}>
                <p>{award.detail}</p>
              </Row>
            ))}
            <Row title={education.degree} meta={[education.period]}>
              <p>
                {education.school}. Languages: {education.languages}.
              </p>
            </Row>
          </ul>
        </Section>

        <section id="contact" aria-labelledby="contact-title" className="mt-20 border-t border-line py-12">
          <h2 id="contact-title" className="text-2xl font-semibold text-balance">
            Hiring, or have something to build?
          </h2>
          <p className="mt-2 mb-5 max-w-[65ch]">
            Write to me about a role or a freelance project, or ask for a session on React Native, architecture or
            agentic development.
          </p>
          <Links />
        </section>
      </main>

      <footer className="border-t border-line py-8 text-sm text-muted">
        © {new Date().getFullYear()} {site.name}
      </footer>
    </div>
  )
}
