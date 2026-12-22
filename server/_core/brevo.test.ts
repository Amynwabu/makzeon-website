import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { sendBrevoEmail } from "./brevo";

describe("Brevo email sender", () => {
  const saved = { ...process.env };
  let calls: { url: string; init: RequestInit }[] = [];

  beforeEach(() => {
    calls = [];
    process.env.BREVO_API_KEY = "test-key";
    process.env.EMAIL_FROM_ADDRESS = "info@makzeon.com";
    process.env.EMAIL_FROM_NAME = "MakZeon";
    process.env.EMAIL_REPLY_TO = "enquiries@makzeon.com";
    vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
      calls.push({ url, init });
      return new Response(JSON.stringify({ messageId: "<abc@brevo>" }), { status: 201 });
    });
  });
  afterEach(() => {
    process.env = { ...saved };
    vi.unstubAllGlobals();
  });

  it("posts a transactional email with sender, reply-to and attachment", async () => {
    const id = await sendBrevoEmail({
      to: "learner@example.com",
      subject: "Welcome",
      html: "<p>Hi</p>",
      text: "Hi",
      attachments: [{ name: "event.ics", content: "QkVHSU4=" }],
    });
    expect(id).toBe("<abc@brevo>");
    expect(calls[0].url).toBe("https://api.brevo.com/v3/smtp/email");
    const headers = calls[0].init.headers as Record<string, string>;
    expect(headers["api-key"]).toBe("test-key");
    const body = JSON.parse(String(calls[0].init.body));
    expect(body.sender).toEqual({ email: "info@makzeon.com", name: "MakZeon" });
    expect(body.replyTo).toEqual({ email: "enquiries@makzeon.com" });
    expect(body.to).toEqual([{ email: "learner@example.com" }]);
    expect(body.attachment).toEqual([{ name: "event.ics", content: "QkVHSU4=" }]);
  });

  it("throws a clear error when Brevo rejects the email", async () => {
    vi.stubGlobal("fetch", async () => new Response(JSON.stringify({ message: "sender not verified" }), { status: 400 }));
    await expect(sendBrevoEmail({ to: "a@example.com", subject: "x", text: "y" })).rejects.toThrow("sender not verified");
  });

  it("refuses to send when Brevo is not configured", async () => {
    delete process.env.BREVO_API_KEY;
    await expect(sendBrevoEmail({ to: "a@example.com", subject: "x", text: "y" })).rejects.toThrow("Brevo is not configured");
  });
});
