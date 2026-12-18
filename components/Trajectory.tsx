interface TrajectoryStep {
  code: string
  title: string
  description: string
}

interface TrajectoryProps {
  content: {
    eyebrow: string
    title: string
    steps: TrajectoryStep[]
  }
}

export default function Trajectory({ content }: TrajectoryProps) {
  return (
    <section
      id="trayectoria"
      aria-labelledby="trajectory-title"
      className="relative z-10 py-16 md:py-24 border-t border-[var(--border)]"
    >
      <div className="container-custom">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent-violet)] mb-3">
          {content.eyebrow}
        </p>
        <h2
          id="trajectory-title"
          className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-[var(--text)] max-w-3xl"
        >
          {content.title}
        </h2>
        <ol className="mt-10 grid md:grid-cols-3 border-t border-[var(--border-strong)]">
          {content.steps.map((step) => (
            <li key={step.code} className="pt-6 md:pr-8 pb-6 md:pb-0">
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--primary)]">
                [{step.code}]
              </span>
              <h3 className="mt-2 text-xl font-semibold tracking-[-0.015em] text-[var(--text)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--text-soft)]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
