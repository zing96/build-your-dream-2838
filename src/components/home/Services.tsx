import { Briefcase, Compass, Search, Workflow } from "lucide-react";
import { SectionReveal } from "./SectionReveal";

const SERVICES = [
  {
    icon: Search,
    name: "AI Readiness Assessment",
    copy: "Identify where AI will create the fastest return on investment, with a grounded view of maturity, risk, and next steps.",
    deliverables: ["Opportunity Assessment", "ROI Analysis", "Risk Assessment", "90-Day Roadmap"],
  },
  {
    icon: Compass,
    name: "AI Strategy",
    copy: "Executive advisory for practical implementation, organizational alignment, ownership, and investment decisions.",
    deliverables: undefined,
  },
  {
    icon: Workflow,
    name: "Workflow Automation",
    copy: "Automate repetitive work across operations, finance, customer support, sales, HR, and reporting.",
    deliverables: undefined,
  },
  {
    icon: Briefcase,
    name: "Fractional Chief AI Officer",
    copy: "Add executive AI leadership without hiring a full-time executive, from the first priority through adoption.",
    deliverables: undefined,
  },
] as const;

const INDUSTRIES = [
  "Hospitality",
  "Professional Services",
  "Manufacturing",
  "Technology",
  "Healthcare",
  "Financial Services",
  "Construction",
  "Private Equity Portfolio Companies",
] as const;

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 border-b border-border py-20 sm:py-28 lg:py-32" aria-labelledby="services-heading">
      <div className="section-max section-pad">
        <SectionReveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-5">Services</p>
              <h2 id="services-heading" className="max-w-3xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-5xl lg:text-[4rem]">
                Practical AI leadership for decisions that matter.
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9">
              The work begins with the business, not the tool. Each engagement connects an opportunity to the people, process, and measurement required to make it useful.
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
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Deliverables</p>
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
                <h3 className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">Experience travels across complex businesses.</h3>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-8">
                The operating questions change by industry. The discipline stays the same: understand the work, find the leverage, and measure what improves.
              </p>
            </div>
            <ul className="mt-10 grid border-y border-border sm:grid-cols-2 lg:grid-cols-4">
              {INDUSTRIES.map((industry, index) => (
                <li
                  key={industry}
                  className={`flex min-h-20 items-center gap-3 border-b border-border px-0 py-5 text-sm font-medium text-foreground last:border-b-0 sm:border-b-0 sm:px-5 lg:px-6 ${index % 2 === 1 ? "sm:border-l" : ""} ${index > 0 ? "lg:border-l" : ""} ${index === 0 ? "lg:pl-0" : ""}`}
                >
                  <span className="font-mono text-[10px] tracking-[0.14em] signal-accent">{String(index + 1).padStart(2, "0")}</span>
                  {industry}
                </li>
              ))}
            </ul>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
