import { describe, expect, it } from "vitest";
import { formatMoney, renderTransactional } from "./transactional";

describe("transactional email rendering", () => {
  it("escapes customer-supplied text in the HTML", () => {
    const { html, text } = renderTransactional({
      to: "a@example.com",
      subject: "Test",
      heading: "Hello <script>alert(1)</script>",
      paragraphs: ["Tom & Jerry"],
      details: [["Name", '"Quoted"']],
      cta: { label: "Open", url: "https://makzeon.com/dashboard" },
    });
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
    expect(html).toContain("Tom &amp; Jerry");
    expect(html).toContain("&quot;Quoted&quot;");
    expect(text).toContain("Open: https://makzeon.com/dashboard");
  });

  it("formats minor units as currency", () => {
    expect(formatMoney(4900, "gbp")).toBe("£49.00");
    expect(formatMoney(7500000, "NGN")).toMatch(/75,000/);
  });
});
