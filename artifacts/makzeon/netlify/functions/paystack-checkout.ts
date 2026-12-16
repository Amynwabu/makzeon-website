import { json, parseCheckout, siteUrl, type NetlifyEvent } from "../lib/payments";

/** Starts a Paystack transaction (NGN) and returns the Paystack payment page URL. */
export const handler = async (event: NetlifyEvent) => {
  if (event.httpMethod !== "POST") return json(405, { message: "Method not allowed" });

  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return json(503, { message: "Naira payments are not set up yet. Please contact info@makzeon.com." });

  const checkout = parseCheckout(event);
  if (typeof checkout === "string") return json(400, { message: checkout });
  const { masterclass, name, email, seats } = checkout;

  try {
    const response = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        amount: masterclass.priceNgn * seats,
        currency: "NGN",
        callback_url: `${siteUrl()}/payment/success?provider=paystack`,
        metadata: {
          masterclass_id: masterclass.id,
          customer_name: name,
          seats,
          custom_fields: [
            { display_name: "Masterclass", variable_name: "masterclass", value: masterclass.title },
            { display_name: "Name", variable_name: "customer_name", value: name },
            { display_name: "Seats", variable_name: "seats", value: String(seats) },
          ],
        },
      }),
    });
    const data = (await response.json()) as { status?: boolean; message?: string; data?: { authorization_url?: string } };
    if (!response.ok || !data.status || !data.data?.authorization_url) throw new Error(data.message || `Paystack responded ${response.status}`);
    return json(200, { url: data.data.authorization_url });
  } catch (err) {
    console.error("Paystack checkout failed", err);
    return json(502, { message: "We could not start the naira payment. Please try again or contact info@makzeon.com." });
  }
};
