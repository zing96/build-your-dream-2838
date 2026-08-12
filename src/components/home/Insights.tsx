import { ArrowUpRight } from "lucide-react";
import { SectionReveal } from "./SectionReveal";

export function Insights() {
  return (
    <section id="insights" className="scroll-mt-24 border-b border-border bg-secondary/30 py-20 sm:py-28 lg:py-32" aria-labelledby="insights-heading">
      <div className="section-max section-pad">
        <SectionReveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow mb-5">Featured insight</p>
              <h2 id="insights-heading" className="text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-5xl">
                Notes from inside AI implementations.
              </h2>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Preview only</span>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.08}>
          <article className="surface-card group mt-12 grid overflow-hidden rounded-xl shadow-sm transition-shadow duration-300 hover:shadow-md lg:grid-cols-[0.9fr_1.1fr]">
            <div className="ink-surface ink-rule flex min-h-64 flex-col justify-between border-b p-7 sm:p-10 lg:border-b-0 lg:border-r">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] ink-subtle">01 / Insight</span>
                <span className="signal-accent-bg h-2 w-2 rounded-full" aria-hidden="true" />
              </div>
              <p className="mt-14 max-w-sm text-2xl font-semibold leading-tight tracking-[-0.04em] sm:text-3xl">Who Owns AI in Your Company?</p>
            </div>
            <div className="flex flex-col justify-between p-7 sm:p-10">
              <div>
                <p className="max-w-xl text-lg leading-relaxed text-foreground/80 sm:text-xl">
                  Why AI pilots stall without an accountable owner — and what changes when one person is responsible for production, adoption, and the result.
                </p>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
                  The full article is being prepared. This preview will become the starting point for a clear conversation about priorities, ownership, and return.
                </p>
              </div>
              <button
                type="button"
                disabled
                className="mt-10 inline-flex w-fit cursor-not-allowed items-center gap-2 rounded-md border border-border px-4 py-3 text-sm font-medium text-muted-foreground"
                aria-label="Read more, article coming soon"
              >
                Read More
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.15em]">Coming soon</span>
              </button>
            </div>
          </article>
        </SectionReveal>
      </div>
    </section>
  );
}
