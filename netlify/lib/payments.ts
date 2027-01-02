import { clientIp, hit, RATE_LIMITS, TOO_MANY } from "../../server/_core/rateLimit";
import { syncReachContact, toE164 } from "../../server/integrations/hostingerReach";
import { bookingMasterclasses, MAX_SEATS, type Masterclass } from "../../client/src/lib/makzeon/masterclasses";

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
  phone: string | null;
  marketingOptIn: boolean;
  seats: number;
  currency: "GBP" | "NGN";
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
  const masterclass = bookingMasterclasses.find((m) => m.id === payload.masterclassId);
  if (!masterclass) return "Please choose a masterclass.";
  const name = typeof payload.name === "string" ? payload.name.trim().slice(0, 120) : "";
  if (name.length < 2) return "Please enter your full name.";
  const email = typeof payload.email === "string" ? payload.email.trim().slice(0, 200) : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Please enter a valid email address.";
  const seats = Number(payload.seats ?? 1);
  if (!Number.isInteger(seats) || seats < 1 || seats > MAX_SEATS) return `Seats must be between 1 and ${MAX_SEATS}.`;
  const rawPhone = typeof payload.phone === "string" ? payload.phone.trim().slice(0, 30) : "";
  const phone = rawPhone ? toE164(rawPhone) : null;
  if (rawPhone && !phone) return "Please enter your WhatsApp number with its country code, for example +44 7700 900123.";
  const marketingOptIn = payload.marketingOptIn === true;
  if (payload.currency !== undefined && payload.currency !== "GBP" && payload.currency !== "NGN") return "Please choose a valid payment currency.";
  const currency = payload.currency === "NGN" ? "NGN" : "GBP";
  return { masterclass, name, email, phone, marketingOptIn, seats, currency };
}

/** Adds a booker who ticked the marketing box to Hostinger Reach (email, plus WhatsApp if they gave a number). */
export async function syncBookerToReach(checkout: CheckoutRequest) {
  if (!checkout.marketingOptIn) return;
  await syncReachContact({
    email: checkout.email,
    phone: checkout.phone,
    name: checkout.name,
    tags: ["Masterclass interest", `Masterclass: ${checkout.masterclass.title}`, "Website"],
    note: `Started booking ${checkout.masterclass.title} on makzeon.com`,
  });
}

export type BankDetails = { currency: "GBP" | "NGN"; lines: Array<[label: string, value: string]> };

/**
 * Bank details shown to customers who choose to pay by transfer. They live in Netlify
 * environment variables, not in the code:
 *   UK (pounds):    BANK_GBP_ACCOUNT_NAME, BANK_GBP_SORT_CODE, BANK_GBP_ACCOUNT_NUMBER, optional BANK_GBP_BANK_NAME, BANK_GBP_IBAN
 *   Nigeria (naira): BANK_NGN_ACCOUNT_NAME, BANK_NGN_BANK_NAME, BANK_NGN_ACCOUNT_NUMBER
 */
export function bankDetails(currency: "GBP" | "NGN"): BankDetails | null {
  const e = process.env;
  if (currency === "GBP") {
    if (!e.BANK_GBP_ACCOUNT_NAME || !e.BANK_GBP_SORT_CODE || !e.BANK_GBP_ACCOUNT_NUMBER) return null;
    return {
      currency,
      lines: [
        ["Account name", e.BANK_GBP_ACCOUNT_NAME],
        ...(e.BANK_GBP_BANK_NAME ? ([["Bank", e.BANK_GBP_BANK_NAME]] as Array<[string, string]>) : []),
        ["Sort code", e.BANK_GBP_SORT_CODE],
        ["Account number", e.BANK_GBP_ACCOUNT_NUMBER],
        ...(e.BANK_GBP_IBAN ? ([["IBAN", e.BANK_GBP_IBAN]] as Array<[string, string]>) : []),
      ],
    };
  }
  if (!e.BANK_NGN_ACCOUNT_NAME || !e.BANK_NGN_BANK_NAME || !e.BANK_NGN_ACCOUNT_NUMBER) return null;
  return {
    currency,
    lines: [
      ["Account name", e.BANK_NGN_ACCOUNT_NAME],
      ["Bank", e.BANK_NGN_BANK_NAME],
      ["Account number", e.BANK_NGN_ACCOUNT_NUMBER],
    ],
  };
}

/** Which payment methods are switched on, so the booking page only offers those. */
/** Stripe test credentials are accepted only with an isolated preview callback and database. */
export function stripeIsTest(secret: string) {
  return /^(sk|rk)_test_/.test(secret);
}

export function stripeSecret(): string | undefined {
  const secret = process.env.STRIPE_SECRET_KEY;
  const preview = /^https:\/\/deploy-preview-\d+--squareescpae\.netlify\.app\/?$/.test(process.env.PAYMENT_RETURN_URL || "");
  if (!secret) return undefined;
  if (stripeIsTest(secret)) {
    return preview && process.env.DATABASE_URL && process.env.CONTEXT !== "production" ? secret : undefined;
  }
  if (!/^(sk|rk)_live_/.test(secret) || preview || (process.env.CONTEXT && process.env.CONTEXT !== "production")) return undefined;
  return secret;
}

export function paymentOptions() {
  return {
    stripe: Boolean(stripeSecret()),
    paystack: Boolean(process.env.PAYSTACK_SECRET_KEY),
    paypal: Boolean(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET),
    transferGbp: bankDetails("GBP") !== null,
    transferNgn: bankDetails("NGN") !== null,
  };
}
