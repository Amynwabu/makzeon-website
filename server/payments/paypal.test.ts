import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { capturePaypalOrder, createPaypalOrder, fromPaypalValue, paypalBase, toPaypalValue } from "./paypal";

describe("PayPal amounts", () => {
  it("converts between pence and PayPal's decimal strings", () => {
    expect(toPaypalValue(10000)).toBe("100.00");
    expect(toPaypalValue(5050)).toBe("50.50");
    expect(fromPaypalValue("100.00")).toBe(10000);
    expect(fromPaypalValue("0.29")).toBe(29);
  });
  it("uses the sandbox unless PAYPAL_ENV is live", () => {
    delete process.env.PAYPAL_ENV;
    expect(paypalBase()).toBe("https://api-m.sandbox.paypal.com");
    process.env.PAYPAL_ENV = "live";
    expect(paypalBase()).toBe("https://api-m.paypal.com");
    delete process.env.PAYPAL_ENV;
  });
});

describe("PayPal orders", () => {
  const calls: Array<{ url: string; init: RequestInit }> = [];
  let captureResponse: { status: number; body: unknown } = { status: 201, body: {} };
  beforeEach(() => {
    calls.length = 0;
    process.env.PAYPAL_CLIENT_ID = "id";
    process.env.PAYPAL_CLIENT_SECRET = "secret";
    vi.stubGlobal("fetch", vi.fn(async (url: string, init: RequestInit = {}) => {
      calls.push({ url, init });
      if (url.endsWith("/v1/oauth2/token")) return new Response(JSON.stringify({ access_token: "tok" }), { status: 200 });
      if (url.endsWith("/v2/checkout/orders")) {
        return new Response(JSON.stringify({ id: "ORDER123", status: "PAYER_ACTION_REQUIRED", links: [{ rel: "payer-action", href: "https://www.sandbox.paypal.com/checkoutnow?token=ORDER123" }] }), { status: 200 });
      }
      if (url.endsWith("/capture")) return new Response(JSON.stringify(captureResponse.body), { status: captureResponse.status });
      return new Response(JSON.stringify({ status: "COMPLETED", purchase_units: [{ custom_id: "mz_ref", payments: { captures: [{ id: "CAP1", status: "COMPLETED", amount: { value: "200.00", currency_code: "GBP" } }] } }] }), { status: 200 });
    }));
  });
  afterEach(() => vi.unstubAllGlobals());

  it("creates a GBP order for the server price with the booking reference", async () => {
    const order = await createPaypalOrder({ reference: "mz_ref", title: "From Idea to Income", unitMinor: 10000, seats: 2, returnUrl: "https://makzeon.com/pay/success?provider=paypal", cancelUrl: "https://makzeon.com/pay?cancelled=1" });
    expect(order).toEqual({ orderId: "ORDER123", approveUrl: "https://www.sandbox.paypal.com/checkoutnow?token=ORDER123" });
    const body = JSON.parse(String(calls[1].init.body));
    expect(body.purchase_units[0].amount).toEqual({ currency_code: "GBP", value: "200.00", breakdown: { item_total: { currency_code: "GBP", value: "200.00" } } });
    expect(body.purchase_units[0].custom_id).toBe("mz_ref");
    expect(body.purchase_units[0].items[0]).toMatchObject({ quantity: "2", unit_amount: { currency_code: "GBP", value: "100.00" } });
    expect(new Headers(calls[1].init.headers).get("PayPal-Request-Id")).toBe("mz_ref");
  });

  it("reads back the amount and reference after capture", async () => {
    captureResponse = { status: 201, body: { status: "COMPLETED", purchase_units: [{ reference_id: "mz_ref", payments: { captures: [{ id: "CAP1", status: "COMPLETED", amount: { value: "200.00", currency_code: "GBP" } }] } }] } };
    expect(await capturePaypalOrder("ORDER123")).toEqual({ completed: true, reference: "mz_ref", amount: 20000, currency: "GBP", captureId: "CAP1" });
  });

  it("treats an order that was already captured as paid, without capturing twice", async () => {
    captureResponse = { status: 422, body: { details: [{ issue: "ORDER_ALREADY_CAPTURED" }] } };
    const result = await capturePaypalOrder("ORDER123");
    expect(result.completed).toBe(true);
    expect(calls.filter((c) => c.url.endsWith("/capture"))).toHaveLength(1);
  });

  it("reports an unapproved order as not completed", async () => {
    captureResponse = { status: 422, body: { details: [{ issue: "ORDER_NOT_APPROVED" }] } };
    const result = await capturePaypalOrder("ORDER123");
    expect(result.completed).toBe(false);
  });
});
