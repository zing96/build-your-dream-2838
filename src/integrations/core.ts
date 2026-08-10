/**
 * Lightweight local stand-ins for the previous hosted CRM integration.
 * Submissions are logged locally so the forms stay functional; swap these
 * for real backend calls when a backend is connected.
 */

export type ContactPayload = Record<string, unknown>;
export type EventPayload = Record<string, unknown>;

export async function contacts(payload: ContactPayload) {
  console.info("[contact submission]", payload);
  return { ok: true as const };
}

export async function events(payload: EventPayload) {
  console.info("[event]", payload);
  return { ok: true as const };
}
