import { ChangeEvent, FormEvent, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { contacts, events } from "@/integrations/core";

const COMPANY_SIZES = ["1–10 employees", "11–50 employees", "51–200 employees", "201–500 employees", "500+ employees"];
const ROLES = ["Founder / Owner", "CEO", "COO / Operations", "CFO / Finance", "CTO / Technology", "Other executive"];

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  role: string;
  companySize: string;
  challenge: string;
  phone: string;
};
type FieldEvent = ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>;
type FieldProps = { id: string; label: string; value: string; onChange: (event: FieldEvent) => void; disabled: boolean; type?: string; autoComplete?: string; required?: boolean };

const INITIAL_FORM: FormState = { firstName: "", lastName: "", email: "", company: "", role: "", companySize: "", challenge: "", phone: "" };

function TextField({ id, label, value, onChange, disabled, type = "text", autoComplete, required = false }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="label-field">{label} {required && <span aria-hidden="true">*</span>}</label>
      <input id={id} name={id} type={type} autoComplete={autoComplete} required={required} value={value} onChange={onChange} className="input-field" disabled={disabled} />
    </div>
  );
}

function SelectField({ id, label, value, onChange, options, disabled }: FieldProps & { options: string[] }) {
  return (
    <div>
      <label htmlFor={id} className="label-field">{label}</label>
      <select id={id} name={id} value={value} onChange={onChange} className="input-field" disabled={disabled}>
        <option value="">Select {label.toLowerCase()}</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </div>
  );
}

export function ConsultationForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const disabled = status === "loading";
  const set = (key: keyof FormState) => (event: FieldEvent) => setForm((current) => ({ ...current, [key]: event.target.value }));

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (disabled || status === "success") return;
    const email = form.email.trim();
    if (!form.firstName.trim() || !email || !form.company.trim() || !form.challenge.trim()) {
      setStatus("error");
      setErrorMsg("Please complete the required fields before submitting.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setErrorMsg("Enter a valid work email address.");
      return;
    }

    setStatus("loading");
    setErrorMsg("");
    try {
      await contacts({
        email,
        first_name: form.firstName.trim(),
        last_name: form.lastName.trim() || undefined,
        phone: form.phone.trim() || undefined,
        company: form.company.trim(),
        role: form.role || undefined,
        company_size: form.companySize || undefined,
        tags: ["consultation", "ai-advisory"],
        contact_stage: "lead",
        source: "homepage_consultation_form",
        append_notes: [`Company: ${form.company.trim()}`, form.role ? `Role: ${form.role}` : null, form.companySize ? `Company size: ${form.companySize}` : null, `Primary challenge: ${form.challenge.trim()}`].filter(Boolean).join(" | "),
      });
      await events({
        event_name: "consultation_requested",
        contact_email: email,
        properties: { company: form.company.trim(), role: form.role || null, company_size: form.companySize || null, has_phone: Boolean(form.phone.trim()), source: "homepage" },
        source: "homepage_consultation_form",
      });
      setStatus("success");
      setForm(INITIAL_FORM);
    } catch (error) {
      console.error("Consultation request failed:", error);
      setStatus("error");
      setErrorMsg("Something went wrong sending your request. Please try again in a moment.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[26rem] flex-col items-start justify-center" role="status" aria-live="polite">
        <CheckCircle2 className="h-8 w-8 signal-accent" aria-hidden="true" />
        <h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em]">Request received.</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">Thank you. I&apos;ll review the context you shared and follow up shortly with a focused next step.</p>
        <button type="button" onClick={() => setStatus("idle")} className="focus-ring mt-8 text-sm font-medium text-foreground underline-offset-4 hover:text-accent hover:underline">Submit another request</button>
      </div>
    );
  }

  return (
    <form id="strategy-session-form" onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="mb-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Book a strategy session</p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-foreground/75">Share enough context to make the first conversation useful.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField id="firstName" label="First name" autoComplete="given-name" value={form.firstName} onChange={set("firstName")} disabled={disabled} required />
        <TextField id="lastName" label="Last name" autoComplete="family-name" value={form.lastName} onChange={set("lastName")} disabled={disabled} />
      </div>
      <TextField id="email" label="Work email" type="email" autoComplete="email" value={form.email} onChange={set("email")} disabled={disabled} required />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField id="company" label="Company" autoComplete="organization" value={form.company} onChange={set("company")} disabled={disabled} required />
        <TextField id="phone" label="Phone (optional)" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} disabled={disabled} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField id="role" label="Role" value={form.role} onChange={set("role")} options={ROLES} disabled={disabled} />
        <SelectField id="companySize" label="Company size" value={form.companySize} onChange={set("companySize")} options={COMPANY_SIZES} disabled={disabled} />
      </div>
      <div>
        <label htmlFor="challenge" className="label-field">Primary challenge <span aria-hidden="true">*</span></label>
        <textarea id="challenge" name="challenge" required rows={4} value={form.challenge} onChange={set("challenge")} placeholder="Where do you want AI to create leverage first?" className="input-field min-h-[7rem] resize-y" disabled={disabled} />
      </div>
      {status === "error" && <p className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-destructive" role="alert">{errorMsg}</p>}
      <button type="submit" disabled={disabled} className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:min-w-[14rem]">
        {disabled ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending request</> : "Schedule Strategy Session"}
      </button>
      <p className="text-xs leading-relaxed text-muted-foreground">By submitting, you agree to be contacted about your strategy session request. Your information stays with Lumena.</p>
    </form>
  );
}
