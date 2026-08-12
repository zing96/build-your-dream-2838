import { ArrowRight } from "lucide-react";
import { SectionReveal } from "./SectionReveal";
import { ConsultationForm } from "./ConsultationForm";

export function Consultation() {
  return (
    <section id="contact" className="ink-surface ink-rule scroll-mt-24 border-y py-20 sm:py-28 lg:py-32" aria-labelledby="contact-heading">
      <div className="section-max section-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionReveal className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] ink-subtle">Final invitation</p>
            <h2 id="contact-heading" className="mt-5 max-w-xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-5xl lg:text-[4rem]">
              Give AI an Owner.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed ink-muted sm:text-lg">
              If AI is already happening in your organization but nobody owns making it work, that&apos;s the conversation. Bring the operation, not the tooling questions.
            </p>
            <a href="#contact-form" className="focus-ring group mt-8 inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md">
              Start the Conversation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <div className="ink-rule mt-12 border-t pt-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] ink-subtle">A focused first conversation</p>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed ink-muted">
                <li>Bring the operational work that costs the most today.</li>
                <li>Share where AI experimentation has stalled.</li>
                <li>Leave with a view of what could be in production by Day 45.</li>
              </ul>
            </div>
          </SectionReveal>

          <SectionReveal className="lg:col-span-7" delay={0.08}>
            <div id="contact-form" className="surface-card rounded-xl border-t-2 border-t-ring p-6 text-foreground shadow-xl sm:p-8 lg:p-10">
              <ConsultationForm />
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
