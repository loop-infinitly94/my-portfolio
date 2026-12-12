import type { Session, SessionLine } from "@/lib/content"

const tone: Record<SessionLine["kind"], { who: string; text: string }> = {
  prompt: { who: "text-[#8db0ff]", text: "text-white" },
  lead: { who: "text-[#8db0ff]", text: "" },
  sub: { who: "pl-[2ch] text-[#c4cad3] before:text-[#8b929d] before:content-['└_']", text: "" },
  gate: { who: "text-[#f2c66d]", text: "text-[#f2c66d]" },
  done: { who: "text-[#7fd6a2]", text: "text-[#7fd6a2]" },
  fail: { who: "text-[#ff9d94]", text: "text-[#ff9d94]" },
}

// A terminal is dark in both themes. With autoplay the lines type in on load; otherwise when scrolled into view.
export function AgentSession({ session, autoplay, className = "" }: { session: Session; autoplay?: boolean; className?: string }) {
  return (
    <figure
      data-reveal={autoplay ? undefined : "session"}
      className={`session ${autoplay ? "on" : ""} overflow-hidden rounded-xl border border-line bg-[#14161a] font-mono text-sm leading-normal text-[#e6e8ec] ${className}`}
    >
      <figcaption className="flex items-center gap-1.5 border-b border-[#2b2f36] px-4 py-3 text-[#a3aab5]">
        {[0, 1, 2].map((dot) => (
          <span key={dot} aria-hidden="true" className="size-2.5 rounded-full bg-[#3a3f47]" />
        ))}
        <span className="ml-2">{session.title}</span>
      </figcaption>
      <ol className="px-4 py-3.5">
        {session.lines.map((line, index) => (
          <li
            key={`${line.who}-${line.text}`}
            className="grid py-[5px] sm:grid-cols-[14ch_1fr] sm:gap-2.5"
            style={{ "--i": index } as React.CSSProperties}
          >
            <b className={`font-semibold ${tone[line.kind].who}`}>{line.who}</b>
            <span className={tone[line.kind].text}>{line.text}</span>
          </li>
        ))}
      </ol>
    </figure>
  )
}
