export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid gap-6 border-t border-line py-12 md:grid-cols-[13rem_1fr] md:gap-10 md:py-16"
    >
      <h2 id={`${id}-title`} className="text-2xl leading-tight font-semibold tracking-[-0.015em] text-balance">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}
