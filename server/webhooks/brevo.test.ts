import { describe, expect, it } from "vitest";
import { mapBrevoEvent } from "./brevo";

describe("Brevo webhook mapping", () => {
  it("maps Brevo events onto the stored email event types", () => {
    const row = mapBrevoEvent({ event: "hard_bounce", email: "a@example.com", "message-id": "<m1@brevo>", ts_event: 1_700_000_000, reason: "mailbox full", tags: ["masterclass"] });
    expect(row).toMatchObject({ eventType: "bounce", email: "a@example.com", messageId: "<m1@brevo>", reason: "mailbox full", templateType: "masterclass" });
    expect(row?.timestamp.toISOString()).toBe(new Date(1_700_000_000_000).toISOString());
    expect(mapBrevoEvent({ event: "click", email: "a@example.com", link: "https://makzeon.com" })?.url).toBe("https://makzeon.com");
    expect(mapBrevoEvent({ event: "unique_opened", email: "a@example.com" })?.eventType).toBe("open");
  });

  it("ignores unknown events and events without an email address", () => {
    expect(mapBrevoEvent({ event: "something_new", email: "a@example.com" })).toBeNull();
    expect(mapBrevoEvent({ event: "delivered" })).toBeNull();
  });
});
