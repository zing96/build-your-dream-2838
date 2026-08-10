import { ArrowUpRight } from "lucide-react";
import { SectionReveal } from "./SectionReveal";

const FUTURE_DIRECTIONS = [
  "AI ROI Calculator",
  "Case Studies",
  "Executive Dashboard Demo",
  "AI Readiness Assessment Portal",
  "Client Portal",
  "Blog",
  "Speaking",
  "Podcast",
  "Newsletter",
] as const;

export function Future() {
  return (
    <section id="future" className="scroll-mt-24 border-b border-border py-16 sm:py-20" aria-labelledby="future-heading">
      <div className="section-max section-pad">
        <SectionReveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-4">Future directions</p>
              <h2 id="future-heading" className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">The practice will keep expanding from here.</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-right">A visual list of future work, shown for orientation only. These are not active features.</p>
          </div>
        </SectionReveal>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FUTURE_DIRECTIONS.map((item, index) => (
            <li key={item}>
              <SectionReveal delay={index * 0.03}>
                <div className="group flex min-h-16 items-center justify-between gap-4 rounded-md border border-border bg-card px-4 py-4 transition-colors hover:border-ring/60 hover:bg-secondary/40">
                  <span className="flex items-center gap-3 text-sm font-medium text-foreground">
                    <span className="font-mono text-[10px] tracking-[0.14em] signal-accent">{String(index + 1).padStart(2, "0")}</span>
                    {item}
                  </span>
                  <ArrowUpRight className="signal-accent h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </SectionReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
