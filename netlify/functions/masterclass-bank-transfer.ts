import { bankDetails, json, parseCheckout, syncBookerToReach, tooManyCheckouts, type NetlifyEvent } from "../lib/payments";
import { createPendingBooking, findBooking, markTransferReported } from "../../server/payments/masterclassBookings";
import { formatMoney, sendTransferInstructions, siteUrl } from "../../server/email/transactional";
import { notifyOwner } from "../../server/_core/notification";

const REFERENCE = /^MZ[A-Z2-9]{8}$/;

/**
 * Bank transfer bookings.
 *   POST { masterclassId, name, email, seats, currency }  → records a pending booking and emails the instructions
 *   GET  ?reference=…                                     → details for the instructions page
 *   POST { action: "reported", reference }               → the customer says they have paid; tells the owner
 * The booking is confirmed when an admin marks it paid after the money arrives.
 */
export const handler = async (event: NetlifyEvent) => {
  if (event.httpMethod === "GET") {
    const reference = event.queryStringParameters?.reference ?? "";
    if (!REFERENCE.test(reference)) return json(400, { message: "Invalid booking reference." });
    const booking = await findBooking(reference);
    if (!booking || booking.provider !== "bank_transfer") return json(404, { message: "Booking not found." });
    const bank = bankDetails(booking.currency as "GBP" | "NGN");
    return json(200, {
      reference: booking.reference,
      masterclass: booking.masterclassTitle,
      seats: booking.seats,
      amount: booking.amount,
      currency: booking.currency,
      status: booking.status,
      reported: Boolean(booking.transferReportedAt),
      bank: bank?.lines ?? null,
    });
  }

  if (event.httpMethod !== "POST") return json(405, { message: "Method not allowed" });
  const limited = tooManyCheckouts(event);
  if (limited) return limited;

  let payload: Record<string, unknown> = {};
  try {
    payload = event.body ? JSON.parse(event.body) : {};
  } catch {
    return json(400, { message: "Invalid request." });
  }

  if (payload.action === "reported") {
    const reference = typeof payload.reference === "string" ? payload.reference : "";
    if (!REFERENCE.test(reference)) return json(400, { message: "Invalid booking reference." });
    const booking = await findBooking(reference);
    if (!booking || booking.provider !== "bank_transfer") return json(404, { message: "Booking not found." });
    const first = await markTransferReported(reference);
    if (first) {
      await notifyOwner({
        title: `💷 Transfer reported: ${booking.masterclassTitle} — ${booking.name}`,
        content: [
          `${booking.name} (${booking.email}) says they have sent a bank transfer.`,
          `Amount: ${formatMoney(booking.amount, booking.currency)} for ${booking.seats} seat(s)`,
          `Reference: ${booking.reference}`,
          `When the money arrives, mark it paid in ${siteUrl()}/admin/content (Bookings tab).`,
        ].join("\n"),
      }).catch((error) => console.warn("Owner notification failed", error));
    }
    return json(200, { reported: true });
  }

  const currency = payload.currency === "NGN" ? "NGN" : "GBP";
  // Without bank details on the site yet, the seat is still reserved and the owner is asked to
  // email the customer the details.
  const bank = bankDetails(currency);

  const checkout = parseCheckout(event);
  if (typeof checkout === "string") return json(400, { message: checkout });
  const { masterclass, name, email, phone, seats } = checkout;

  try {
    const booking = await createPendingBooking({ masterclass, name, email, phone, seats, provider: "bank_transfer", currency });
    await syncBookerToReach(checkout);
    await sendTransferInstructions({
      to: email,
      name,
      masterclass,
      seats,
      amount: booking.amount,
      currency,
      reference: booking.reference,
      bank: bank?.lines ?? null,
    });
    await notifyOwner({
      title: `🏦 New bank-transfer booking: ${masterclass.title} — ${name}`,
      content: [
        `${name} (${email}) chose to pay by bank transfer.`,
        `Amount due: ${formatMoney(booking.amount, currency)} for ${seats} seat(s)`,
        `Reference: ${booking.reference}`,
        ...(bank ? [] : [`ACTION NEEDED: your ${currency === "GBP" ? "UK" : "Nigerian"} bank details aren't on the website yet, so please email them to ${email} with the reference above.`]),
        "The booking stays pending until you mark it paid in the admin Bookings tab.",
      ].join("\n"),
    }).catch((error) => console.warn("Owner notification failed", error));
    return json(200, { url: `/pay/transfer?reference=${booking.reference}`, reference: booking.reference });
  } catch (err) {
    console.error("Bank transfer booking failed", err);
    return json(502, { message: "We could not record your booking. Please try again or contact info@makzeon.com." });
  }
};
