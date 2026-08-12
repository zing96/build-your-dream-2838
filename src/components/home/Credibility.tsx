import { SectionReveal } from "./SectionReveal";

const METRICS = [
  { value: "$100K+", label: "Annual operational savings through intelligent automation." },
  { value: "50%+", label: "Increase in gross operating profit through operational intelligence." },
  { value: "70%", label: "Reduction in infrastructure costs through cloud modernization." },
  { value: "500+", label: "Enterprise organizations supported." },
  { value: "Hundreds of Millions", label: "Daily API transactions supported." },
] as const;

export function Credibility() {
  return (
    <section id="impact" className="ink-surface ink-rule border-y py-20 sm:py-24" aria-labelledby="impact-heading">
      <div className="section-max section-pad">
        <SectionReveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] ink-subtle">Business impact</p>
              <h2 id="impact-heading" className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.04em]">
                Results measured in the P&amp;L, not model benchmarks.
              </h2>
            </div>
          </div>
        </SectionReveal>

        <dl className="mt-14 grid gap-0 ink-rule border-y sm:grid-cols-2 lg:grid-cols-5 lg:border-y-0">
          {METRICS.map((metric, index) => (
            <SectionReveal key={metric.value} delay={index * 0.05}>
              <div className="ink-rule border-b py-7 sm:px-6 sm:py-8 sm:first:pl-0 sm:last:pr-0 lg:border-b-0 lg:border-r lg:first:border-l lg:last:border-r-0">
                <dt className="max-w-[15rem] text-sm leading-relaxed ink-muted">{metric.label}</dt>
                <dd className="mt-5 break-words text-4xl font-semibold leading-none tracking-[-0.06em] signal-accent sm:text-[2.7rem]">{metric.value}</dd>
              </div>
            </SectionReveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
