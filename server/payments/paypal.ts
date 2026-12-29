/**
 * PayPal Orders API (v2), used for masterclass payments in pounds.
 *
 * Settings (Netlify environment variables):
 *   PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET  from developer.paypal.com → Apps & Credentials
 *   PAYPAL_ENV                              "live" for real payments; anything else uses the sandbox
 */
const TIMEOUT_MS = 15000;

export function isPaypalConfigured() {
  return Boolean(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET);
}

export function paypalBase() {
  if (process.env.PAYPAL_API_BASE) return process.env.PAYPAL_API_BASE.replace(/\/$/, ""); // local testing only
  return process.env.PAYPAL_ENV === "live" ? "https://api-m.paypal.com" : "https://api-m.sandbox.paypal.com";
}

/** 10000 pence → "100.00" */
export function toPaypalValue(minor: number) {
  return (minor / 100).toFixed(2);
}

/** "100.00" → 10000 pence */
export function fromPaypalValue(value: string) {
  return Math.round(Number.parseFloat(value) * 100);
}

async function paypalFetch(path: string, init: RequestInit = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(`${paypalBase()}${path}`, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function accessToken() {
  const basic = Buffer.from(`${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`).toString("base64");
  const response = await paypalFetch("/v1/oauth2/token", {
    method: "POST",
    headers: { Authorization: `Basic ${basic}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=client_credentials",
  });
  const data = (await response.json()) as { access_token?: string; error_description?: string };
  if (!response.ok || !data.access_token) throw new Error(`PayPal sign-in failed: ${data.error_description || response.status}`);
  return data.access_token;
}

type PaypalOrder = {
  id?: string;
  status?: string;
  links?: Array<{ rel: string; href: string }>;
  purchase_units?: Array<{
    reference_id?: string;
    custom_id?: string;
    payments?: { captures?: Array<{ id?: string; status?: string; amount?: { value: string; currency_code: string } }> };
  }>;
  details?: Array<{ issue?: string; description?: string }>;
  message?: string;
};

export async function createPaypalOrder(input: {
  reference: string;
  title: string;
  unitMinor: number;
  seats: number;
  returnUrl: string;
  cancelUrl: string;
}) {
  const token = await accessToken();
  const total = toPaypalValue(input.unitMinor * input.seats);
  const response = await paypalFetch("/v2/checkout/orders", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "PayPal-Request-Id": input.reference },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          reference_id: input.reference,
          custom_id: input.reference,
          invoice_id: input.reference,
          description: `MakZeon Masterclass: ${input.title}`.slice(0, 127),
          amount: {
            currency_code: "GBP",
            value: total,
            breakdown: { item_total: { currency_code: "GBP", value: total } },
          },
          items: [
            {
              name: `MakZeon Masterclass: ${input.title}`.slice(0, 127),
              quantity: String(input.seats),
              unit_amount: { currency_code: "GBP", value: toPaypalValue(input.unitMinor) },
              category: "DIGITAL_GOODS",
            },
          ],
        },
      ],
      payment_source: {
        paypal: {
          experience_context: {
            brand_name: "MakZeon",
            user_action: "PAY_NOW",
            shipping_preference: "NO_SHIPPING",
            return_url: input.returnUrl,
            cancel_url: input.cancelUrl,
          },
        },
      },
    }),
  });
  const order = (await response.json()) as PaypalOrder;
  const approve = order.links?.find((l) => l.rel === "payer-action" || l.rel === "approve")?.href;
  if (!response.ok || !order.id || !approve) {
    throw new Error(order.details?.[0]?.description || order.message || `PayPal responded ${response.status}`);
  }
  return { orderId: order.id, approveUrl: approve };
}

/**
 * Captures an approved order (idempotent: PayPal-Request-Id is the order ID) and returns the
 * captured amount and our booking reference. An order that is already captured is read back.
 */
export async function capturePaypalOrder(orderId: string) {
  const token = await accessToken();
  const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
  let response = await paypalFetch(`/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
    method: "POST",
    headers: { ...headers, "PayPal-Request-Id": `capture-${orderId}` },
  });
  let order = (await response.json()) as PaypalOrder;
  if (!response.ok && order.details?.some((d) => d.issue === "ORDER_ALREADY_CAPTURED")) {
    response = await paypalFetch(`/v2/checkout/orders/${encodeURIComponent(orderId)}`, { headers });
    order = (await response.json()) as PaypalOrder;
  }
  const unit = order.purchase_units?.[0];
  const capture = unit?.payments?.captures?.find((c) => c.status === "COMPLETED") ?? unit?.payments?.captures?.[0];
  return {
    completed: order.status === "COMPLETED" && capture?.status === "COMPLETED",
    reference: unit?.custom_id || unit?.reference_id || null,
    amount: capture?.amount ? fromPaypalValue(capture.amount.value) : null,
    currency: capture?.amount?.currency_code ?? null,
    captureId: capture?.id ?? null,
  };
}
