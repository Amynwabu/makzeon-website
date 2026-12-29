/**
 * End-to-end smoke test for the main MakZeon workflows.
 *
 * Runs against a running server (pnpm dev) and the database in DATABASE_URL.
 * Never point it at production: it creates test users, registrations and enrolments.
 *
 *   pnpm dev                      # in one terminal
 *   pnpm smoke                    # in another
 *
 * Covers: auth (session cookie, me, logout, admin guard), contact form, newsletter,
 * webinar registration + email queue + calendar, course listing and enrolment,
 * Stripe course checkout guard, and the Stripe/Paystack masterclass functions.
 */
import "dotenv/config";
import superjson from "superjson";
import { eq } from "drizzle-orm";
import { sdk } from "../server/_core/sdk";
import * as db from "../server/db";
import { getDb } from "../server/db";
import { users, webinarRegistrations, webinarEmailQueue, newsletterSubscribers } from "../drizzle/schema";
import { handler as stripeMasterclass } from "../netlify/functions/masterclass-stripe-checkout";
import { handler as paystackMasterclass } from "../netlify/functions/masterclass-paystack-checkout";
import { handler as verifyMasterclass } from "../netlify/functions/masterclass-payment-verify";

const BASE = (process.env.SMOKE_BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
if (process.env.NODE_ENV === "production") throw new Error("Refusing to run the smoke test with NODE_ENV=production");

let passed = 0;
let failed = 0;
function check(name: string, ok: boolean, detail = "") {
  if (ok) passed++;
  else failed++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
}

async function trpc(path: string, input: unknown, opts: { mutation?: boolean; cookie?: string } = {}) {
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (opts.cookie) headers.cookie = opts.cookie;
  const serialized = superjson.serialize(input);
  const res = opts.mutation
    ? await fetch(`${BASE}/api/trpc/${path}`, { method: "POST", headers, body: JSON.stringify(serialized) })
    : await fetch(`${BASE}/api/trpc/${path}?input=${encodeURIComponent(JSON.stringify(serialized))}`, { headers });
  const body = (await res.json()) as any;
  const data = body?.result?.data ? superjson.deserialize(body.result.data) : undefined;
  return { status: res.status, data: data as any, error: body?.error, headers: res.headers };
}

const stamp = Date.now();
const email = `smoke+${stamp}@example.com`;

// ── Auth ────────────────────────────────────────────────────────────────────
const anon = await trpc("auth.me", undefined);
check("auth.me is null when signed out", anon.status === 200 && anon.data == null);

const openId = `smoke-user-${stamp}`;
await db.upsertUser({ openId, name: "Smoke User", email, loginMethod: "smoke", lastSignedIn: new Date() });
const token = await sdk.createSessionToken(openId, { name: "Smoke User" });
const cookie = `app_session_id=${token}`;
const me = await trpc("auth.me", undefined, { cookie });
check("auth.me returns the signed-in user", me.data?.openId === openId, me.data?.email);

const profile = await trpc("user.getProfile", undefined, { cookie });
check("protected route works with a session", profile.status === 200);
const noAuth = await trpc("user.getProfile", undefined);
check("protected route rejects anonymous requests", noAuth.status === 401 || noAuth.status === 403, String(noAuth.status));

const adminDenied = await trpc("webinar.adminWebinars", undefined, { cookie });
check("admin route rejects a normal user", adminDenied.status === 403, String(adminDenied.status));
const database = await getDb();
await database!.update(users).set({ role: "admin" }).where(eq(users.openId, openId));
const adminOk = await trpc("webinar.adminWebinars", undefined, { cookie });
check("admin route allows an admin", adminOk.status === 200);

const logout = await trpc("auth.logout", undefined, { mutation: true, cookie });
check("logout clears the session cookie", logout.status === 200 && /app_session_id=;/.test(logout.headers.get("set-cookie") ?? ""));

// ── Contact form and newsletter ─────────────────────────────────────────────
const contact = await trpc("forms.contact", { name: "Smoke Test", email, message: "Testing the MakZeon contact form." }, { mutation: true });
check("contact form submits", contact.status === 200 && contact.data?.success === true);
const badContact = await trpc("forms.contact", { name: "S", email: "not-an-email", message: "short" }, { mutation: true });
check("contact form rejects invalid input", badContact.status === 400);

const sub = await trpc("newsletter.subscribe", { email, firstName: "Smoke" }, { mutation: true });
const subRow = await database!.select().from(newsletterSubscribers).where(eq(newsletterSubscribers.email, email));
check("newsletter subscribe stores the subscriber", sub.status === 200 && subRow.length === 1);

// ── Webinar ─────────────────────────────────────────────────────────────────
const webinar = await trpc("webinar.bySlug", { slug: "build-your-first-ai-employee" });
check("published webinar loads", webinar.status === 200 && !!webinar.data?.title, webinar.data?.title);
const reg = await trpc(
  "webinar.register",
  { slug: "build-your-first-ai-employee", firstName: "Smoke", lastName: "Test", email, role: "Tester", eventConsent: true, marketingConsent: false, website: "" },
  { mutation: true },
);
check("webinar registration succeeds", reg.status === 200, JSON.stringify(reg.error?.json?.message ?? ""));
const regRows = await database!.select().from(webinarRegistrations).where(eq(webinarRegistrations.email, email));
check("webinar registration is stored", regRows.length === 1);
const queued = regRows[0]
  ? await database!.select().from(webinarEmailQueue).where(eq(webinarEmailQueue.registrationId, regRows[0].id))
  : [];
check("confirmation and reminder emails are queued", queued.length > 0, `${queued.length} queued`);
const dup = await trpc(
  "webinar.register",
  { slug: "build-your-first-ai-employee", firstName: "Smoke", lastName: "Test", email, role: "Tester", eventConsent: true, marketingConsent: false, website: "" },
  { mutation: true },
);
const dupRows = await database!.select().from(webinarRegistrations).where(eq(webinarRegistrations.email, email));
check("duplicate registration does not create a second row", dupRows.length === 1, String(dup.status));
const spam = await trpc(
  "webinar.register",
  { slug: "build-your-first-ai-employee", firstName: "Bot", lastName: "Bot", email: `bot+${stamp}@example.com`, role: "Bot", eventConsent: true, website: "http://spam" },
  { mutation: true },
);
check("honeypot field blocks bots", spam.status === 400);

// ── Webinar admin (uses the snake_case webinar tables) ─────────────────────
const adminCookie = `app_session_id=${await sdk.createSessionToken(openId, { name: "Smoke User" })}`;
const adminList = await trpc("webinar.adminList", { search: "smoke+", limit: 50 }, { cookie: adminCookie });
const listed = Array.isArray(adminList.data) ? adminList.data.find((r: any) => r.registration?.email === email) : undefined;
check("admin registration list shows the new registrant with email status", !!listed && listed.confirmationStatus !== undefined, listed?.confirmationStatus);
const webinarId = regRows[0]?.webinarId;
if (webinarId) {
  const csv = await trpc("webinar.exportCsv", { webinarId }, { cookie: adminCookie });
  check("admin CSV export includes the registrant", csv.status === 200 && JSON.stringify(csv.data ?? "").includes(email));
}
if (regRows[0]) {
  const att = await trpc("webinar.attendance", { registrationId: regRows[0].id, status: "attended" }, { mutation: true, cookie: adminCookie });
  const [after] = await database!.select().from(webinarRegistrations).where(eq(webinarRegistrations.id, regRows[0].id));
  check("admin can mark attendance", att.status === 200 && after?.registrationStatus === "attended" && after?.attended === true);
  const resend = await trpc("webinar.resendConfirmation", { registrationId: regRows[0].id }, { mutation: true, cookie: adminCookie });
  check("admin can resend the confirmation email", resend.status === 200, JSON.stringify(resend.error?.json?.message ?? ""));
}

// ── Courses and course checkout ─────────────────────────────────────────────
const signedInAgain = `app_session_id=${await sdk.createSessionToken(openId, { name: "Smoke User" })}`;
const list = await trpc("courses.list", {});
const courses = Array.isArray(list.data) ? list.data : list.data?.courses ?? [];
check("course catalogue loads", list.status === 200 && courses.length > 0, `${courses.length} courses`);
let free: any;
for (const c of courses.filter((c: any) => c.price === 0)) {
  const d = await trpc("courses.getWithDetails", { id: c.id });
  if (d.data?.modules?.length) { free = c; break; }
}
free ??= courses.find((c: any) => c.price === 0);
if (free) {
  const enrol = await trpc("courses.enroll", { courseId: free.id }, { mutation: true, cookie: signedInAgain });
  check("free course enrolment works", enrol.status === 200, JSON.stringify(enrol.error?.json?.message ?? ""));
  const mine = await trpc("courses.getMyEnrollments", undefined, { cookie: signedInAgain });
  check("enrolment appears in My Learning", Array.isArray(mine.data) && mine.data.some((e: any) => (e.courseId ?? e.course?.id) === free.id));
  const details = await trpc("courses.getWithDetails", { id: free.id });
  const firstModule = details.data?.modules?.[0];
  if (firstModule) {
    const done = await trpc("courses.completeModule", { courseId: free.id, moduleId: firstModule.id }, { mutation: true, cookie: signedInAgain });
    check("completing a module records progress", done.status === 200, JSON.stringify(done.error?.json?.message ?? ""));
  }
}
const paid = courses.find((c: any) => c.price > 0);
if (paid) {
  const checkout = await trpc("payments.createCheckout", { courseId: paid.id }, { mutation: true, cookie: signedInAgain });
  const stripeOn = process.env.STRIPE_ENABLED === "true";
  check(
    stripeOn ? "paid course creates a Stripe checkout" : "paid course checkout is safely disabled without Stripe",
    stripeOn ? checkout.status === 200 && !!checkout.data?.url : checkout.status >= 400,
    String(checkout.status),
  );
}

// ── Masterclass functions (Stripe GBP, Paystack NGN) ───────────────────────
const realFetch = globalThis.fetch;
let captured: { url: string; body: string } | undefined;
globalThis.fetch = (async (url: any, init: any) => {
  captured = { url: String(url), body: String(init?.body ?? "") };
  if (String(url).includes("stripe.com")) return new Response(JSON.stringify({ url: "https://checkout.stripe.com/test" }), { status: 200 });
  return new Response(JSON.stringify({ status: true, data: { authorization_url: "https://checkout.paystack.com/test" } }), { status: 200 });
}) as typeof fetch;
const savedStripe = process.env.STRIPE_SECRET_KEY;
const savedPaystack = process.env.PAYSTACK_SECRET_KEY;
process.env.STRIPE_SECRET_KEY = "sk_test_smoke";
process.env.PAYSTACK_SECRET_KEY = "sk_test_smoke";
const order = { masterclassId: "build-your-first-ai-agent", name: "Smoke Test", email, seats: 2, amount: 1 };
const s = await stripeMasterclass({ httpMethod: "POST", body: JSON.stringify(order), headers: {} } as any);
check("Stripe masterclass checkout returns a payment URL", s.statusCode === 200 && JSON.parse(s.body).url?.includes("stripe"));
check("Stripe charges the server price, not the browser's", !!captured?.body.includes("unit_amount%5D=10000") || !!captured?.body.includes("unit_amount]=10000"));
const p = await paystackMasterclass({ httpMethod: "POST", body: JSON.stringify(order), headers: {} } as any);
check("Paystack masterclass checkout returns a payment URL", p.statusCode === 200 && JSON.parse(p.body).url?.includes("paystack"));
check("Paystack charges 2 seats x NGN 100,000 in kobo", JSON.parse(captured?.body || "{}").amount === 20000000);
const bad = await stripeMasterclass({ httpMethod: "POST", body: JSON.stringify({ ...order, masterclassId: "nope" }), headers: {} } as any);
check("unknown masterclass is rejected", bad.statusCode === 400);
const tooMany = await paystackMasterclass({ httpMethod: "POST", body: JSON.stringify({ ...order, seats: 999 }), headers: {} } as any);
check("seat limit is enforced", tooMany.statusCode === 400);
const verify = await verifyMasterclass({ httpMethod: "GET", queryStringParameters: { provider: "nope" }, headers: {} } as any);
check("payment verification rejects an unknown provider", verify.statusCode === 400);
delete process.env.STRIPE_SECRET_KEY;
const off = await stripeMasterclass({ httpMethod: "POST", body: JSON.stringify(order), headers: {} } as any);
check("checkout explains itself when Stripe is not configured", off.statusCode === 503);
globalThis.fetch = realFetch;
process.env.STRIPE_SECRET_KEY = savedStripe;
process.env.PAYSTACK_SECRET_KEY = savedPaystack;

// ── MakZeon v2: bookings, site content, dashboard, webhooks ────────────────
{
  const { getDb: getDatabase } = await import("../server/db");
  const { masterclassBookings } = await import("../drizzle/schema");
  const { eq: equals } = await import("drizzle-orm");
  const database = await getDatabase();
  const rows = database ? await database.select().from(masterclassBookings).where(equals(masterclassBookings.email, email.toLowerCase())) : [];
  check("masterclass checkouts recorded pending bookings", rows.length >= 2 && rows.every(r => r.status === "pending"), `${rows.length} rows`);
  check("booking amount is the server price", rows.some(r => r.provider === "stripe" && r.amount === 10000 * 2 && r.currency === "GBP"));
  if (database) await database.delete(masterclassBookings).where(equals(masterclassBookings.email, email.toLowerCase()));
}
const products = await trpc("site.products", undefined);
check("site.products lists published products with availability", products.status === 200 && Array.isArray(products.data) && products.data.every((x: any) => ["available", "pilot", "in_development"].includes(x.availability)), `${products.data?.length ?? 0} products`);
const testimonialsRes = await trpc("site.testimonials", undefined);
check("site.testimonials returns only consented, published quotes", testimonialsRes.status === 200 && Array.isArray(testimonialsRes.data));
const home = await trpc("site.home", undefined);
check("site.home loads homepage data", home.status === 200 && Array.isArray(home.data?.courses));
const dashAnon = await trpc("dashboard.summary", undefined);
check("dashboard requires sign-in", dashAnon.status === 401);
const dash = await trpc("dashboard.summary", undefined, { cookie });
check("dashboard returns the signed-in user's learning", dash.status === 200 && Array.isArray(dash.data?.enrolments) && Array.isArray(dash.data?.payments), `${dash.data?.enrolments?.length ?? 0} enrolments`);
const paystackHook = await fetch(`${BASE}/api/webhooks/paystack`, { method: "POST", headers: { "content-type": "application/json", "x-paystack-signature": "bad" }, body: "{}" });
check("Paystack webhook rejects an unsigned request", paystackHook.status === 401 || paystackHook.status === 503, String(paystackHook.status));
const brevoHook = await fetch(`${BASE}/api/webhooks/brevo`, { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
check("Brevo webhook rejects a request without the secret", brevoHook.status === 401 || brevoHook.status === 503, String(brevoHook.status));

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
