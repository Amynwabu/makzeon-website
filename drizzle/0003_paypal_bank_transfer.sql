-- MakZeon: PayPal and bank transfer for masterclass bookings.
-- Safe to run more than once. Changes no existing rows.
ALTER TABLE "masterclass_bookings" ADD COLUMN IF NOT EXISTS "transferReportedAt" timestamp with time zone;
