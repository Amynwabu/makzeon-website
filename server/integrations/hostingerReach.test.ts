import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetReachCache, splitName, syncReachContact, toE164 } from "./hostingerReach";

describe("phone numbers for WhatsApp", () => {
  it("accepts international numbers and normalises them to E.164", () => {
    expect(toE164("+44 7700 900123")).toBe("+447700900123");
    expect(toE164("+234 (803) 123-4567")).toBe("+2348031234567");
    expect(toE164("00447700900123")).toBe("+447700900123");
  });
  it("refuses numbers without a country code rather than guessing", () => {
    expect(toE164("07700 900123")).toBeNull();
    expect(toE164("hello")).toBeNull();
    expect(toE164("")).toBeNull();
  });
  it("splits a full name into first name and surname", () => {
    expect(splitName("Ada Lovelace King")).toEqual({ name: "Ada", surname: "Lovelace King" });
    expect(splitName("Ada")).toEqual({ name: "Ada", surname: null });
  });
});

describe("Hostinger Reach contact sync", () => {
  const calls: Array<{ url: string; body: any; auth: string | null }> = [];
  beforeEach(() => {
    calls.length = 0;
    resetReachCache();
    process.env.HOSTINGER_API_TOKEN = "test-token";
    process.env.HOSTINGER_REACH_PROFILE_UUID = "profile-1";
    vi.stubGlobal("fetch", vi.fn(async (url: string, init: RequestInit) => {
      const body = JSON.parse(String(init.body));
      calls.push({ url, body, auth: new Headers(init.headers).get("Authorization") });
      if (url.endsWith("/tags")) return new Response(JSON.stringify(body.names.map((name: string, i: number) => ({ uuid: `tag-${i}-${name}`, name }))), { status: 200 });
      return new Response(JSON.stringify({ uuid: "contact-1" }), { status: 200 });
    }));
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    delete process.env.HOSTINGER_API_TOKEN;
    delete process.env.HOSTINGER_REACH_PROFILE_UUID;
  });

  it("creates tags, then the contact with email, WhatsApp number and tags", async () => {
    const ok = await syncReachContact({ email: "Ada@Example.com", phone: "+44 7700 900123", name: "Ada Lovelace", tags: ["Newsletter", "WhatsApp"] });
    expect(ok).toBe(true);
    expect(calls[0].url).toBe("https://developers.hostinger.com/api/reach/v1/profiles/profile-1/tags");
    expect(calls[1].url).toBe("https://developers.hostinger.com/api/reach/v1/profiles/profile-1/contacts");
    expect(calls[1].auth).toBe("Bearer test-token");
    expect(calls[1].body).toEqual({ email: "ada@example.com", phone: "+447700900123", name: "Ada", surname: "Lovelace", tag_uuids: ["tag-0-Newsletter", "tag-1-WhatsApp"] });
  });

  it("reuses tag IDs it has already looked up", async () => {
    await syncReachContact({ email: "a@example.com", tags: ["Newsletter"] });
    await syncReachContact({ email: "b@example.com", tags: ["Newsletter"] });
    expect(calls.filter(c => c.url.endsWith("/tags"))).toHaveLength(1);
  });

  it("does nothing when Reach isn't configured or there is no email or valid phone", async () => {
    delete process.env.HOSTINGER_API_TOKEN;
    expect(await syncReachContact({ email: "a@example.com" })).toBe(false);
    process.env.HOSTINGER_API_TOKEN = "test-token";
    expect(await syncReachContact({ phone: "0770" })).toBe(false);
    expect(calls).toHaveLength(0);
  });

  it("never throws when Reach is down", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("down", { status: 500 })));
    await expect(syncReachContact({ email: "a@example.com", tags: ["Newsletter"] })).resolves.toBe(false);
  });
});
