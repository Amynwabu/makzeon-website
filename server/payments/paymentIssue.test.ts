import { eq } from "drizzle-orm";
import { afterAll, describe, expect, it, vi } from "vitest";

vi.mock("../email/transactional", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../email/transactional")>();
  return { ...actual, sendPaymentIssueEmail: vi.fn(async () => true) };
});
vi.mock("../_core/notification", () => ({ notifyOwner: vi.fn(async () => true) }));

import { masterclassBookings } from "../../drizzle/schema";
import { getDb } from "../db";
import { sendPaymentIssueEmail } from "../email/transactional";
import { findMasterclass } from "../../client/src/lib/makzeon/masterclasses";
import { createPendingBooking, markBookingPaid } from "./masterclassBookings";
import { handler, maskEmail } from "../../netlify/functions/masterclass-payment-issue";

const hasTestDatabase = process.env.RUN_DATABASE_INTEGRATION_TESTS === "true" && Boolean(process.env.DATABASE_URL);
const created: string[] = [];
const post = (body: unknown, ip = "9.9.9.9") => handler({ httpMethod: "POST", body: JSON.stringify(body), headers: { "x-forwarded-for": ip } });

describe("maskEmail", () => {
  it("shows the first letter and the domain only", () => {
    expect(maskEmail("amaka@example.com")).toBe("a****@example.com");
    expect(maskEmail("ab@x.com")).toBe("a**@x.com");
  });
});

describe.skipIf(!hasTestDatabase)("payment not completed follow-up (database)", () => {
  afterAll(async () => {
    const db = await getDb();
    for (const reference of created) await db!.delete(masterclassBookings).where(eq(masterclassBookings.reference, reference));
  });

  it("keeps the registration, marks it cancelled, and emails the customer automatically once", async () => {
    const masterclass = findMasterclass("idea-to-income")!;
    const booking = await createPendingBooking({ masterclass, name: "Ada Obi", email: "ada.issue@example.com", seats: 2, provider: "stripe" });
    created.push(booking.reference);

    const view = await handler({ httpMethod: "GET", body: null, queryStringParameters: { reference: booking.reference } });
    expect(JSON.parse(view.body)).toMatchObject({ masterclass: "From Idea to Income", email: "a******@example.com", status: "pending" });

    const first = await post({ reference: booking.reference, reason: "cancelled" }, "1.1.1.1");
    expect(first.statusCode).toBe(200);
    expect(JSON.parse(first.body).sent).toBe(true);
    expect(sendPaymentIssueEmail).toHaveBeenCalledWith(expect.objectContaining({ to: "ada.issue@example.com", name: "Ada Obi", seats: 2, amount: 20000, currency: "GBP", masterclassId: "idea-to-income" }));
    const [row] = await (await getDb())!.select().from(masterclassBookings).where(eq(masterclassBookings.reference, booking.reference));
    expect(row.status).toBe("cancelled");

    // Coming back to the page again doesn't send a second email…
    const again = await post({ reference: booking.reference, reason: "cancelled" }, "1.1.1.2");
    expect(JSON.parse(again.body)).toMatchObject({ already: true });
    expect(sendPaymentIssueEmail).toHaveBeenCalledTimes(1);
    // …but "send again" does, once per 10 minutes.
    const resend = await post({ reference: booking.reference, reason: "cancelled", resend: true }, "1.1.1.4");
    expect(JSON.parse(resend.body).sent).toBe(true);
    expect(sendPaymentIssueEmail).toHaveBeenCalledTimes(2);
    const tooSoon = await post({ reference: booking.reference, reason: "cancelled", resend: true }, "1.1.1.5");
    expect(tooSoon.statusCode).toBe(429);
    expect(sendPaymentIssueEmail).toHaveBeenCalledTimes(2);
  });

  it("does nothing for a booking that has been paid", async () => {
    const masterclass = findMasterclass("ai-made-simple")!;
    const booking = await createPendingBooking({ masterclass, name: "Paid Person", email: "paid.issue@example.com", seats: 1, provider: "stripe" });
    created.push(booking.reference);
    await markBookingPaid({ reference: booking.reference, provider: "stripe", amount: booking.amount, currency: "GBP" });
    vi.mocked(sendPaymentIssueEmail).mockClear();
    const res = await post({ reference: booking.reference, reason: "failed" }, "1.1.1.3");
    expect(JSON.parse(res.body).sent).toBe(false);
    expect(sendPaymentIssueEmail).not.toHaveBeenCalled();
  });

  it("rejects made-up references", async () => {
    expect((await post({ reference: "drop table" })).statusCode).toBe(400);
    expect((await post({ reference: "MZAAAAAAAA" })).statusCode).toBe(404);
  });
});

describe.skipIf(!hasTestDatabase)("automatic email when a payment fails (database)", () => {
  it("is sent once when a webhook or checkout error marks the booking failed, never for bank transfers", async () => {
    const { failBookingAndNotify } = await import("./paymentIssue");
    const masterclass = findMasterclass("ai-masterclass-2027")!;
    const card = await createPendingBooking({ masterclass, name: "Auto Fail", email: "auto.fail@example.com", seats: 1, provider: "paystack" });
    const transfer = await createPendingBooking({ masterclass, name: "Auto Transfer", email: "auto.transfer@example.com", seats: 1, provider: "bank_transfer", currency: "GBP" });
    created.push(card.reference, transfer.reference);
    vi.mocked(sendPaymentIssueEmail).mockClear();
    expect(await failBookingAndNotify(card.reference, "failed", "failed")).toEqual({ changed: true, sent: true });
    expect(await failBookingAndNotify(card.reference, "failed", "failed")).toEqual({ changed: false, sent: false });
    expect(await failBookingAndNotify(transfer.reference, "failed", "failed")).toEqual({ changed: false, sent: false });
    expect(sendPaymentIssueEmail).toHaveBeenCalledTimes(1);
    expect(sendPaymentIssueEmail).toHaveBeenCalledWith(expect.objectContaining({ to: "auto.fail@example.com", amount: 10000000, currency: "NGN" }));
    const [row] = await (await getDb())!.select().from(masterclassBookings).where(eq(masterclassBookings.reference, transfer.reference));
    expect(row.status).toBe("pending");
  });
});
