import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

import { useHydrated } from "@/hooks/use-hydrated";

const MILESTONES = [
  { value: "Align", label: "One executive team behind one roadmap" },
  { value: "Surface", label: "The work AI should actually own" },
  { value: "Ship", label: "First pilot in production by Day 45" },
  { value: "Scale", label: "Measurable operating results by Day 90" },
] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();
  const hydrated = useHydrated();
  const fade = (delay = 0) =>
    reduceMotion || !hydrated
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1], delay },
        };


  return (
    <section id="top" className="relative scroll-mt-24 overflow-hidden pt-32 sm:pt-40" aria-labelledby="hero-heading">
      <div className="pointer-events-none absolute inset-0 hero-grid" aria-hidden="true" />
      <div className="section-max section-pad relative pb-16 sm:pb-20 lg:pb-24">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <motion.p className="eyebrow mb-6 flex items-center gap-3" {...fade(0)}>
              <span className="signal-accent-bg h-1.5 w-1.5 rounded-full" aria-hidden="true" />
              Fractional AI Implementation Executive
            </motion.p>
            <motion.h1
              id="hero-heading"
              className="max-w-4xl text-balance text-[2.7rem] font-semibold leading-[1.02] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-[4.65rem]"
              {...fade(0.06)}
            >
              AI Doesn’t Need Another Strategy.
              <span className="mt-2 block text-muted-foreground">It Needs an Owner.</span>
            </motion.h1>
            <motion.div className="mt-7 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg" {...fade(0.14)}>
              <p>
                We help companies turn AI from experimentation into measurable operating results. Not another assessment, not another strategy deck — working pilots in production, owned end to end.
              </p>
              <p>
                I come into organizations where AI is already happening, but nobody owns making it work. I take accountability for the sequence, the delivery, and the number on the scoreboard.
              </p>
            </motion.div>
            <motion.div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center" {...fade(0.22)}>
              <a
                href="#contact"
                className="focus-ring group inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md"
              >
                Start the 90-Day Path
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <a
                href="#approach"
                className="focus-ring inline-flex min-h-12 items-center justify-center rounded-md border border-border bg-card px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-ring/60 hover:bg-secondary"
              >
                See How the 90 Days Work
              </a>
            </motion.div>
          </div>

          <motion.div className="lg:col-span-5" {...fade(0.18)}>
            <div className="surface-card relative mx-auto max-w-md overflow-hidden rounded-xl border-l-2 border-l-ring p-6 shadow-lg sm:p-8 lg:ml-auto">
              <div className="flex items-center justify-between border-b border-border pb-5">
                <span className="eyebrow">The 90-day path</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] signal-accent">Lumena</span>
              </div>
              <div className="relative mt-8 space-y-6">
                <div className="absolute bottom-4 left-[0.7rem] top-4 w-px bg-border" aria-hidden="true" />
                {MILESTONES.map((item, index) => (
                  <div key={item.value} className="relative flex items-start gap-4">
                    <span className="relative z-10 mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border bg-card">
                      <span className={`h-2 w-2 rounded-full ${index === MILESTONES.length - 1 ? "signal-accent-bg" : "bg-foreground/30"}`} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{item.value}</p>
                      <p className="mt-1 text-base font-medium text-foreground">{item.label}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="signal-accent-soft mt-9 flex items-start gap-3 rounded-md p-4">
                <Check className="mt-0.5 h-4 w-4 shrink-0 signal-accent" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-foreground/80">$0 vendor incentive. No resale, no referral fees, no partner quotas.</p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
