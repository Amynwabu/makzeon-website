import type { NextFunction, Request, Response } from "express";

/**
 * Small fixed-window rate limiter (no external service).
 * Counts are kept per server instance, so on Netlify each warm function keeps its
 * own window. That is enough to stop bursts and simple bots; pair with honeypots.
 */
type Window = { count: number; resetAt: number };
const windows = new Map<string, Window>();
let lastSweep = Date.now();

export type RateLimitRule = { limit: number; windowMs: number };

export const RATE_LIMITS = {
  form: { limit: 8, windowMs: 10 * 60_000 },
  newsletter: { limit: 5, windowMs: 10 * 60_000 },
  webinar: { limit: 6, windowMs: 10 * 60_000 },
  signIn: { limit: 20, windowMs: 10 * 60_000 },
  checkout: { limit: 10, windowMs: 10 * 60_000 },
  webhook: { limit: 600, windowMs: 60_000 },
} satisfies Record<string, RateLimitRule>;

/** Best-effort client IP behind Netlify / proxies. */
export function clientIp(headers: Record<string, string | string[] | undefined>, fallback = "unknown"): string {
  const pick = (h: string | string[] | undefined) => (Array.isArray(h) ? h[0] : h);
  const forwarded = pick(headers["x-nf-client-connection-ip"]) || pick(headers["x-forwarded-for"]);
  return (forwarded?.split(",")[0].trim() || fallback).slice(0, 64);
}

/** Returns seconds to wait if the key is over its limit, otherwise 0 (and counts the hit). */
export function hit(bucket: string, key: string, rule: RateLimitRule, now = Date.now()): number {
  if (now - lastSweep > 60_000) {
    windows.forEach((w, k) => {
      if (w.resetAt <= now) windows.delete(k);
    });
    lastSweep = now;
  }
  const id = `${bucket}:${key}`;
  const w = windows.get(id);
  if (!w || w.resetAt <= now) {
    windows.set(id, { count: 1, resetAt: now + rule.windowMs });
    return 0;
  }
  w.count += 1;
  return w.count > rule.limit ? Math.ceil((w.resetAt - now) / 1000) : 0;
}

export const TOO_MANY = "Too many attempts. Please wait a few minutes and try again.";

/** Express middleware version. */
export function rateLimitMiddleware(bucket: keyof typeof RATE_LIMITS) {
  return (req: Request, res: Response, next: NextFunction) => {
    const wait = hit(bucket, clientIp(req.headers, req.ip), RATE_LIMITS[bucket]);
    if (wait) {
      res.setHeader("Retry-After", String(wait));
      res.status(429).json({ error: TOO_MANY });
      return;
    }
    next();
  };
}

/** For tests. */
export function resetRateLimits() {
  windows.clear();
}
