/**
 * Hostinger Reach: email and WhatsApp marketing contacts.
 *
 * Only people who have opted in are sent here (newsletter sign-ups, product waitlists and
 * bookers who ticked the marketing box). Campaigns themselves are written and sent in
 * Hostinger Reach. A contact with an email is subscribed to email; a phone number lets
 * Reach reach them on WhatsApp.
 *
 * Settings (Netlify environment variables):
 *   HOSTINGER_API_TOKEN           Hostinger API token (hPanel → Profile → API, or Reach → Integrations → Reach public API)
 *   HOSTINGER_REACH_PROFILE_UUID  Reach profile to add contacts to (GET /api/reach/v1/profiles)
 *
 * Nothing here throws: a Reach outage must never stop a sign-up or a payment.
 */
/** HOSTINGER_API_BASE is only for local testing against a stand-in server. */
const apiBase = () => `${(process.env.HOSTINGER_API_BASE || "https://developers.hostinger.com").replace(/\/$/, "")}/api/reach/v1`;
const TIMEOUT_MS = 5000;

export type ReachContact = {
  email?: string | null;
  phone?: string | null;
  name?: string | null;
  /** Tag names; created in Reach if they don't exist yet. */
  tags?: string[];
  note?: string;
};

export function isReachConfigured() {
  return Boolean(process.env.HOSTINGER_API_TOKEN && process.env.HOSTINGER_REACH_PROFILE_UUID);
}

/** Converts a typed phone number to E.164 ("+447700900123"), or null if it can't be. Numbers without a country code are not guessed. */
export function toE164(raw?: string | null): string | null {
  if (!raw) return null;
  let digits = raw.trim().replace(/[\s().-]/g, "");
  if (digits.startsWith("00")) digits = `+${digits.slice(2)}`;
  if (!/^\+[1-9][0-9]{6,14}$/.test(digits)) return null;
  return digits;
}

export function splitName(full?: string | null) {
  const parts = (full ?? "").trim().split(/\s+/).filter(Boolean);
  return { name: parts[0] ?? null, surname: parts.length > 1 ? parts.slice(1).join(" ") : null };
}

async function call<T>(path: string, body: unknown): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`${apiBase()}${path}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.HOSTINGER_API_TOKEN}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const text = await response.text();
    if (!response.ok) throw new Error(`Hostinger Reach ${response.status}: ${text.slice(0, 200)}`);
    return (text ? JSON.parse(text) : {}) as T;
  } finally {
    clearTimeout(timer);
  }
}

const tagCache = new Map<string, string>();

async function tagUuids(names: string[]): Promise<string[]> {
  const wanted = Array.from(new Set(names.map((n) => n.trim().slice(0, 255)).filter(Boolean)));
  const missing = wanted.filter((n) => !tagCache.has(n));
  if (missing.length > 0) {
    const profile = process.env.HOSTINGER_REACH_PROFILE_UUID;
    const result = await call<Array<{ uuid?: string; name?: string }> | { data?: Array<{ uuid?: string; name?: string }> }>(
      `/profiles/${profile}/tags`,
      { names: missing },
    );
    const list = Array.isArray(result) ? result : result.data ?? [];
    for (const tag of list) if (tag.uuid && tag.name) tagCache.set(tag.name, tag.uuid);
  }
  return wanted.map((n) => tagCache.get(n)).filter((u): u is string => Boolean(u));
}

/** Adds (or updates) an opted-in contact in Hostinger Reach. Returns true when Reach accepted it. */
export async function syncReachContact(contact: ReachContact): Promise<boolean> {
  if (!isReachConfigured()) return false;
  const email = contact.email?.trim().toLowerCase() || null;
  const phone = toE164(contact.phone);
  if (!email && !phone) return false;
  try {
    const profile = process.env.HOSTINGER_REACH_PROFILE_UUID;
    const { name, surname } = splitName(contact.name);
    const tags = contact.tags?.length ? await tagUuids(contact.tags) : [];
    await call(`/profiles/${profile}/contacts`, {
      ...(email ? { email } : {}),
      ...(phone ? { phone } : {}),
      ...(name ? { name } : {}),
      ...(surname ? { surname } : {}),
      ...(contact.note ? { note: contact.note.slice(0, 500) } : {}),
      ...(tags.length ? { tag_uuids: tags } : {}),
    });
    return true;
  } catch (error) {
    console.warn("[Hostinger Reach] Contact not synced", error instanceof Error ? error.message : error);
    return false;
  }
}

export function resetReachCache() {
  tagCache.clear();
}
