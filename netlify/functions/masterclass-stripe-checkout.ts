import { failBookingAndNotify } from "../../server/payments/paymentIssue";
import { json, parseCheckout, siteUrl, stripeSecret, stripeIsTest, syncBookerToReach, tooManyCheckouts, type NetlifyEvent } from "../lib/payments";
import { attachProviderSession, createPendingBooking } from "../../server/payments/masterclassBookings";

/** Creates a Stripe Checkout session (GBP or NGN), records a pending booking and returns the payment page URL. */
export const handler = async (event: NetlifyEvent) => {
  if (event.httpMethod !== "POST") return json(405, { message: "Method not allowed" });
  const limited = tooManyCheckouts(event);
  if (limited) return limited;

  const secret = stripeSecret();
  if (!secret) {
    return json(503, { message: "Card payments are not set up yet. Please contact office@makzeon.com." });
  }

  const checkout = parseCheckout(event);
  if (typeof checkout === "string") return json(400, { message: checkout });
  const { masterclass, name, email, phone, seats, currency } = checkout;
  const testMode = stripeIsTest(secret);
  if (testMode && email.toLowerCase() !== "office@makzeon.com") return json(403, { message: "This checkout preview is restricted to the Makzeon office test mailbox." });

  let reference: string | null = null;
  try {
    const booking = await createPendingBooking({ masterclass, name, email, phone, seats, provider: "stripe", currency });
    reference = booking.reference;
    if (!testMode) await syncBookerToReach(checkout);
    const form = new URLSearchParams({
      mode: "payment",
      customer_email: email,
      client_reference_id: booking.reference,
      success_url: `${siteUrl()}/pay/success?provider=stripe&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl()}/pay?cancelled=1&reference=${booking.reference}`,
      "line_items[0][quantity]": String(seats),
      "line_items[0][price_data][currency]": booking.currency.toLowerCase(),
      "line_items[0][price_data][unit_amount]": String(booking.amount / seats),
      "line_items[0][price_data][product_data][name]": `MakZeon Masterclass: ${masterclass.title}`,
      "line_items[0][price_data][product_data][description]": `${masterclass.duration} · ${masterclass.format}`,
      "metadata[booking_reference]": booking.reference,
      "metadata[masterclass_id]": masterclass.id,
      "metadata[customer_name]": name,
      "metadata[seats]": String(seats),
      "payment_intent_data[metadata][booking_reference]": booking.reference,
      "payment_intent_data[metadata][masterclass_id]": masterclass.id,
    });
    const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/x-www-form-urlencoded",
        "Idempotency-Key": booking.reference,
      },
      body: form,
    });
    const data = (await response.json()) as { id?: string; url?: string; error?: { message?: string } };
    if (!response.ok || !data.url) throw new Error(data.error?.message || `Stripe responded ${response.status}`);
    if (data.id) await attachProviderSession(booking.reference, data.id);
    return json(200, { url: data.url, reference: booking.reference });
  } catch (err) {
    console.error("Stripe checkout failed", err);
    // The registration is kept (marked failed) so the customer can be followed up.
    if (reference) await failBookingAndNotify(reference, "failed", "checkout_error").catch(() => undefined);
    return json(502, { message: "We could not start the card payment. Please try again or contact office@makzeon.com.", reference });
  }
};
