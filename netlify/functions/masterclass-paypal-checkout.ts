import { failBookingAndNotify } from "../../server/payments/paymentIssue";
import { json, parseCheckout, siteUrl, syncBookerToReach, tooManyCheckouts, type NetlifyEvent } from "../lib/payments";
import { attachProviderSession, createPendingBooking } from "../../server/payments/masterclassBookings";
import { createPaypalOrder, isPaypalConfigured } from "../../server/payments/paypal";

/** Creates a PayPal order (GBP), records a pending booking and returns PayPal's approval page. */
export const handler = async (event: NetlifyEvent) => {
  if (event.httpMethod !== "POST") return json(405, { message: "Method not allowed" });
  const limited = tooManyCheckouts(event);
  if (limited) return limited;
  if (!isPaypalConfigured()) return json(503, { message: "PayPal is not set up yet. Please choose another way to pay or contact info@makzeon.com." });

  const checkout = parseCheckout(event);
  if (typeof checkout === "string") return json(400, { message: checkout });
  const { masterclass, name, email, phone, seats } = checkout;

  let reference: string | null = null;
  try {
    const booking = await createPendingBooking({ masterclass, name, email, phone, seats, provider: "paypal" });
    reference = booking.reference;
    await syncBookerToReach(checkout);
    const order = await createPaypalOrder({
      reference: booking.reference,
      title: masterclass.title,
      unitMinor: masterclass.priceGbp,
      seats,
      returnUrl: `${siteUrl()}/pay/success?provider=paypal`,
      cancelUrl: `${siteUrl()}/pay?cancelled=1&reference=${booking.reference}`,
    });
    await attachProviderSession(booking.reference, order.orderId);
    return json(200, { url: order.approveUrl, reference: booking.reference });
  } catch (err) {
    console.error("PayPal checkout failed", err);
    // The registration is kept (marked failed) so the customer can be followed up.
    if (reference) await failBookingAndNotify(reference, "failed", "checkout_error").catch(() => undefined);
    return json(502, { message: "We could not start the PayPal payment. Please try again or contact info@makzeon.com.", reference });
  }
};
