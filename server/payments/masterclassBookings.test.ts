import { eq } from "drizzle-orm";
import { afterAll, describe, expect, it, vi } from "vitest";

vi.mock("../email/transactional", async importOriginal => {
  const actual = await importOriginal<typeof import("../email/transactional")>();
  return { ...actual, sendTransactional: vi.fn(async () => true) };
});

import { masterclassBookings } from "../../drizzle/schema";
import { getDb } from "../db";
import { sendTransactional } from "../email/transactional";
import { findMasterclass } from "../../client/src/lib/makzeon/masterclasses";
import { createPendingBooking, markBookingFailed, markBookingPaid } from "./masterclassBookings";

const hasTestDatabase = process.env.RUN_DATABASE_INTEGRATION_TESTS === "true" && Boolean(process.env.DATABASE_URL);
const created: string[] = [];

describe.skipIf(!hasTestDatabase)("masterclass bookings (database)", () => {
  afterAll(async () => {
    const db = await getDb();
    for (const reference of created) await db!.delete(masterclassBookings).where(eq(masterclassBookings.reference, reference));
  });

  it("records a pending booking at the server-side price", async () => {
    const masterclass = findMasterclass("ai-made-simple")!;
    const booking = await createPendingBooking({ masterclass, name: "Test Buyer", email: "Buyer@Example.com", seats: 2, provider: "stripe" });
    created.push(booking.reference);
    expect(booking.amount).toBe(masterclass.priceGbp * 2);
    expect(booking.currency).toBe("GBP");
    const [row] = await (await getDb())!.select().from(masterclassBookings).where(eq(masterclassBookings.reference, booking.reference));
    expect(row).toMatchObject({ status: "pending", email: "buyer@example.com", seats: 2, provider: "stripe" });
  });

  it("marks a booking paid once and sends exactly one confirmation email", async () => {
    const masterclass = findMasterclass("ai-made-simple")!;
    const booking = await createPendingBooking({ masterclass, name: "Paid Buyer", email: "paid@example.com", seats: 1, provider: "paystack" });
    created.push(booking.reference);
    vi.mocked(sendTransactional).mockClear();

    const first = await markBookingPaid({ reference: booking.reference, provider: "paystack", amount: booking.amount, currency: "NGN", providerPaymentId: "123" });
    const second = await markBookingPaid({ reference: booking.reference, provider: "paystack", amount: booking.amount, currency: "NGN", providerPaymentId: "123" });

    expect(first.status).toBe("paid");
    expect(second.status).toBe("already_paid");
    expect(sendTransactional).toHaveBeenCalledTimes(1);
    const [row] = await (await getDb())!.select().from(masterclassBookings).where(eq(masterclassBookings.reference, booking.reference));
    expect(row.status).toBe("paid");
    expect(row.paidAt).not.toBeNull();
    expect(row.confirmationEmailSentAt).not.toBeNull();
  });

  it("refuses to confirm when the amount, currency or provider does not match", async () => {
    const masterclass = findMasterclass("ai-made-simple")!;
    const booking = await createPendingBooking({ masterclass, name: "Mismatch", email: "mm@example.com", seats: 1, provider: "stripe" });
    created.push(booking.reference);
    expect((await markBookingPaid({ reference: booking.reference, provider: "stripe", amount: 1, currency: "GBP" })).status).toBe("mismatch");
    expect((await markBookingPaid({ reference: booking.reference, provider: "stripe", amount: booking.amount, currency: "USD" })).status).toBe("mismatch");
    expect((await markBookingPaid({ reference: booking.reference, provider: "paystack", amount: booking.amount, currency: "GBP" })).status).toBe("not_found");
    const [row] = await (await getDb())!.select().from(masterclassBookings).where(eq(masterclassBookings.reference, booking.reference));
    expect(row.status).toBe("pending");
  });

  it("cancels only pending bookings", async () => {
    const masterclass = findMasterclass("ai-made-simple")!;
    const booking = await createPendingBooking({ masterclass, name: "Cancel", email: "c@example.com", seats: 1, provider: "stripe" });
    created.push(booking.reference);
    await markBookingFailed(booking.reference, "cancelled");
    await markBookingPaid({ reference: booking.reference, provider: "stripe", amount: booking.amount, currency: "GBP" });
    const [row] = await (await getDb())!.select().from(masterclassBookings).where(eq(masterclassBookings.reference, booking.reference));
    // A late payment after cancellation is still recorded as paid, because money was taken.
    expect(row.status).toBe("paid");
  });
});

describe.skipIf(!hasTestDatabase)("bank transfer bookings (database)", () => {
  it("uses a short reference, the chosen currency, and records the customer's 'I've paid' once", async () => {
    const { markTransferReported } = await import("./masterclassBookings");
    const masterclass = findMasterclass("idea-to-income")!;
    const booking = await createPendingBooking({ masterclass, name: "Transfer Tester", email: "transfer@example.com", seats: 1, provider: "bank_transfer", currency: "NGN" });
    created.push(booking.reference);
    expect(booking.reference).toMatch(/^MZ[A-Z2-9]{8}$/);
    expect(booking.currency).toBe("NGN");
    expect(booking.amount).toBe(masterclass.priceNgn);
    expect(await markTransferReported(booking.reference)).toBe(true);
    expect(await markTransferReported(booking.reference)).toBe(false);
    vi.mocked(sendTransactional).mockClear();
    const paid = await markBookingPaid({ reference: booking.reference, provider: "bank_transfer", amount: booking.amount, currency: "NGN", providerPaymentId: "manual" });
    expect(paid.status).toBe("paid");
    expect(sendTransactional).toHaveBeenCalledTimes(1);
  });
});
