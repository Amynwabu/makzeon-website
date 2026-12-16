import { json, parseCheckout, siteUrl, type NetlifyEvent } from "../lib/payments";

/** Creates a Stripe Checkout session (GBP) and returns the hosted payment page URL. */
export const handler = async (event: NetlifyEvent) => {
  if (event.httpMethod !== "POST") return json(405, { message: "Method not allowed" });

  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) return json(503, { message: "Card payments are not set up yet. Please contact info@makzeon.com." });

  const checkout = parseCheckout(event);
  if (typeof checkout === "string") return json(400, { message: checkout });
  const { masterclass, name, email, seats } = checkout;

  const form = new URLSearchParams({
    mode: "payment",
    customer_email: email,
    success_url: `${siteUrl()}/payment/success?provider=stripe&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl()}/payment?cancelled=1`,
    "line_items[0][quantity]": String(seats),
    "line_items[0][price_data][currency]": "gbp",
    "line_items[0][price_data][unit_amount]": String(masterclass.priceGbp),
    "line_items[0][price_data][product_data][name]": `MakZeon Masterclass: ${masterclass.title}`,
    "line_items[0][price_data][product_data][description]": `${masterclass.duration} · ${masterclass.format}`,
    "metadata[masterclass_id]": masterclass.id,
    "metadata[customer_name]": name,
    "metadata[seats]": String(seats),
    "payment_intent_data[metadata][masterclass_id]": masterclass.id,
    "payment_intent_data[metadata][customer_name]": name,
  });

  try {
    const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: form,
    });
    const data = (await response.json()) as { url?: string; error?: { message?: string } };
    if (!response.ok || !data.url) throw new Error(data.error?.message || `Stripe responded ${response.status}`);
    return json(200, { url: data.url });
  } catch (err) {
    console.error("Stripe checkout failed", err);
    return json(502, { message: "We could not start the card payment. Please try again or contact info@makzeon.com." });
  }
};
