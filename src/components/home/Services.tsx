import { Briefcase, Compass, ShieldCheck, Workflow } from "lucide-react";
import { SectionReveal } from "./SectionReveal";

const SERVICES = [
  {
    icon: Briefcase,
    name: "Fractional Chief AI Officer",
    copy:
      "Senior AI leadership without adding another permanent executive. I'm the person responsible for turning AI experimentation into operational execution — accountable for delivery, adoption, and the number it moves.",
    deliverables: ["Executive ownership", "Named initiative owners", "Production pilots", "Outcome scoreboard"],
  },
  {
    icon: Workflow,
    name: "Implementation & Automation",
    copy:
      "The work ships. Operations, finance, support, sales, and reporting workflows rebuilt with AI in the path, running in production with the team using them.",
    deliverables: undefined,
  },
  {
    icon: Compass,
    name: "Opportunity Sequencing",
    copy:
      "Ranked by business return, not novelty. The roadmap speaks the language of the P&L, not model benchmarks — no anonymous benchmark theatre, no maturity-curve slides.",
    deliverables: undefined,
  },
  {
    icon: ShieldCheck,
    name: "Independent Vendor Selection",
    copy:
      "$0 vendor incentive. No resale margin, no referral fees, no partner quotas shaping the advice. Vendor selection you can defend to the board, on your economics alone.",
    deliverables: undefined,
  },
] as const;

const INDUSTRIES = [
  { name: "Hospitality", note: "Deepest vertical experience" },
  { name: "Professional Services", note: undefined },
  { name: "Healthcare", note: undefined },
  { name: "Financial Services", note: undefined },
  { name: "Technology & SaaS", note: undefined },
  { name: "Logistics & Distribution", note: undefined },
  { name: "Multi-Site Retail", note: undefined },
  { name: "Private Equity Portfolios", note: undefined },
] as const;

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 border-b border-border py-20 sm:py-28 lg:py-32" aria-labelledby="services-heading">
      <div className="section-max section-pad">
        <SectionReveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-5">What I own</p>
              <h2 id="services-heading" className="max-w-3xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-5xl lg:text-[4rem]">
                Ownership of AI execution, end to end.
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9">
              Most organizations don&apos;t lack AI ideas or AI vendors. They lack a single accountable owner who takes experiments into production and reports the result in business terms.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <SectionReveal key={service.name} delay={index * 0.06}>
                <article className={`surface-card group h-full rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ring/60 hover:shadow-md sm:p-8 ${index === 0 ? "signal-accent-border" : ""}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-foreground transition-colors group-hover:bg-secondary/70">
                      <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] signal-accent">0{index + 1}</span>
                  </div>
                  <h3 className="mt-8 text-2xl font-semibold leading-tight tracking-[-0.035em] text-foreground">{service.name}</h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">{service.copy}</p>
                  {service.deliverables && (
                    <div className="mt-7 border-t border-border pt-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">What that looks like</p>
                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {service.deliverables.map((deliverable) => (
                          <li key={deliverable} className="flex items-center gap-2 text-sm text-foreground/80">
                            <span className="signal-accent-bg h-1.5 w-1.5 rounded-full" aria-hidden="true" />
                            {deliverable}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              </SectionReveal>
            );
          })}
        </div>

        <SectionReveal delay={0.12}>
          <div id="industries" className="scroll-mt-24 mt-24 border-t border-border pt-10 sm:mt-32 sm:pt-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <p className="eyebrow mb-4">Industries</p>
                <h3 className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">Operationally complex businesses, wherever they run.</h3>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-8">
                The operating questions change by industry. The discipline doesn&apos;t: understand the work, own the execution, and measure what improves. Hospitality is where the experience runs deepest.
              </p>
            </div>
            <ul className="mt-10 grid border-y border-border sm:grid-cols-2 lg:grid-cols-4">
              {INDUSTRIES.map((industry, index) => (
                <li
                  key={industry.name}
                  className={`flex min-h-20 flex-col justify-center gap-1 border-b border-border px-0 py-5 text-sm font-medium text-foreground sm:px-5 lg:px-6 ${index % 2 === 1 ? "sm:border-l" : ""} ${index % 4 !== 0 ? "lg:border-l" : ""} ${index === 0 ? "lg:pl-0" : ""}`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[10px] tracking-[0.14em] signal-accent">{String(index + 1).padStart(2, "0")}</span>
                    {industry.name}
                  </span>
                  {industry.note && (
                    <span className="pl-8 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{industry.note}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
