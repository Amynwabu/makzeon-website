import { markBookingPaid } from "../payments/masterclassBookings";
import { syncReachContact } from "../integrations/hostingerReach";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { and, asc, desc, eq, gt, isNotNull, lte } from "drizzle-orm";
import { adminProcedure, limitedProcedure, publicProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import {
  blogPosts,
  courses,
  masterclassBookings,
  products,
  productWaitlist,
  testimonials,
  webinars,
} from "../../drizzle/schema";

const publishState = z.enum(["draft", "published", "archived"]);

async function db() {
  const database = await getDb();
  if (!database) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
  return database;
}

/**
 * Public website content (homepage and hubs) plus the admin tools that manage it.
 * Everything public returns only published items; nothing here is hardcoded copy.
 */
export const siteRouter = router({
  /** Homepage data in one request: featured courses, upcoming webinars, latest articles. */
  home: publicProcedure.query(async () => {
    const database = await getDb();
    if (!database) return { courses: [], webinars: [], articles: [] };
    const now = new Date();
    const [featuredCourses, upcoming, articles] = await Promise.all([
      database
        .select({
          id: courses.id,
          title: courses.title,
          description: courses.description,
          level: courses.level,
          price: courses.price,
          currency: courses.currency,
          estimatedHours: courses.estimatedHours,
          thumbnail: courses.thumbnail,
        })
        .from(courses)
        .where(eq(courses.isPublished, true))
        .orderBy(desc(courses.createdAt))
        .limit(3),
      database
        .select({
          slug: webinars.slug,
          title: webinars.title,
          subtitle: webinars.subtitle,
          eventStartAt: webinars.eventStartAt,
          format: webinars.format,
        })
        .from(webinars)
        .where(and(eq(webinars.status, "published"), gt(webinars.eventStartAt, now)))
        .orderBy(asc(webinars.eventStartAt))
        .limit(3),
      database
        .select({
          slug: blogPosts.slug,
          title: blogPosts.title,
          excerpt: blogPosts.excerpt,
          readTime: blogPosts.readTime,
          publishedAt: blogPosts.publishedAt,
        })
        .from(blogPosts)
        .where(and(isNotNull(blogPosts.publishedAt), lte(blogPosts.publishedAt, now)))
        .orderBy(desc(blogPosts.publishedAt))
        .limit(3),
    ]);
    return { courses: featuredCourses, webinars: upcoming, articles };
  }),

  testimonials: publicProcedure.query(async () => {
    const database = await getDb();
    if (!database) return [];
    return database
      .select({
        id: testimonials.id,
        name: testimonials.name,
        role: testimonials.role,
        organisation: testimonials.organisation,
        quote: testimonials.quote,
        context: testimonials.context,
      })
      .from(testimonials)
      .where(and(eq(testimonials.status, "published"), eq(testimonials.consentToPublish, true)))
      .orderBy(asc(testimonials.displayOrder), desc(testimonials.createdAt))
      .limit(12);
  }),

  products: publicProcedure.query(async () => {
    const database = await getDb();
    if (!database) return [];
    return database
      .select({
        id: products.id,
        slug: products.slug,
        name: products.name,
        summary: products.summary,
        url: products.url,
        availability: products.availability,
        waitlistEnabled: products.waitlistEnabled,
      })
      .from(products)
      .where(eq(products.status, "published"))
      .orderBy(asc(products.displayOrder));
  }),

  joinWaitlist: limitedProcedure("form")
    .input(
      z.object({
        productId: z.number().int().positive(),
        email: z.string().email("Please enter a valid email address").max(320),
        name: z.string().max(120).optional(),
        website: z.string().max(0, "Invalid submission").optional(), // honeypot
      })
    )
    .mutation(async ({ input }) => {
      const database = await db();
      const [product] = await database
        .select({ id: products.id, name: products.name, waitlistEnabled: products.waitlistEnabled, status: products.status })
        .from(products)
        .where(eq(products.id, input.productId));
      if (!product || product.status !== "published" || !product.waitlistEnabled) {
        throw new TRPCError({ code: "NOT_FOUND", message: "This product is not taking sign-ups." });
      }
      await database
        .insert(productWaitlist)
        .values({ productId: input.productId, email: input.email.trim().toLowerCase(), name: input.name })
        .onConflictDoNothing();
      await syncReachContact({ email: input.email, name: input.name, tags: [`Waitlist: ${product.name}`, "Website"] });
      return { success: true };
    }),

  // ── Admin ─────────────────────────────────────────────────────────────────
  adminTestimonials: adminProcedure.query(async () =>
    (await db()).select().from(testimonials).orderBy(asc(testimonials.displayOrder), desc(testimonials.createdAt))
  ),

  saveTestimonial: adminProcedure
    .input(
      z.object({
        id: z.number().int().positive().optional(),
        name: z.string().trim().min(2).max(120),
        role: z.string().trim().max(160).optional(),
        organisation: z.string().trim().max(160).optional(),
        quote: z.string().trim().min(10).max(1200),
        context: z.string().trim().max(160).optional(),
        consentToPublish: z.boolean(),
        status: publishState,
        displayOrder: z.number().int().min(0).max(999).default(0),
      })
    )
    .mutation(async ({ input }) => {
      if (input.status === "published" && !input.consentToPublish) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Record the person's consent before publishing." });
      }
      const database = await db();
      const { id, ...values } = input;
      if (id) {
        await database.update(testimonials).set(values).where(eq(testimonials.id, id));
        return { id };
      }
      const [row] = await database.insert(testimonials).values(values).returning({ id: testimonials.id });
      return { id: row.id };
    }),

  deleteTestimonial: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ input }) => {
    await (await db()).delete(testimonials).where(eq(testimonials.id, input.id));
    return { success: true };
  }),

  adminProducts: adminProcedure.query(async () =>
    (await db()).select().from(products).orderBy(asc(products.displayOrder))
  ),

  saveProduct: adminProcedure
    .input(
      z.object({
        id: z.number().int().positive().optional(),
        slug: z.string().trim().regex(/^[a-z0-9-]{2,80}$/, "Use lowercase letters, numbers and hyphens"),
        name: z.string().trim().min(2).max(120),
        summary: z.string().trim().min(10).max(600),
        url: z.string().trim().url().max(500).optional().or(z.literal("")),
        availability: z.enum(["available", "pilot", "in_development"]),
        status: publishState,
        waitlistEnabled: z.boolean(),
        displayOrder: z.number().int().min(0).max(999).default(0),
      })
    )
    .mutation(async ({ input }) => {
      const database = await db();
      const { id, url, ...rest } = input;
      const values = { ...rest, url: url || null };
      if (id) {
        await database.update(products).set(values).where(eq(products.id, id));
        return { id };
      }
      const [row] = await database.insert(products).values(values).returning({ id: products.id });
      return { id: row.id };
    }),

  adminWaitlist: adminProcedure.input(z.object({ productId: z.number().int().positive() })).query(async ({ input }) =>
    (await db())
      .select()
      .from(productWaitlist)
      .where(eq(productWaitlist.productId, input.productId))
      .orderBy(desc(productWaitlist.createdAt))
  ),

  /** Confirms a bank-transfer booking once the money is in the account; sends the confirmation email. */
  markBookingPaid: adminProcedure
    .input(z.object({ reference: z.string().min(1).max(100) }))
    .mutation(async ({ input }) => {
      const database = await db();
      const [booking] = await database.select().from(masterclassBookings).where(eq(masterclassBookings.reference, input.reference)).limit(1);
      if (!booking) throw new TRPCError({ code: "NOT_FOUND", message: "Booking not found" });
      if (booking.provider !== "bank_transfer") {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Only bank-transfer bookings are confirmed by hand; card and PayPal payments confirm themselves." });
      }
      const result = await markBookingPaid({ reference: booking.reference, provider: "bank_transfer", amount: booking.amount, currency: booking.currency, providerPaymentId: "manual" });
      return { status: result.status };
    }),
  adminBookings: adminProcedure
    .input(z.object({ status: z.enum(["pending", "paid", "failed", "cancelled"]).optional() }).optional())
    .query(async ({ input }) => {
      const database = await db();
      const query = database.select().from(masterclassBookings);
      const rows = input?.status
        ? await query.where(eq(masterclassBookings.status, input.status)).orderBy(desc(masterclassBookings.createdAt)).limit(500)
        : await query.orderBy(desc(masterclassBookings.createdAt)).limit(500);
      return rows;
    }),
});
