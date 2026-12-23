import type { Express, Request, Response } from "express";
import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import * as db from "../db";
import { getSessionCookieOptions } from "./cookies";
import { ENV } from "./env";
import { sdk } from "./sdk";
import { rateLimitMiddleware } from "./rateLimit";

type SupabaseUser = {
  id: string;
  email?: string;
  email_confirmed_at?: string | null;
  app_metadata?: { provider?: string };
  user_metadata?: { full_name?: string; name?: string; avatar_url?: string };
};

/** Asks Supabase who owns this access token. Returns null if the token is invalid or expired. */
export async function getSupabaseUser(accessToken: string): Promise<SupabaseUser | null> {
  if (!ENV.supabaseUrl || !ENV.supabaseAnonKey) throw new Error("SUPABASE_NOT_CONFIGURED");
  const response = await fetch(`${ENV.supabaseUrl}/auth/v1/user`, {
    headers: { apikey: ENV.supabaseAnonKey, authorization: `Bearer ${accessToken}` },
  });
  if (!response.ok) return null;
  const user = (await response.json()) as SupabaseUser;
  return user?.id ? user : null;
}

/** Supabase user ids are stored in users.openId with a prefix, so they never clash with older ids. */
export const supabaseOpenId = (id: string) => `supabase:${id}`;

/**
 * POST /api/auth/supabase  { accessToken }
 * Exchanges a Supabase session (from the browser) for the site's own session cookie,
 * creating or updating the user record. All other auth checks stay unchanged.
 */
export function registerSupabaseAuthRoutes(app: Express) {
  app.post("/api/auth/supabase", rateLimitMiddleware("signIn"), async (req: Request, res: Response) => {
    const accessToken = typeof req.body?.accessToken === "string" ? req.body.accessToken : "";
    if (!accessToken || accessToken.length > 4096) {
      res.status(400).json({ error: "accessToken is required" });
      return;
    }
    try {
      const sbUser = await getSupabaseUser(accessToken);
      if (!sbUser) {
        res.status(401).json({ error: "Sign-in link expired or invalid. Please try again." });
        return;
      }
      if (!sbUser.email || !sbUser.email_confirmed_at) {
        res.status(403).json({ error: "Please confirm your email address first." });
        return;
      }
      const openId = supabaseOpenId(sbUser.id);
      const name =
        sbUser.user_metadata?.full_name || sbUser.user_metadata?.name || sbUser.email.split("@")[0];
      await db.upsertUser({
        openId,
        name,
        email: sbUser.email,
        loginMethod: sbUser.app_metadata?.provider ?? "email",
        lastSignedIn: new Date(),
      });
      const token = await sdk.createSessionToken(openId, { name, expiresInMs: ONE_YEAR_MS });
      res.cookie(COOKIE_NAME, token, { ...getSessionCookieOptions(req), maxAge: ONE_YEAR_MS });
      res.json({ success: true });
    } catch (error) {
      if (error instanceof Error && error.message === "SUPABASE_NOT_CONFIGURED") {
        res.status(503).json({ error: "Sign-in is not set up yet." });
        return;
      }
      console.error("[Auth] Supabase sign-in failed", error);
      res.status(500).json({ error: "Sign-in failed. Please try again." });
    }
  });
}
