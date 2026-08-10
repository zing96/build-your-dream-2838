import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SectionReveal } from "./SectionReveal";

const SAVINGS_FORMATTER = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

type SliderFieldProps = {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  displayValue: string;
  onChange: (value: number) => void;
};

function SliderField({
  id,
  label,
  value,
  min,
  max,
  step,
  displayValue,
  onChange,
}: SliderFieldProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-medium text-background/[0.85]">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-sm text-background">
          {displayValue}
        </output>
      </div>
      <input
        id={id}
        name={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-valuetext={displayValue}
        className="focus-ring mt-4 h-2 w-full cursor-pointer accent-background"
        style={{ accentColor: "hsl(var(--background))" }}
      />
      <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-background/[0.45]">
        <span>{id === "employees" ? "1" : id === "hourly-wage" ? "$15" : "1 hr"}</span>
        <span>{id === "employees" ? "500" : id === "hourly-wage" ? "$250" : "40 hrs"}</span>
      </div>
    </div>
  );
}

export function Results() {
  const [employees, setEmployees] = useState(25);
  const [hourlyWage, setHourlyWage] = useState(42);
  const [hoursSaved, setHoursSaved] = useState(8);
  const annualSavings = employees * hourlyWage * hoursSaved * 52;

  return (
    <section
      id="results"
      className="scroll-mt-24 border-t border-border bg-foreground py-20 text-background sm:py-28 lg:py-32"
      aria-labelledby="results-heading"
    >
      <div className="section-max section-pad">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">
          <SectionReveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-background/60">
              Outcome anchors
            </p>
            <h2
              id="results-heading"
              className="mt-5 max-w-xl font-display text-4xl leading-[1.04] tracking-[-0.03em] text-background sm:text-5xl lg:text-[3.8rem]"
            >
              Make the upside concrete.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-background/70">
              Use these illustrative targets to picture what recovered capacity could mean for your
              company. The right opportunity starts with your work, your people, and your numbers.
            </p>
          </SectionReveal>

          <div className="grid gap-10 border-y border-background/20 py-8 sm:grid-cols-2 sm:gap-8 lg:border-y-0 lg:border-l lg:py-2 lg:pl-14">
            <SectionReveal delay={0.08}>
              <div>
                <p className="font-display text-7xl leading-none text-background sm:text-8xl">20+</p>
                <p className="mt-4 max-w-[12rem] text-sm leading-relaxed text-background/[0.65]">
                  target hours reclaimed per employee each month
                </p>
              </div>
            </SectionReveal>
            <SectionReveal delay={0.14}>
              <div>
                <p className="font-display text-7xl leading-none text-background sm:text-8xl">60%</p>
                <p className="mt-4 max-w-[12rem] text-sm leading-relaxed text-background/[0.65]">
                  target reduction in repetitive work
                </p>
              </div>
            </SectionReveal>
          </div>
        </div>

        <SectionReveal delay={0.1}>
          <div className="mt-20 border border-background/20 bg-background/[0.05] p-6 sm:mt-24 sm:p-8 lg:p-10">
            <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-background/60">
                  Estimate your upside
                </p>
                <h3 className="mt-4 max-w-lg font-display text-3xl leading-tight text-background sm:text-4xl">
                  Move three numbers. See what recovered time could be worth.
                </h3>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-background/[0.65]">
                  Start with a simple estimate of the annual labor value represented by hours your
                  team could redirect to higher-value work.
                </p>

                <div className="mt-10 space-y-8">
                  <SliderField
                    id="employees"
                    label="Employees"
                    value={employees}
                    min={1}
                    max={500}
                    step={1}
                    displayValue={employees.toLocaleString("en-US")}
                    onChange={setEmployees}
                  />
                  <SliderField
                    id="hourly-wage"
                    label="Average hourly wage"
                    value={hourlyWage}
                    min={15}
                    max={250}
                    step={1}
                    displayValue={`$${hourlyWage}`}
                    onChange={setHourlyWage}
                  />
                  <SliderField
                    id="hours-saved"
                    label="Hours saved per week"
                    value={hoursSaved}
                    min={1}
                    max={40}
                    step={1}
                    displayValue={`${hoursSaved}/week`}
                    onChange={setHoursSaved}
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between border-t border-background/20 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-background/60">
                    Annual savings
                  </p>
                  <p
                    className="mt-5 break-words font-display text-[3.5rem] leading-none tracking-[-0.04em] text-background sm:text-6xl"
                    aria-live="polite"
                  >
                    {SAVINGS_FORMATTER.format(annualSavings)}
                  </p>
                  <p className="mt-5 max-w-xs text-sm leading-relaxed text-background/60">
                    Employees × hourly wage × hours saved per week × 52 weeks
                  </p>
                </div>
                <div className="mt-10">
                  <a
                    href="#contact"
                    className="focus-ring group inline-flex items-center gap-2 rounded-sm border border-background/40 px-5 py-3 text-sm font-medium text-background transition-colors hover:bg-background hover:text-foreground"
                  >
                    Book a strategy session
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <p className="mt-4 text-xs leading-relaxed text-background/[0.45]">
                    Illustrative estimate only. Your opportunity depends on the work, team, and
                    operating model behind the inputs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
