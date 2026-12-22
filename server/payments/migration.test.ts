import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const migration = readFileSync(resolve("drizzle/0000_postgres_baseline.sql"), "utf8");

describe("payment database migration (PostgreSQL baseline)", () => {
  it("creates authoritative integer payment records and event deduplication", () => {
    expect(migration).toContain('CREATE TABLE IF NOT EXISTS "orders"');
    expect(migration).toContain('CREATE TABLE IF NOT EXISTS "stripe_webhook_events"');
    expect(migration).toContain('"total" integer NOT NULL');
    expect(migration).toContain(`"currency" varchar(3) DEFAULT 'gbp' NOT NULL`);
    expect(migration).not.toMatch(/"total" (numeric|decimal|real|double)/i);
  });

  it("contains idempotency, enrolment uniqueness, indexes, and foreign keys", () => {
    expect(migration).toContain("orders_checkoutRequestId_unique");
    expect(migration).toContain("orders_stripeCheckoutSessionId_unique");
    expect(migration).toContain("enrollments_user_course_unique");
    expect(migration).toContain('FOREIGN KEY ("userId") REFERENCES "public"."users"("id")');
    expect(migration).toContain('FOREIGN KEY ("courseId") REFERENCES "public"."courses"("id")');
    expect(migration).toContain("orders_payment_intent_idx");
  });

  it("keeps the existing Supabase webinar tables and only adds missing columns", () => {
    expect(migration).toContain('CREATE TABLE IF NOT EXISTS "webinar_registrations"');
    expect(migration).toContain('ALTER TABLE "webinar_registrations" ADD COLUMN IF NOT EXISTS "attended"');
    expect(migration).not.toMatch(/DROP TABLE/i);
  });
});
