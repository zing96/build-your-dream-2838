import { Check, X } from "lucide-react";
import { SectionReveal } from "./SectionReveal";

const GOOD_FIT = [
  "Mid-market organizations with real operational complexity",
  "AI is already being experimented with, in pockets, without an owner",
  "Budget allocated and ready to act inside 90 days",
  "An executive sponsor who will hold the scoreboard",
] as const;

const POOR_FIT = [
  "Looking for a strategy deck to circulate internally",
  "Wanting a tool or vendor recommendation and nothing more",
  "Comfortable running AI experiments with no accountable owner",
  "Expecting benchmark theatre instead of a number that moves",
] as const;

export function Fit() {
  return (
    <section id="fit" className="scroll-mt-24 border-b border-border py-20 sm:py-28 lg:py-32" aria-labelledby="fit-heading">
      <div className="section-max section-pad">
        <SectionReveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-5">Fit</p>
              <h2 id="fit-heading" className="max-w-3xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-5xl lg:text-[4rem]">
                This works when someone is ready to own it.
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9">
              The engagement is built for organizations that want operating results, not artifacts. Being clear about the wrong fit saves everyone a quarter.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <SectionReveal>
            <article className="surface-card signal-accent-border h-full rounded-xl p-7 sm:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] signal-accent">Strong fit</p>
              <ul className="mt-7 space-y-4">
                {GOOD_FIT.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-foreground sm:text-base">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 signal-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </SectionReveal>

          <SectionReveal delay={0.06}>
            <article className="surface-card h-full rounded-xl p-7 sm:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Not a fit</p>
              <ul className="mt-7 space-y-4">
                {POOR_FIT.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </SectionReveal>
        </div>

        <SectionReveal delay={0.12}>
          <div className="mt-10 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-3">
            {[
              { k: "Independence", v: "$0 vendor incentive. No resale, referral fees, or partner quotas." },
              { k: "Alignment", v: "One executive team aligned behind one roadmap." },
              { k: "Accountability", v: "Scoreboard set at kickoff, revisited at Day 90." },
            ].map((item) => (
              <div key={item.k} className="bg-card px-6 py-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{item.k}</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground">{item.v}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
