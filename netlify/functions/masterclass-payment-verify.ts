import { json, stripeSecret, stripeIsTest, type NetlifyEvent } from "../lib/payments";
import { findBooking, markBookingPaid } from "../../server/payments/masterclassBookings";
import { capturePaypalOrder, isPaypalConfigured } from "../../server/payments/paypal";
import { findMasterclass } from "../../client/src/lib/makzeon/masterclasses";

/**
 * Called by the success page. Asks Stripe or Paystack whether the payment really went
 * through and, if so, confirms the booking (idempotent; the webhook may have done it already).
 */
export const handler = async (event: NetlifyEvent) => {
  if (event.httpMethod !== "GET") return json(405, { message: "Method not allowed" });
  const q = event.queryStringParameters || {};

  try {
    if (q.provider === "stripe" && q.session_id && /^cs_[A-Za-z0-9_]+$/.test(q.session_id)) {
      const secret = stripeSecret();
      if (!secret) return json(503, { message: "Card payments are not set up." });
      const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${q.session_id}`, {
        headers: { Authorization: `Bearer ${secret}` },
      });
      const s = (await response.json()) as {
        payment_status?: string;
        livemode?: boolean;
        amount_total?: number;
        currency?: string;
        payment_intent?: string | null;
        customer_details?: { email?: string };
        metadata?: Record<string, string>;
      };
      if (!response.ok || s.livemode !== !stripeIsTest(secret)) return json(404, { paid: false, message: "Payment not found." });
      const reference = s.metadata?.booking_reference;
      const paid = s.payment_status === "paid";
      const result =
        paid && reference && typeof s.amount_total === "number" && s.currency
          ? await markBookingPaid({ reference, provider: "stripe", amount: s.amount_total, currency: s.currency, providerPaymentId: s.payment_intent })
          : null;
      return json(200, {
        paid: Boolean(result && (result.status === "paid" || result.status === "already_paid")),
        reference: reference ?? null,
        masterclass: findMasterclass(s.metadata?.masterclass_id ?? "")?.title ?? null,
        email: s.customer_details?.email ?? null,
        amount: s.amount_total ?? null,
        currency: s.currency?.toUpperCase() ?? null,
      });
    }

    if (q.provider === "paystack" && (q.reference || q.trxref)) {
      const reference = (q.reference || q.trxref)!;
      if (!/^[A-Za-z0-9_.=-]{1,100}$/.test(reference)) return json(400, { paid: false, message: "Invalid reference." });
      const secret = process.env.PAYSTACK_SECRET_KEY;
      if (!secret) return json(503, { message: "Naira payments are not set up." });
      const response = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
        headers: { Authorization: `Bearer ${secret}` },
      });
      const p = (await response.json()) as {
        data?: { id?: number; status?: string; amount?: number; currency?: string; customer?: { email?: string }; metadata?: { masterclass_id?: string } };
      };
      if (!response.ok || !p.data) return json(404, { paid: false, message: "Payment not found." });
      const paid = p.data.status === "success";
      const result =
        paid && typeof p.data.amount === "number" && p.data.currency
          ? await markBookingPaid({ reference, provider: "paystack", amount: p.data.amount, currency: p.data.currency, providerPaymentId: p.data.id ? String(p.data.id) : null })
          : null;
      return json(200, {
        paid: Boolean(result && (result.status === "paid" || result.status === "already_paid")),
        reference,
        masterclass: findMasterclass(p.data.metadata?.masterclass_id ?? "")?.title ?? null,
        email: p.data.customer?.email ?? null,
        amount: p.data.amount ?? null,
        currency: p.data.currency ?? null,
      });
    }

    // PayPal sends the customer back with ?token=<order ID>; capturing takes the money.
    if (q.provider === "paypal" && q.token) {
      if (!/^[A-Z0-9]{5,40}$/.test(q.token)) return json(400, { paid: false, message: "Invalid PayPal reference." });
      if (!isPaypalConfigured()) return json(503, { message: "PayPal is not set up." });
      const result = await capturePaypalOrder(q.token);
      const outcome =
        result.completed && result.reference && result.amount != null && result.currency
          ? await markBookingPaid({ reference: result.reference, provider: "paypal", amount: result.amount, currency: result.currency, providerPaymentId: result.captureId })
          : null;
      const booking = result.reference ? await findBooking(result.reference) : null;
      return json(200, {
        paid: Boolean(outcome && (outcome.status === "paid" || outcome.status === "already_paid")),
        reference: result.reference,
        masterclass: booking?.masterclassTitle ?? null,
        email: booking?.email ?? null,
        amount: result.amount,
        currency: result.currency,
      });
    }

    return json(400, { paid: false, message: "Missing payment reference." });
  } catch (err) {
    console.error("Payment verification failed", err);
    return json(502, { paid: false, message: "We could not confirm the payment right now." });
  }
};
