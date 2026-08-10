import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export type LeadInput = {
  email: string;
  first_name?: string | undefined;
  last_name?: string | undefined;
  phone?: string | undefined;
  company?: string | undefined;
  role?: string | undefined;
  company_size?: string | undefined;
  notes?: string | undefined;
  tags?: string[] | undefined;
  source?: string | undefined;
};

export type LeadEventInput = {
  event_name: string;
  contact_email?: string | undefined;
  source?: string | undefined;
  properties?: Record<string, unknown> | undefined;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, max) : null;
}

function serverClient() {
  return createClient<Database>(
    process.env["SUPABASE_URL"]!,
    process.env["SUPABASE_PUBLISHABLE_KEY"]!,
    { auth: { storage: undefined, persistSession: false, autoRefreshToken: false } },
  );
}

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((input: LeadInput) => {
    const email = str(input?.email, 320)?.toLowerCase();
    if (!email || !EMAIL_RE.test(email)) throw new Error("A valid email address is required.");
    return {
      email,
      first_name: str(input.first_name, 120),
      last_name: str(input.last_name, 120),
      phone: str(input.phone, 40),
      company: str(input.company, 200),
      role: str(input.role, 120),
      company_size: str(input.company_size, 60),
      notes: str(input.notes, 4000),
      tags: Array.isArray(input.tags)
        ? input.tags.filter((t): t is string => typeof t === "string").slice(0, 10)
        : [],
      source: str(input.source, 120),
    };
  })
  .handler(async ({ data }) => {
    const { error } = await serverClient().from("leads").insert(data);
    if (error) {
      console.error("Lead insert failed:", error.message);
      throw new Error("Could not save your details.");
    }
    return { ok: true as const };
  });

export const logLeadEvent = createServerFn({ method: "POST" })
  .inputValidator((input: LeadEventInput) => {
    const event_name = str(input?.event_name, 120);
    if (!event_name) throw new Error("event_name is required.");
    return {
      event_name,
      contact_email: str(input.contact_email, 320)?.toLowerCase() ?? null,
      source: str(input.source, 120),
      properties:
        input.properties && typeof input.properties === "object"
          ? (input.properties as Record<string, unknown>)
          : {},
    };
  })
  .handler(async ({ data }) => {
    const { error } = await serverClient()
      .from("lead_events")
      .insert({ ...data, properties: data.properties as never });
    if (error) {
      console.error("Lead event insert failed:", error.message);
      throw new Error("Could not log the event.");
    }
    return { ok: true as const };
  });
