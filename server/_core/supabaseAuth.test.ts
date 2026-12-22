import { beforeEach, describe, expect, it, vi } from "vitest";
import express from "express";
import type { AddressInfo } from "node:net";

const upserts: any[] = [];
vi.mock("../db", () => ({ upsertUser: async (u: any) => { upserts.push(u); } }));
vi.mock("./env", () => ({
  ENV: {
    supabaseUrl: "https://project.supabase.co",
    supabaseAnonKey: "anon",
    appId: "makzeon",
    cookieSecret: "test-secret-for-session-signing-0123456789",
    ownerEmails: [],
  },
}));

const { registerSupabaseAuthRoutes } = await import("./supabaseAuth");

async function post(body: unknown) {
  const app = express();
  app.use(express.json());
  registerSupabaseAuthRoutes(app);
  const server = app.listen(0);
  const port = (server.address() as AddressInfo).port;
  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/auth/supabase`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    return { status: res.status, cookie: res.headers.get("set-cookie") ?? "", body: await res.json() };
  } finally {
    server.close();
  }
}

describe("Supabase sign-in exchange", () => {
  const realFetch = globalThis.fetch;
  beforeEach(() => {
    upserts.length = 0;
    vi.stubGlobal("fetch", async (url: any, init?: any) => {
      if (String(url).startsWith("https://project.supabase.co/auth/v1/user")) {
        const token = init?.headers?.authorization;
        if (token === "Bearer good") {
          return new Response(JSON.stringify({
            id: "11111111-2222-3333-4444-555555555555",
            email: "learner@example.com",
            email_confirmed_at: "2026-12-22T10:00:00Z",
            app_metadata: { provider: "google" },
            user_metadata: { full_name: "Ada Learner" },
          }), { status: 200 });
        }
        if (token === "Bearer unconfirmed") {
          return new Response(JSON.stringify({ id: "x", email: "u@example.com", email_confirmed_at: null }), { status: 200 });
        }
        return new Response(JSON.stringify({ msg: "invalid JWT" }), { status: 401 });
      }
      return realFetch(url, init);
    });
  });

  it("creates the user and sets the session cookie for a valid token", async () => {
    const res = await post({ accessToken: "good" });
    expect(res.status).toBe(200);
    expect(res.cookie).toMatch(/app_session_id=/);
    expect(res.cookie).toMatch(/HttpOnly/i);
    expect(upserts[0]).toMatchObject({
      openId: "supabase:11111111-2222-3333-4444-555555555555",
      email: "learner@example.com",
      name: "Ada Learner",
      loginMethod: "google",
    });
  });

  it("rejects an invalid or expired token", async () => {
    const res = await post({ accessToken: "bad" });
    expect(res.status).toBe(401);
    expect(res.cookie).toBe("");
    expect(upserts).toHaveLength(0);
  });

  it("rejects an unconfirmed email", async () => {
    const res = await post({ accessToken: "unconfirmed" });
    expect(res.status).toBe(403);
  });

  it("requires a token", async () => {
    expect((await post({})).status).toBe(400);
  });
});
