import { and, eq } from "drizzle-orm";
import { masterclassBookings } from "../../drizzle/schema";
import { getDb } from "../db";
import { notifyOwner } from "../_core/notification";
import { formatMoney, sendPaymentIssueEmail, siteUrl } from "../email/transactional";
import { findMasterclass, formatSessionDates, formatSessionTime } from "../../client/src/lib/makzeon/masterclasses";

type Booking = typeof masterclassBookings.$inferSelect;
export type IssueReason = "cancelled" | "failed" | "checkout_error";

const REASON_TEXT: Record<IssueReason, string> = {
  cancelled: "cancelled at checkout",
  failed: "declined, failed or not confirmed",
  checkout_error: "the payment page could not be opened",
};

/** Emails the customer (payment didn't go through, here's how to finish) and tells the owner. */
export async function sendPaymentIssue(booking: Booking, reason: IssueReason) {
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
      `${booking.name} (${booking.email}) registered but the payment didn't go through (${REASON_TEXT[reason]}).`,
      `Amount: ${formatMoney(booking.amount, booking.currency)} for ${booking.seats} seat(s) via ${booking.provider}`,
      `Reference: ${booking.reference}`,
      `The customer ${sent ? "has been emailed" : "could NOT be emailed"} a link to finish booking. See ${siteUrl()}/admin/content (Bookings).`,
    ].join("\n"),
  }).catch((error) => console.warn("Owner notification failed", error));
  return sent;
}

/**
 * Marks a pending booking as failed or cancelled and, the first time only, emails the customer
 * automatically. The registration itself is never deleted. Bank-transfer bookings are left alone.
 * Returns whether this call changed the booking (and so sent the email).
 */
export async function failBookingAndNotify(reference: string, status: "failed" | "cancelled", reason: IssueReason) {
  const db = await getDb();
  if (!db) return { changed: false, sent: false };
  const [row] = await db
    .update(masterclassBookings)
    .set({ status })
    .where(and(eq(masterclassBookings.reference, reference), eq(masterclassBookings.status, "pending")))
    .returning();
  if (!row || row.provider === "bank_transfer") {
    if (row?.provider === "bank_transfer") {
      // Should never happen; put it back.
      await db.update(masterclassBookings).set({ status: "pending" }).where(eq(masterclassBookings.id, row.id));
    }
    return { changed: false, sent: false };
  }
  const sent = await sendPaymentIssue(row, reason).catch((error) => {
    console.warn("[payments] Payment issue email failed", error);
    return false;
  });
  return { changed: true, sent };
}
