import { json, type NetlifyEvent } from "../lib/payments";
import { findBooking, markBookingFailed } from "../../server/payments/masterclassBookings";
import { sendPaymentIssueEmail, formatMoney, siteUrl } from "../../server/email/transactional";
import { notifyOwner } from "../../server/_core/notification";
import { clientIp, hit } from "../../server/_core/rateLimit";
import { findMasterclass, formatSessionDates, formatSessionTime } from "../../client/src/lib/makzeon/masterclasses";

const REFERENCE = /^(mz_[a-z0-9]+_[a-f0-9]{12}|MZ[A-Z2-9]{8})$/;

/** a***@example.com, so the page can say where the email went without showing the whole address. */
export function maskEmail(email: string) {
  const [user, domain] = email.split("@");
  if (!domain) return "your email address";
  return `${user.slice(0, 1)}${"*".repeat(Math.max(2, Math.min(user.length - 1, 6)))}@${domain}`;
}

/**
 * Follow-up when a payment did not go through. The registration itself was saved when checkout
 * started; this keeps it (marked cancelled or failed) and, when the customer asks, emails them a
 * personalised message with a link to finish booking. The owner is told too.
 *   GET  ?reference=…                       → what the page shows (masterclass, masked email, status)
 *   POST { reference, reason }              → mark not paid and send the email (once per 10 minutes)
 */
export const handler = async (event: NetlifyEvent) => {
  const reference =
    event.httpMethod === "GET"
      ? event.queryStringParameters?.reference ?? ""
      : (() => {
          try {
            return String(JSON.parse(event.body || "{}").reference ?? "");
          } catch {
            return "";
          }
        })();
  if (!REFERENCE.test(reference)) return json(400, { message: "Invalid booking reference." });

  const booking = await findBooking(reference);
  if (!booking) return json(404, { message: "We couldn't find this registration." });
  const summary = {
    reference: booking.reference,
    masterclass: booking.masterclassTitle,
    email: maskEmail(booking.email),
    status: booking.status,
  };

  if (event.httpMethod === "GET") return json(200, summary);
  if (event.httpMethod !== "POST") return json(405, { message: "Method not allowed" });
  if (booking.status === "paid") return json(200, { ...summary, sent: false, message: "Good news — this booking is already paid." });

  // One email per registration every 10 minutes, and a cap per visitor.
  if (hit("form", `issue:${reference}`, { limit: 1, windowMs: 10 * 60_000 }) || hit("form", `issue-ip:${clientIp(event.headers ?? {})}`, { limit: 5, windowMs: 10 * 60_000 })) {
    return json(429, { ...summary, sent: false, message: "We've just sent this email. Please check your inbox and spam folder." });
  }

  let reason = "";
  try {
    reason = String(JSON.parse(event.body || "{}").reason ?? "");
  } catch {
    /* ignore */
  }
  if (booking.provider !== "bank_transfer") {
    await markBookingFailed(reference, reason === "cancelled" ? "cancelled" : "failed").catch(() => undefined);
  }

  const masterclass = findMasterclass(booking.masterclassId);
  const sent = await sendPaymentIssueEmail({
    to: booking.email,
    name: booking.name,
    masterclassTitle: booking.masterclassTitle,
    masterclassId: booking.masterclassId,
    seats: booking.seats,
    amount: booking.amount,
    currency: booking.currency,
    reference: booking.reference,
    when: masterclass && masterclass.sessions.length ? `${formatSessionDates(masterclass)}, ${formatSessionTime(masterclass)}` : null,
  });
  await notifyOwner({
    title: `⚠️ Payment not completed: ${booking.masterclassTitle} — ${booking.name}`,
    content: [
      `${booking.name} (${booking.email}) started booking but the payment didn't go through (${reason === "cancelled" ? "cancelled at checkout" : "failed or unconfirmed"}).`,
      `Amount: ${formatMoney(booking.amount, booking.currency)} for ${booking.seats} seat(s) via ${booking.provider}`,
      `Reference: ${booking.reference}`,
      `The customer has been emailed a link to finish booking. See ${siteUrl()}/admin/content (Bookings).`,
    ].join("\n"),
  }).catch((error) => console.warn("Owner notification failed", error));

  return json(200, { ...summary, sent, message: sent ? undefined : "We saved your registration but couldn't send the email. Please contact info@makzeon.com." });
};
