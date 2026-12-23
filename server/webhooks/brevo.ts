import { timingSafeEqual } from "node:crypto";
import type { Request, Response } from "express";
import { emailEvents } from "../../drizzle/schema";
import { getDb } from "../db";

/**
 * Brevo transactional email webhook (replaces the old SendGrid event webhook).
 *
 * Set up in Brevo: Transactional → Settings → Webhook → Add a new webhook.
 * URL: https://makzeon.com/api/webhooks/brevo?token=<BREVO_WEBHOOK_SECRET>
 * Events: delivered, opened, clicked, soft bounce, hard bounce, spam, unsubscribed, blocked, deferred.
 * The token can instead be sent as "Authorization: Bearer <secret>".
 */
type EventType = (typeof emailEvents.$inferInsert)["eventType"];

const BREVO_EVENT_MAP: Record<string, EventType> = {
  request: "processed",
  delivered: "delivered",
  deferred: "deferred",
  soft_bounce: "bounce",
  hard_bounce: "bounce",
  invalid_email: "dropped",
  blocked: "dropped",
  error: "dropped",
  opened: "open",
  unique_opened: "open",
  proxy_open: "open",
  click: "click",
  spam: "spamreport",
  complaint: "spamreport",
  unsubscribed: "unsubscribe",
};

type BrevoEvent = {
  event?: string;
  email?: string;
  "message-id"?: string;
  message_id?: string;
  ts_event?: number;
  ts?: number;
  date?: string;
  link?: string;
  reason?: string;
  tag?: string;
  tags?: string[];
  user_agent?: string;
  ip?: string;
};

export function mapBrevoEvent(event: BrevoEvent) {
  const eventType = event.event ? BREVO_EVENT_MAP[event.event] : undefined;
  if (!eventType || !event.email) return null;
  const seconds = event.ts_event ?? event.ts;
  return {
    messageId: (event["message-id"] || event.message_id || `brevo-${Date.now()}`).slice(0, 255),
    email: event.email.slice(0, 320),
    eventType,
    templateType: (event.tags?.[0] || event.tag || null)?.slice(0, 50) ?? null,
    url: event.link || null,
    userAgent: event.user_agent || null,
    ip: event.ip?.slice(0, 45) || null,
    reason: event.reason || null,
    timestamp: seconds ? new Date(seconds * 1000) : event.date ? new Date(event.date) : new Date(),
  };
}

function tokenMatches(provided: string | undefined, secret: string) {
  if (!provided) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function handleBrevoWebhook(req: Request, res: Response) {
  const secret = process.env.BREVO_WEBHOOK_SECRET ?? "";
  if (!secret) return res.status(503).json({ error: "Brevo webhook is not configured" });
  const header = req.headers.authorization?.replace(/^Bearer\s+/i, "");
  const query = typeof req.query.token === "string" ? req.query.token : undefined;
  if (!tokenMatches(header || query, secret)) return res.status(401).json({ error: "Unauthorised" });

  const events: BrevoEvent[] = Array.isArray(req.body) ? req.body : req.body && typeof req.body === "object" ? [req.body] : [];
  const rows = events.map(mapBrevoEvent).filter((row): row is NonNullable<ReturnType<typeof mapBrevoEvent>> => row !== null);
  if (rows.length === 0) return res.json({ received: true, stored: 0 });

  const db = await getDb();
  if (!db) return res.status(500).json({ error: "Database unavailable" });
  try {
    await db.insert(emailEvents).values(rows);
    return res.json({ received: true, stored: rows.length });
  } catch (error) {
    console.error("[Brevo webhook] Failed to store events", error);
    return res.status(500).json({ error: "Failed to store events" });
  }
}
