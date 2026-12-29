import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { verifyPaystackSignature } from "./paystack";

const secret = "sk_test_example";
const body = JSON.stringify({ event: "charge.success", data: { reference: "mz_1", amount: 7500000, currency: "NGN" } });
const sign = (raw: string, key = secret) => createHmac("sha512", key).update(raw).digest("hex");

describe("Paystack webhook signature", () => {
  it("accepts a body signed with the secret key", () => {
    expect(verifyPaystackSignature(Buffer.from(body), sign(body), secret)).toBe(true);
  });

  it("rejects a tampered body, a wrong key or a missing signature", () => {
    expect(verifyPaystackSignature(Buffer.from(body.replace("7500000", "100")), sign(body), secret)).toBe(false);
    expect(verifyPaystackSignature(Buffer.from(body), sign(body, "sk_test_other"), secret)).toBe(false);
    expect(verifyPaystackSignature(Buffer.from(body), undefined, secret)).toBe(false);
    expect(verifyPaystackSignature(Buffer.from(body), sign(body), "")).toBe(false);
  });
});
