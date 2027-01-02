import { randomBytes } from "node:crypto";
import { and, eq, isNull, ne } from "drizzle-orm";
import { masterclassBookings, users } from "../../drizzle/schema";
import { getDb } from "../db";
import { findMasterclass, formatSessionDates, formatSessionTime, type Masterclass } from "../../client/src/lib/makzeon/masterclasses";
import { formatMoney, sendTransactional, siteUrl } from "../email/transactional";

export type Provider = "stripe" | "paystack" | "paypal" | "bank_transfer";
export type Currency = "GBP" | "NGN";

/** Stripe and bank transfer can charge either currency; PayPal is GBP and Paystack is NGN. */
export function currencyFor(provider: Provider, requested?: Currency): Currency {
  if (provider === "paystack") return "NGN";
  if (provider === "bank_transfer" || provider === "stripe") return requested ?? "GBP";
  return "GBP";
}

/** Short reference customers can type into a bank transfer (UK references allow 18 characters). */
export function transferReference() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(8);
  return `MZ${Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("")}`;
}

export function newReference() {
  return `mz_${Date.now().toString(36)}_${randomBytes(6).toString("hex")}`;
}

/** Records a pending booking before the customer is sent to the payment page. */
export async function createPendingBooking(input: {
  masterclass: Masterclass;
  name: string;
  email: string;
  phone?: string | null;
  seats: number;
  provider: Provider;
  currency?: Currency;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  const currency = currencyFor(input.provider, input.currency);
  const unit = currency === "GBP" ? input.masterclass.priceGbp : input.masterclass.priceNgn;
  const reference = input.provider === "bank_transfer" ? transferReference() : newReference();
  const [existingUser] = await db.select({ id: users.id }).from(users).where(eq(users.email, input.email.toLowerCase())).limit(1);
  await db.insert(masterclassBookings).values({
    reference,
    masterclassId: input.masterclass.id,
    masterclassTitle: input.masterclass.title,
    name: input.name,
    email: input.email.toLowerCase(),
    phone: input.phone ?? null,
    seats: input.seats,
    provider: input.provider,
    currency,
    amount: unit * input.seats,
    userId: existingUser?.id ?? null,
  });
  return { reference, currency, amount: unit * input.seats };
}

export async function attachProviderSession(reference: string, providerSessionId: string) {
  const db = await getDb();
  if (!db) return;
  await db.update(masterclassBookings).set({ providerSessionId }).where(eq(masterclassBookings.reference, reference));
}

/**
 * Marks a booking paid once, after the provider has confirmed the payment.
 * Safe to call repeatedly (webhook + success page): only the first call changes the
 * row and sends the confirmation email. Amount and currency must match the booking.
 */
export async function markBookingPaid(input: {
  reference: string;
  provider: Provider;
  amount: number;
  currency: string;
  providerPaymentId?: string | null;
}): Promise<{ status: "paid" | "already_paid" | "mismatch" | "not_found"; bookingId?: number }> {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  const [booking] = await db.select().from(masterclassBookings).where(eq(masterclassBookings.reference, input.reference)).limit(1);
  if (!booking || booking.provider !== input.provider) return { status: "not_found" };
  if (booking.amount !== input.amount || booking.currency.toUpperCase() !== input.currency.toUpperCase()) {
    console.error("[payments] Masterclass amount mismatch", { reference: input.reference, expected: booking.amount, got: input.amount });
    return { status: "mismatch", bookingId: booking.id };
  }
  const updated = await db
    .update(masterclassBookings)
    .set({ status: "paid", paidAt: new Date(), providerPaymentId: input.providerPaymentId ?? booking.providerPaymentId })
    .where(and(eq(masterclassBookings.id, booking.id), ne(masterclassBookings.status, "paid")))
    .returning({ id: masterclassBookings.id });
  if (updated.length === 0) return { status: "already_paid", bookingId: booking.id };

  const masterclass = findMasterclass(booking.masterclassId);
  const sent = await sendTransactional({
    to: booking.email,
    subject: `Booking confirmed: ${booking.masterclassTitle}`,
    heading: `You're booked, ${booking.name.split(" ")[0]}`,
    paragraphs: [
      `Thank you for booking ${booking.masterclassTitle}. Your payment has been received and your place is confirmed.`,
      "We'll email the joining details and any preparation before the session.",
    ],
    details: [
      ["Masterclass", booking.masterclassTitle],
      ...(masterclass
        ? ([
            ["When", masterclass.sessions.length ? `${formatSessionDates(masterclass)}, ${formatSessionTime(masterclass)}` : "Dates to be announced — we'll email you"],
            ["Format", `${masterclass.duration} · ${masterclass.format}`],
          ] as Array<[string, string]>)
        : []),
      ["Seats", String(booking.seats)],
      ["Amount paid", formatMoney(booking.amount, booking.currency)],
      ["Reference", booking.reference],
    ],
    cta: { label: "View in My Learning", url: `${siteUrl()}/dashboard` },
  });
  if (sent) {
    await db.update(masterclassBookings).set({ confirmationEmailSentAt: new Date() }).where(eq(masterclassBookings.id, booking.id));
  }
  return { status: "paid", bookingId: booking.id };
}

export async function markBookingFailed(reference: string, status: "failed" | "cancelled") {
  const db = await getDb();
  if (!db) return;
  await db
    .update(masterclassBookings)
    .set({ status })
    .where(and(eq(masterclassBookings.reference, reference), eq(masterclassBookings.status, "pending")));
}

export async function findBooking(reference: string) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  const [booking] = await db.select().from(masterclassBookings).where(eq(masterclassBookings.reference, reference)).limit(1);
  return booking ?? null;
}

/** Records that a bank-transfer customer says they have sent the money (first time only). */
export async function markTransferReported(reference: string) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  const updated = await db
    .update(masterclassBookings)
    .set({ transferReportedAt: new Date() })
    .where(
      and(
        eq(masterclassBookings.reference, reference),
        eq(masterclassBookings.provider, "bank_transfer"),
        eq(masterclassBookings.status, "pending"),
        isNull(masterclassBookings.transferReportedAt),
      ),
    )
    .returning({ id: masterclassBookings.id });
  return updated.length > 0;
}
