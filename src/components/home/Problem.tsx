import { Search, TimerReset, Workflow } from "lucide-react";
import { SectionReveal } from "./SectionReveal";

const FRICTION_POINTS = [
  { icon: Search, label: "Searching for answers", detail: "People hunt across folders, inboxes, and tools before they can act." },
  { icon: TimerReset, label: "Repeating work", detail: "Teams rebuild reports, updates, and research that already exists." },
  { icon: Workflow, label: "Chasing handoffs", detail: "Important next steps depend on memory, reminders, and manual follow-up." },
] as const;

const COSTS = [
  {
    label: "Money",
    copy: "Payroll funds repetitive motion instead of the decisions and relationships that move the business forward.",
  },
  {
    label: "Lost opportunities",
    copy: "Good ideas arrive late, customer needs go unanswered, and the team cannot move at the speed the market demands.",
  },
  {
    label: "Slow decisions",
    copy: "Leaders wait for context to be assembled, so small delays become a slower operating rhythm.",
  },
] as const;

export function Problem() {
  return (
    <>
      <section
        id="problem"
        className="scroll-mt-24 border-t border-border bg-background py-20 sm:py-28 lg:py-32"
        aria-labelledby="problem-heading"
      >
        <div className="section-max section-pad">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <SectionReveal className="lg:col-span-7">
              <p className="eyebrow mb-5">The problem</p>
              <h2
                id="problem-heading"
                className="max-w-3xl font-display text-4xl leading-[1.04] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[4rem]"
              >
                Employees waste hundreds of hours every month on repetitive work.
              </h2>
              <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Research, reporting, follow-up, and information handoffs drain attention from the
                decisions only your team can make. The drag is distributed across the company, so
                it becomes part of the way work gets done before anyone names the cost.
              </p>
            </SectionReveal>

            <SectionReveal className="lg:col-span-4 lg:col-start-9" delay={0.08}>
              <div className="border border-border bg-card p-6 sm:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Capacity at risk
                </p>
                <p className="mt-5 font-display text-6xl leading-none text-foreground sm:text-7xl">
                  Hundreds
                </p>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  of employee hours can be pulled into work that does not move the business forward.
                </p>
                <div className="mt-8 h-px w-16 bg-foreground/50" aria-hidden="true" />
                <p className="mt-5 text-sm leading-relaxed text-foreground/80">
                  The first step is seeing where that time goes.
                </p>
              </div>
            </SectionReveal>
          </div>

          <div className="mt-16 grid border-y border-border sm:grid-cols-3">
            {FRICTION_POINTS.map((point, index) => {
              const Icon = point.icon;
              return (
                <SectionReveal key={point.label} delay={0.06 * index}>
                  <div
                    className={`border-b border-border px-0 py-6 sm:border-b-0 sm:px-6 sm:py-8 sm:first:pl-0 sm:last:pr-0 ${
                      index < FRICTION_POINTS.length - 1 ? "sm:border-r" : ""
                    }`}
                  >
                    <Icon className="h-5 w-5 text-foreground" strokeWidth={1.6} aria-hidden="true" />
                    <h3 className="mt-5 text-sm font-medium text-foreground">{point.label}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.detail}</p>
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="cost"
        className="scroll-mt-24 bg-foreground py-20 text-background sm:py-28 lg:py-32"
        aria-labelledby="cost-heading"
      >
        <div className="section-max section-pad">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <SectionReveal className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-background/60">
                The cost of inaction
              </p>
              <h2
                id="cost-heading"
                className="mt-5 max-w-2xl font-display text-4xl leading-[1.04] tracking-[-0.03em] text-background sm:text-5xl lg:text-[4rem]"
              >
                Inaction gets expensive before it feels urgent.
              </h2>
            </SectionReveal>
            <SectionReveal className="lg:col-span-4 lg:col-start-9" delay={0.08}>
              <p className="text-base leading-relaxed text-background/70 sm:text-lg">
                The same friction compounds each month while opportunities close faster than the
                team can respond. The cost shows up long before a spreadsheet makes it visible.
              </p>
            </SectionReveal>
          </div>

          <div className="mt-16 grid border-y border-background/20 sm:grid-cols-3">
            {COSTS.map((cost, index) => (
              <SectionReveal key={cost.label} delay={0.06 * index}>
                <div
                  className={`border-b border-background/20 px-0 py-7 sm:border-b-0 sm:px-6 sm:py-9 sm:first:pl-0 sm:last:pr-0 ${
                    index < COSTS.length - 1 ? "sm:border-r" : ""
                  }`}
                >
                  <p className="font-display text-3xl text-background sm:text-4xl">{cost.label}</p>
                  <p className="mt-4 text-sm leading-relaxed text-background/[0.65]">{cost.copy}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
