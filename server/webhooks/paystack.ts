import { createHmac, timingSafeEqual } from "node:crypto";
import type { Request, Response } from "express";
import { markBookingPaid } from "../payments/masterclassBookings";
import { failBookingAndNotify } from "../payments/paymentIssue";

/** Paystack signs the raw request body with HMAC-SHA512 using the secret key. */
export function verifyPaystackSignature(rawBody: Buffer | string, signature: string | undefined, secret: string) {
  if (!signature || !secret) return false;
  const expected = createHmac("sha512", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(signature, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

type PaystackEvent = {
  event?: string;
  data?: { id?: number; reference?: string; status?: string; amount?: number; currency?: string };
};

export async function handlePaystackWebhook(req: Request, res: Response) {
  const secret = process.env.PAYSTACK_SECRET_KEY ?? "";
  if (!secret) return res.status(503).send("Paystack webhook is not configured");
  const raw: Buffer = Buffer.isBuffer(req.body) ? req.body : Buffer.from(typeof req.body === "string" ? req.body : "");
  const signature = req.headers["x-paystack-signature"];
  if (!verifyPaystackSignature(raw, typeof signature === "string" ? signature : undefined, secret)) {
    return res.status(401).send("Invalid signature");
  }

  let event: PaystackEvent;
  try {
    event = JSON.parse(raw.toString("utf8"));
  } catch {
    return res.status(400).send("Invalid JSON");
  }

  const reference = event.data?.reference;
  try {
    if (reference && event.event === "charge.success" && event.data?.status === "success") {
      if (typeof event.data.amount === "number" && event.data.currency) {
        await markBookingPaid({
          reference,
          provider: "paystack",
          amount: event.data.amount,
          currency: event.data.currency,
          providerPaymentId: event.data.id ? String(event.data.id) : null,
        });
      }
    } else if (reference && event.event === "charge.failed") {
      await failBookingAndNotify(reference, "failed", "failed");
    }
    return res.json({ received: true });
  } catch (error) {
    console.error("[Paystack webhook] Processing failed", error);
    return res.status(500).send("Webhook processing failed");
  }
}
