import { describe, it, expect } from "vitest";
import { validateSendGridConfig } from "./emailService";

const hasBrevo =
  process.env.RUN_BREVO_INTEGRATION_TESTS === "true" && Boolean(process.env.BREVO_API_KEY);

describe.skipIf(!hasBrevo)("Brevo email configuration integration", () => {
  it("accepts the configured Brevo API key", async () => {
    const result = await validateSendGridConfig();
    expect(result.valid).toBe(true);
  });
});
