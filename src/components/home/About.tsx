import { Quote } from "lucide-react";
import { SectionReveal } from "./SectionReveal";
import portrait from "@/assets/gavin-portrait.png.asset.json";

const STORY = [
  "As a kid, I was always taking things apart.",
  "Not because I wanted to break them.",
  "Because I wanted to understand how they worked, why they worked that way, and whether there was a better solution.",
  "That instinct never left.",
  "Today, I approach organizations the same way.",
  "I look for friction. Repetitive work. Bottlenecks. Disconnected systems. Missed opportunities. The places where talented people spend too much time fighting processes instead of creating value.",
  "I’m driven by solving problems, but what motivates me even more is helping people.",
  "Throughout my career, I’ve found myself asking the same question:",
  "\"There has to be a better way.\"",
  "That mindset has led me to build enterprise software, launch SaaS platforms, modernize legacy systems, and help organizations transform the way they work through automation, analytics, and artificial intelligence.",
  "The technology itself isn’t what motivates me.",
  "The moment that motivates me is when someone says,",
  "\"This used to take me three hours. Now it takes five minutes.\"",
  "That’s why I build technology.",
  "Not to replace people.",
  "To remove friction, simplify complexity, and give people back their time so they can focus on the work only humans can do.",
] as const;

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-b border-border py-20 sm:py-28 lg:py-32" aria-labelledby="about-heading">
      <div className="section-max section-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionReveal className="lg:col-span-5">
            <p className="eyebrow mb-5">About Gavin</p>
            <h2 id="about-heading" className="max-w-xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-5xl lg:text-[4rem]">
              Technology Should Never Be the Hero. People Should.
            </h2>
            <figure className="mt-10 max-w-sm overflow-hidden rounded-xl border border-border shadow-xl">
              <img
                src={portrait.url}
                alt="Portrait of Gavin Zingsheim, AI strategy advisor"
                width={800}
                height={800}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </figure>
            <div className="ink-surface ink-rule mt-6 max-w-sm rounded-xl border p-6 shadow-xl sm:p-8">
              <Quote className="h-6 w-6 ink-muted" aria-hidden="true" />
              <p className="mt-7 text-xl font-medium leading-snug tracking-[-0.025em]">
                The best technology gives people back the time and attention to do their best work.
              </p>
              <div className="mt-8 flex items-center gap-3">
                <span className="signal-accent-bg h-1.5 w-1.5 rounded-full" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] ink-subtle">A human measure of progress</span>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal className="lg:col-span-6 lg:col-start-7" delay={0.08}>
            <div className="space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {STORY.map((paragraph, index) => (
                <p key={paragraph} className={index === 6 || index === 8 || index === 12 ? "text-foreground" : ""}>
                  {index === 8 || index === 12 ? <span className="font-medium">{paragraph}</span> : paragraph}
                </p>
              ))}
            </div>
            <div className="mt-10 border-t border-border pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">The standard</p>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-foreground/80">
                Fractional AI Implementation Executive. I come into organizations where AI is happening, but nobody owns making it work.
              </p>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
