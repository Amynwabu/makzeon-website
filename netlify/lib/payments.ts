import { clientIp, hit, RATE_LIMITS, TOO_MANY } from "../../server/_core/rateLimit";
import { findMasterclass, MAX_SEATS, type Masterclass } from "../../client/src/lib/makzeon/masterclasses";

export type NetlifyEvent = {
  httpMethod: string;
  body: string | null;
  headers?: Record<string, string | undefined>;
  queryStringParameters?: Record<string, string | undefined> | null;
};

/** Returns a 429 response when this client has made too many checkout attempts. */
export function tooManyCheckouts(event: NetlifyEvent) {
  const wait = hit("checkout", clientIp(event.headers ?? {}), RATE_LIMITS.checkout);
  return wait ? { ...json(429, { message: TOO_MANY }), headers: { "Content-Type": "application/json", "Retry-After": String(wait) } } : null;
}

export type CheckoutRequest = {
  masterclass: Masterclass;
  name: string;
  email: string;
  seats: number;
};

export function json(statusCode: number, body: Record<string, unknown>) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    body: JSON.stringify(body),
  };
}

/** Where the payment providers send people back to: the live site, or a local/preview override. */
export function siteUrl() {
  return (process.env.PAYMENT_RETURN_URL || process.env.URL || "https://makzeon.com").replace(/\/$/, "");
}

/** Reads and checks a checkout request. The price always comes from the catalogue, never from the browser. */
export function parseCheckout(event: NetlifyEvent): CheckoutRequest | string {
  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return "Invalid request.";
  }
  const masterclass = findMasterclass(payload.masterclassId);
  if (!masterclass) return "Please choose a masterclass.";
  const name = typeof payload.name === "string" ? payload.name.trim().slice(0, 120) : "";
  if (name.length < 2) return "Please enter your full name.";
  const email = typeof payload.email === "string" ? payload.email.trim().slice(0, 200) : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Please enter a valid email address.";
  const seats = Number(payload.seats ?? 1);
  if (!Number.isInteger(seats) || seats < 1 || seats > MAX_SEATS) return `Seats must be between 1 and ${MAX_SEATS}.`;
  return { masterclass, name, email, seats };
}
