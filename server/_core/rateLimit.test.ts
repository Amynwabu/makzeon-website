import { afterEach, describe, expect, it } from "vitest";
import { clientIp, hit, resetRateLimits } from "./rateLimit";

afterEach(() => resetRateLimits());

describe("rate limiter", () => {
  it("allows requests up to the limit, then asks the client to wait", () => {
    const rule = { limit: 3, windowMs: 60_000 };
    expect(hit("form", "1.1.1.1", rule)).toBe(0);
    expect(hit("form", "1.1.1.1", rule)).toBe(0);
    expect(hit("form", "1.1.1.1", rule)).toBe(0);
    const wait = hit("form", "1.1.1.1", rule);
    expect(wait).toBeGreaterThan(0);
    expect(wait).toBeLessThanOrEqual(60);
  });

  it("counts each client and each bucket separately", () => {
    const rule = { limit: 1, windowMs: 60_000 };
    expect(hit("form", "a", rule)).toBe(0);
    expect(hit("form", "b", rule)).toBe(0);
    expect(hit("newsletter", "a", rule)).toBe(0);
    expect(hit("form", "a", rule)).toBeGreaterThan(0);
  });

  it("reads the visitor IP from Netlify, then the forwarded-for chain", () => {
    expect(clientIp({ "x-nf-client-connection-ip": "9.9.9.9", "x-forwarded-for": "1.2.3.4" })).toBe("9.9.9.9");
    expect(clientIp({ "x-forwarded-for": "1.2.3.4, 10.0.0.1" })).toBe("1.2.3.4");
    expect(clientIp({}, "fallback")).toBe("fallback");
  });
});
