import { failBookingAndNotify } from "../../server/payments/paymentIssue";
import { json, parseCheckout, siteUrl, syncBookerToReach, tooManyCheckouts, type NetlifyEvent } from "../lib/payments";
import { createPendingBooking } from "../../server/payments/masterclassBookings";

/** Starts a Paystack transaction (NGN), records a pending booking and returns the payment page URL. */
export const handler = async (event: NetlifyEvent) => {
  if (event.httpMethod !== "POST") return json(405, { message: "Method not allowed" });
  const limited = tooManyCheckouts(event);
  if (limited) return limited;

  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return json(503, { message: "Naira payments are not set up yet. Please contact info@makzeon.com." });

  const checkout = parseCheckout(event);
  if (typeof checkout === "string") return json(400, { message: checkout });
  const { masterclass, name, email, phone, seats } = checkout;

  let reference: string | null = null;
  try {
    const booking = await createPendingBooking({ masterclass, name, email, phone, seats, provider: "paystack" });
    reference = booking.reference;
    await syncBookerToReach(checkout);
    const response = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        amount: booking.amount,
        currency: "NGN",
        reference: booking.reference,
        callback_url: `${siteUrl()}/pay/success?provider=paystack`,
        metadata: { booking_reference: booking.reference, masterclass_id: masterclass.id, customer_name: name, seats },
      }),
    });
    const data = (await response.json()) as { status?: boolean; message?: string; data?: { authorization_url?: string } };
    if (!response.ok || !data.status || !data.data?.authorization_url) {
      throw new Error(data.message || `Paystack responded ${response.status}`);
    }
    return json(200, { url: data.data.authorization_url, reference: booking.reference });
  } catch (err) {
    console.error("Paystack checkout failed", err);
    // The registration is kept (marked failed) so the customer can be followed up.
    if (reference) await failBookingAndNotify(reference, "failed", "checkout_error").catch(() => undefined);
    return json(502, { message: "We could not start the naira payment. Please try again or contact info@makzeon.com.", reference });
  }
};
