export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="pt-20">
      <h2 id={`${id}-title`} className="mb-8 text-3xl leading-tight font-semibold tracking-[-0.02em] text-balance">
        {title}
      </h2>
      {children}
    </section>
  )
}
