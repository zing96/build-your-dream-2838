/**
 * Form submissions are persisted to the Lovable Cloud backend
 * (leads + lead_events tables) via server functions.
 */
import { submitLead, logLeadEvent } from "@/lib/leads.functions";

export type ContactPayload = {
  email: string;
  first_name?: string | undefined;
  last_name?: string | undefined;
  phone?: string | undefined;
  tags?: string[] | undefined;
  contact_stage?: string | undefined;
  company?: string | undefined;
  role?: string | undefined;
  company_size?: string | undefined;
  source?: string | undefined;
  append_notes?: string | undefined;
};

export type EventPayload = {
  event_name: string;
  contact_email?: string | undefined;
  properties?: Record<string, unknown> | undefined;
  source?: string | undefined;
  source_event_id?: string | undefined;
};

export async function contacts(payload: ContactPayload) {
  await submitLead({
    data: {
      email: payload.email,
      first_name: payload.first_name,
      last_name: payload.last_name,
      phone: payload.phone,
      company: payload.company,
      role: payload.role,
      company_size: payload.company_size,
      tags: payload.tags,
      source: payload.source,
      notes: payload.append_notes,
    },
  });
  return { ok: true as const };
}

export async function events(payload: EventPayload) {
  await logLeadEvent({
    data: {
      event_name: payload.event_name,
      contact_email: payload.contact_email,
      source: payload.source,
      properties: {
        ...(payload.properties ?? {}),
        ...(payload.source_event_id ? { source_event_id: payload.source_event_id } : {}),
      },
    },
  });
  return { ok: true as const };
}
