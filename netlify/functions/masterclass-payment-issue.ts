import { json, type NetlifyEvent } from "../lib/payments";
import { findBooking } from "../../server/payments/masterclassBookings";
import { failBookingAndNotify, sendPaymentIssue } from "../../server/payments/paymentIssue";
import { clientIp, hit } from "../../server/_core/rateLimit";

const REFERENCE = /^(mz_[a-z0-9]+_[a-f0-9]{12}|MZ[A-Z2-9]{8})$/;

/** a***@example.com, so the page can say where the email went without showing the whole address. */
export function maskEmail(email: string) {
  const [user, domain] = email.split("@");
  if (!domain) return "your email address";
  return `${user.slice(0, 1)}${"*".repeat(Math.max(2, Math.min(user.length - 1, 6)))}@${domain}`;
}

/**
 * Payment did not go through. The registration was saved when checkout started and is kept.
 *   GET  ?reference=…                         → what the page shows
 *   POST { reference, reason }                → marks it cancelled/failed and emails the customer
 *                                               automatically the first time (the page calls this
 *                                               on its own when the customer comes back)
 *   POST { reference, reason, resend: true }  → "send again" (at most once every 10 minutes)
 */
export const handler = async (event: NetlifyEvent) => {
  let payload: Record<string, unknown> = {};
  if (event.httpMethod === "POST") {
    try {
      payload = JSON.parse(event.body || "{}");
    } catch {
      return json(400, { message: "Invalid request." });
    }
  }
  const reference = event.httpMethod === "GET" ? event.queryStringParameters?.reference ?? "" : String(payload.reference ?? "");
  if (!REFERENCE.test(reference)) return json(400, { message: "Invalid booking reference." });

  const booking = await findBooking(reference);
  if (!booking) return json(404, { message: "We couldn't find this registration." });
  const summary = { reference: booking.reference, masterclass: booking.masterclassTitle, email: maskEmail(booking.email), status: booking.status };

  if (event.httpMethod === "GET") return json(200, summary);
  if (event.httpMethod !== "POST") return json(405, { message: "Method not allowed" });
  if (booking.status === "paid") return json(200, { ...summary, sent: false, paid: true });
  if (booking.provider === "bank_transfer") return json(200, { ...summary, sent: false });

  if (hit("form", `issue-ip:${clientIp(event.headers ?? {})}`, { limit: 10, windowMs: 10 * 60_000 })) {
    return json(429, { ...summary, sent: false, message: "Too many requests. Please try again in a few minutes." });
  }

  const reason = payload.reason === "cancelled" ? "cancelled" : "failed";
  const first = await failBookingAndNotify(reference, reason, reason);
  if (first.changed) return json(200, { ...summary, status: reason, sent: first.sent, automatic: true });

  // Already followed up before. Only send again when the customer asks, and not too often.
  if (payload.resend !== true) return json(200, { ...summary, sent: true, already: true });
  if (hit("form", `issue:${reference}`, { limit: 1, windowMs: 10 * 60_000 })) {
    return json(429, { ...summary, sent: false, message: "We've just sent this email. Please check your inbox and spam folder." });
  }
  const sent = await sendPaymentIssue(booking, reason);
  return json(200, { ...summary, sent, message: sent ? undefined : "We saved your registration but couldn't send the email. Please contact info@makzeon.com." });
};
