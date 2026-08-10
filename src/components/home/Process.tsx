import { ArrowRight } from "lucide-react";
import { SectionReveal } from "./SectionReveal";

const STEPS = [
  { number: "01", label: "Discover", copy: "Understand the business." },
  { number: "02", label: "Assess", copy: "Identify opportunities." },
  { number: "03", label: "Prioritize", copy: "Rank initiatives by ROI." },
  { number: "04", label: "Implement", copy: "Deploy practical AI solutions." },
  { number: "05", label: "Measure", copy: "Track business outcomes." },
  { number: "06", label: "Scale", copy: "Expand successful initiatives." },
] as const;

export function Process() {
  return (
    <section id="approach" className="scroll-mt-24 border-b border-border bg-secondary/35 py-20 sm:py-28 lg:py-32" aria-labelledby="process-heading">
      <div className="section-max section-pad">
        <SectionReveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-5">My Process</p>
              <h2 id="process-heading" className="max-w-3xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-5xl lg:text-[4rem]">
                A clear path from question to measurable outcome.
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9">
              The sequence keeps strategy close to execution. Each step creates the context for the next, so the work stays practical and accountable.
            </p>
          </div>
        </SectionReveal>

        <div className="relative mt-16">
          <div className="pointer-events-none absolute left-[8%] right-[8%] top-6 hidden h-px bg-border lg:block" aria-hidden="true" />
          <ol className="grid gap-7 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4" aria-label="AI advisory process">
            {STEPS.map((step, index) => (
              <li key={step.label}>
                <SectionReveal delay={index * 0.05}>
                  <div className="relative flex gap-4 lg:block">
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ring/60 bg-card font-mono text-[10px] tracking-[0.14em] signal-accent">
                      {step.number}
                    </div>
                    <div className="pt-1 lg:pt-7">
                      <h3 className="text-2xl font-semibold tracking-[-0.035em] text-foreground">{step.label}</h3>
                      <p className="mt-2 max-w-[13rem] text-sm leading-relaxed text-muted-foreground">{step.copy}</p>
                    </div>
                    {index < STEPS.length - 1 && (
                      <ArrowRight className="signal-accent absolute right-0 top-4 hidden h-4 w-4 lg:block" strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </div>
                </SectionReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
