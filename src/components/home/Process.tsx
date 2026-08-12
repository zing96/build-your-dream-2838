import { ArrowRight } from "lucide-react";
import { SectionReveal } from "./SectionReveal";

const PHASES = [
  {
    number: "01",
    window: "Days 0–14",
    label: "Surface",
    copy:
      "Sit inside the operation. Find where AI experimentation is already happening, what it costs today, and which work is worth owning. Baseline set in P&L terms.",
    points: ["Operational walkthrough", "Existing AI activity audit", "Cost and friction baseline"],
  },
  {
    number: "02",
    window: "Days 14–30",
    label: "Sequence",
    copy:
      "Rank the opportunities by business return, then commit. One executive team aligned behind one roadmap, with named owners and a scoreboard signed off at kickoff.",
    points: ["Ranked opportunity set", "Named owners per initiative", "Scoreboard agreed with leadership"],
  },
  {
    number: "03",
    window: "Days 30–90+",
    label: "Shepherd",
    copy:
      "Build, ship, and run it. First pilot in production by Day 45. By Day 90 the proven work scales and multiple outcomes are reporting against the baseline.",
    points: ["Day 45 — first pilot in production", "Day 90 — scale and multiple outcomes", "Adoption owned, not handed off"],
  },
] as const;

const MILESTONES = ["Align", "Surface", "Ship", "Scale"] as const;

export function Process() {
  return (
    <section id="approach" className="scroll-mt-24 border-b border-border bg-secondary/35 py-20 sm:py-28 lg:py-32" aria-labelledby="process-heading">
      <div className="section-max section-pad">
        <SectionReveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-5">The 90-day path</p>
              <h2 id="process-heading" className="max-w-3xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-5xl lg:text-[4rem]">
                Three phases. One outcome.
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9">
              The deliverable is working software in production and a number that moved — not a strategy document. The roadmap speaks the language of the P&amp;L, not model benchmarks.
            </p>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.05}>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4" aria-label="Ninety day milestone progression">
            {MILESTONES.map((milestone, index) => (
              <li key={milestone} className="relative flex items-center gap-4 bg-card px-6 py-7">
                <span className="font-mono text-[10px] tracking-[0.18em] signal-accent">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-2xl font-semibold uppercase tracking-[-0.02em] text-foreground sm:text-[1.6rem]">{milestone}</span>
                {index < MILESTONES.length - 1 && (
                  <ArrowRight className="signal-accent absolute right-4 h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
        </SectionReveal>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {PHASES.map((phase, index) => (
            <SectionReveal key={phase.label} delay={index * 0.06}>
              <article className="surface-card flex h-full flex-col rounded-xl p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] signal-accent">{phase.window}</span>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">{phase.number}</span>
                </div>
                <h3 className="mt-7 text-3xl font-semibold uppercase tracking-[-0.035em] text-foreground">{phase.label}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">{phase.copy}</p>
                <ul className="mt-6 space-y-2 border-t border-border pt-5">
                  {phase.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-foreground/80">
                      <span className="signal-accent-bg mt-2 h-1.5 w-1.5 shrink-0 rounded-full" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
