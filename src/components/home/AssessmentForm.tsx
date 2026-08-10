import { ChangeEvent, FormEvent, useState } from "react";
import { CheckCircle2, Download, Loader2 } from "lucide-react";
import { contacts, events } from "@/integrations/core";
import { SectionReveal } from "./SectionReveal";

const PDF_URL = "https://ellprnxjjzatijdxcogk.supabase.co/storage/v1/object/public/superdev-project-images/2ab699d8-2111-4621-838c-a4aec65f3099/mgdmba8sjm0frtnuoiig/1786038682741-AI-Readiness-Assessment-v1.pdf";

type Fields = { name: string; email: string; company: string };
type Errors = Partial<Record<keyof Fields, string>>;
type FieldName = keyof Fields;
type FieldChange = (value: string) => void;

const INITIAL_FIELDS: Fields = { name: "", email: "", company: "" };

function validate(fields: Fields): Errors {
  const next: Errors = {};
  if (!fields.name.trim()) next.name = "Enter your name.";
  if (!fields.email.trim()) next.email = "Enter your work email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) next.email = "Enter a valid email address.";
  if (!fields.company.trim()) next.company = "Enter your company name.";
  return next;
}

function AssessmentField({
  id,
  label,
  autoComplete,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  disabled,
}: {
  id: string;
  label: string;
  autoComplete: string;
  type?: "text" | "email";
  value: string;
  onChange: FieldChange;
  onBlur: () => void;
  error?: string | undefined;
  disabled: boolean;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="label-field">{label} <span aria-hidden="true">*</span></label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        required
        value={value}
        onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`input-field ${error ? "border-destructive focus-visible:border-destructive" : ""}`}
        disabled={disabled}
      />
      {error && <p id={errorId} className="mt-1.5 text-xs text-destructive" role="alert">{error}</p>}
    </div>
  );
}

export function AssessmentForm() {
  const [fields, setFields] = useState<Fields>(INITIAL_FIELDS);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const update = (key: FieldName): FieldChange => (value) => {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    if (status === "error") setStatus("idle");
  };

  const validateOne = (key: FieldName) => {
    const next = validate(fields);
    setErrors((current) => ({ ...current, [key]: next[key] }));
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading" || status === "success") return;

    const nextErrors = validate(fields);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      setMessage("Check the highlighted fields before continuing.");
      return;
    }

    const email = fields.email.trim().toLowerCase();
    const nameParts = fields.name.trim().split(/\s+/);
    const firstName = nameParts.shift() || fields.name.trim();
    const lastName = nameParts.join(" ") || undefined;
    setStatus("loading");
    setMessage("");

    try {
      await contacts({
        email,
        first_name: firstName,
        last_name: lastName,
        company: fields.company.trim(),
        tags: ["ai-readiness-assessment"],
        contact_stage: "lead",
        source: "homepage_ai_readiness_assessment",
        append_notes: `Company: ${fields.company.trim()} | Requested the AI Readiness Assessment download.`,
      });

      try {
        await events({
          event_name: "ai_readiness_assessment_download",
          contact_email: email,
          properties: { company: fields.company.trim(), asset: "AI Readiness Assessment" },
          source: "homepage_assessment_form",
          source_event_id: `ai-readiness-assessment:${email}`,
        });
      } catch (eventError) {
        console.error("Assessment download event could not be logged:", eventError);
      }

      setFields(INITIAL_FIELDS);
      setErrors({});
      setStatus("success");
    } catch (error) {
      console.error("Assessment download request failed:", error);
      setStatus("error");
      setMessage("We could not save your details. Please try again in a moment.");
    }
  }

  const reset = () => {
    setStatus("idle");
    setMessage("");
    setErrors({});
  };

  return (
    <section id="assessment" className="scroll-mt-24 border-b border-border py-20 sm:py-28 lg:py-32" aria-labelledby="assessment-heading">
      <div className="section-max section-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionReveal className="lg:col-span-5">
            <p className="eyebrow mb-5">AI readiness assessment</p>
            <h2 id="assessment-heading" className="max-w-xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-5xl">
              Find the opportunities worth acting on first.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              Download a practical starting point for understanding AI maturity, finding quick wins, estimating ROI, and shaping a 90-day roadmap.
            </p>
            <ul className="mt-9 space-y-4 border-t border-border pt-6 text-sm leading-relaxed text-foreground/80">
              {["AI maturity levels", "Readiness scorecard", "Quick-win prompts", "ROI worksheet and 90-day roadmap"].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="signal-accent-bg h-1.5 w-1.5 rounded-full" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </SectionReveal>

          <SectionReveal className="lg:col-span-6 lg:col-start-7" delay={0.08}>
            <div className="surface-card rounded-xl border-t-2 border-t-ring p-6 shadow-lg sm:p-8">
              {status === "success" ? (
                <div className="flex min-h-[19rem] flex-col items-start justify-center" role="status" aria-live="polite">
                  <CheckCircle2 className="h-8 w-8 signal-accent" aria-hidden="true" />
                  <h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em]">Your assessment is ready.</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">Use the scorecard to create a shared view of where AI can support the business, then bring the questions it raises to a strategy session.</p>
                  <a href={PDF_URL} target="_blank" rel="noreferrer" download className="focus-ring mt-7 inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md">
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download the AI Readiness Assessment
                  </a>
                  <button type="button" onClick={reset} className="focus-ring mt-5 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">Share another copy</button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Get the PDF</p>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/75">Share who should receive access to the assessment. Your details stay with Lumena.</p>
                  </div>
                  <AssessmentField id="assessment-name" label="Name" autoComplete="name" value={fields.name} onChange={update("name")} onBlur={() => validateOne("name")} error={errors.name} disabled={status === "loading"} />
                  <AssessmentField id="assessment-email" label="Email" type="email" autoComplete="email" value={fields.email} onChange={update("email")} onBlur={() => validateOne("email")} error={errors.email} disabled={status === "loading"} />
                  <AssessmentField id="assessment-company" label="Company" autoComplete="organization" value={fields.company} onChange={update("company")} onBlur={() => validateOne("company")} error={errors.company} disabled={status === "loading"} />
                  {status === "error" && <p className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-destructive" role="alert">{message}</p>}
                  <button type="submit" disabled={status === "loading"} className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70">
                    {status === "loading" ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Preparing your download</> : "Download PDF"}
                  </button>
                  <p className="text-xs leading-relaxed text-muted-foreground">By submitting, you agree to receive follow-up about the assessment and practical AI strategy. No email is sent automatically.</p>
                </form>
              )}
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
