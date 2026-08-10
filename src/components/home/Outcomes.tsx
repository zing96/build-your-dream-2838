import { SectionReveal } from "./SectionReveal";

const OUTCOMES = [
  {
    metric: "Fewer hours lost",
    detail:
      "Target manual work that steals leadership and team time every week, then redesign it with clear owners and simple automation.",
  },
  {
    metric: "Lower operating cost",
    detail:
      "Reduce rework, handoffs, and tool sprawl. Prioritize changes that improve margin without adding complexity your team cannot support.",
  },
  {
    metric: "Faster decisions",
    detail:
      "Bring scattered data into decision-ready views so executives act on a shared picture instead of competing spreadsheets.",
  },
  {
    metric: "Clearer AI roadmap",
    detail:
      "Replace vague interest with a sequenced plan: what to build now, what to defer, and what never deserves investment.",
  },
];

export function Outcomes() {
  return (
    <section
      id="outcomes"
      className="py-20 sm:py-28"
      aria-labelledby="outcomes-heading"
    >
      <div className="section-max section-pad">
        <SectionReveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow mb-4">Measurable outcomes</p>
            <h2
              id="outcomes-heading"
              className="font-display text-3xl leading-tight text-foreground sm:text-4xl md:text-[2.75rem]"
            >
              Progress measured in business language, not model names.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Every engagement starts with the outcomes that matter to owners and operators.
              Metrics are set with you, tracked against a baseline, and reported in plain terms.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {OUTCOMES.map((item, i) => (
            <SectionReveal key={item.metric} delay={i * 0.06}>
              <article className="surface-card flex h-full flex-col p-7 transition-shadow duration-300 hover:shadow-md sm:p-8">
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    Outcome {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px w-10 bg-border" />
                </div>
                <h3 className="font-display text-2xl text-foreground sm:text-[1.75rem]">
                  {item.metric}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                  {item.detail}
                </p>
              </article>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={0.15}>
          <div className="mt-10 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-3">
            {[
              { k: "Discovery", v: "Baseline current process cost and friction" },
              { k: "Pilot", v: "Ship a narrow use case with defined success criteria" },
              { k: "Scale", v: "Expand only what proves value in operations" },
            ].map((step) => (
              <div key={step.k} className="bg-card px-6 py-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {step.k}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-foreground">{step.v}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
