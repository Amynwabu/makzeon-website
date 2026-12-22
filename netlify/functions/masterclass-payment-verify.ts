import { findMasterclass } from "../../client/src/lib/makzeon/masterclasses";
import { json, type NetlifyEvent } from "../lib/payments";

/** Confirms with Stripe or Paystack that a payment really went through, for the success page. */
export const handler = async (event: NetlifyEvent) => {
  if (event.httpMethod !== "GET") return json(405, { message: "Method not allowed" });
  const q = event.queryStringParameters || {};

  try {
    if (q.provider === "stripe" && q.session_id && /^cs_[A-Za-z0-9_]+$/.test(q.session_id)) {
      const secret = process.env.STRIPE_SECRET_KEY;
      if (!secret) return json(503, { message: "Card payments are not set up." });
      const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${q.session_id}`, {
        headers: { Authorization: `Bearer ${secret}` },
      });
      const s = (await response.json()) as {
        payment_status?: string;
        amount_total?: number;
        currency?: string;
        customer_details?: { email?: string };
        metadata?: Record<string, string>;
      };
      if (!response.ok) return json(404, { paid: false, message: "Payment not found." });
      return json(200, {
        paid: s.payment_status === "paid",
        masterclass: findMasterclass(s.metadata?.masterclass_id)?.title ?? null,
        email: s.customer_details?.email ?? null,
        amount: s.amount_total ?? null,
        currency: s.currency?.toUpperCase() ?? null,
      });
    }

    if (q.provider === "paystack" && q.reference && /^[A-Za-z0-9_.=-]+$/.test(q.reference)) {
      const secret = process.env.PAYSTACK_SECRET_KEY;
      if (!secret) return json(503, { message: "Naira payments are not set up." });
      const response = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(q.reference)}`, {
        headers: { Authorization: `Bearer ${secret}` },
      });
      const p = (await response.json()) as {
        data?: { status?: string; amount?: number; currency?: string; customer?: { email?: string }; metadata?: { masterclass_id?: string } };
      };
      if (!response.ok || !p.data) return json(404, { paid: false, message: "Payment not found." });
      return json(200, {
        paid: p.data.status === "success",
        masterclass: findMasterclass(p.data.metadata?.masterclass_id)?.title ?? null,
        email: p.data.customer?.email ?? null,
        amount: p.data.amount ?? null,
        currency: p.data.currency ?? null,
      });
    }

    return json(400, { paid: false, message: "Missing payment reference." });
  } catch (err) {
    console.error("Payment verification failed", err);
    return json(502, { paid: false, message: "We could not confirm the payment right now." });
  }
};
