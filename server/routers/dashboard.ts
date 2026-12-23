import { and, desc, eq, inArray, or } from "drizzle-orm";
import { protectedProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import {
  certificates,
  courses,
  enrollments,
  masterclassBookings,
  orders,
  webinarRegistrations,
  webinars,
} from "../../drizzle/schema";

/** Everything My Learning shows, read from the database for the signed-in user only. */
export const dashboardRouter = router({
  summary: protectedProcedure.query(async ({ ctx }) => {
    const empty = { enrolments: [], certificates: [], events: [], bookings: [], payments: [] };
    const db = await getDb();
    if (!db) return empty;
    const userId = ctx.user.id;
    const email = ctx.user.email?.toLowerCase() ?? null;

    const enrolmentRows = await db
      .select({
        courseId: enrollments.courseId,
        progress: enrollments.progress,
        completedModules: enrollments.completedModules,
        lastAccessedAt: enrollments.lastAccessedAt,
        completedAt: enrollments.completedAt,
        enrolledAt: enrollments.enrolledAt,
        title: courses.title,
        level: courses.level,
        totalModules: courses.totalModules,
        estimatedHours: courses.estimatedHours,
      })
      .from(enrollments)
      .innerJoin(courses, eq(courses.id, enrollments.courseId))
      .where(eq(enrollments.userId, userId))
      .orderBy(desc(enrollments.lastAccessedAt), desc(enrollments.enrolledAt));

    const certificateRows = await db
      .select({
        certificateId: certificates.certificateId,
        courseName: certificates.courseName,
        completionDate: certificates.completionDate,
        pdfUrl: certificates.pdfUrl,
      })
      .from(certificates)
      .where(eq(certificates.userId, userId))
      .orderBy(desc(certificates.completionDate));

    const eventRows = email
      ? await db
          .select({
            title: webinars.title,
            slug: webinars.slug,
            startsAt: webinars.eventStartAt,
            status: webinarRegistrations.registrationStatus,
          })
          .from(webinarRegistrations)
          .innerJoin(webinars, eq(webinars.id, webinarRegistrations.webinarId))
          .where(or(eq(webinarRegistrations.emailNormalised, email), eq(webinarRegistrations.email, email)))
          .orderBy(desc(webinars.eventStartAt))
          .limit(20)
      : [];

    const bookingRows = await db
      .select({
        reference: masterclassBookings.reference,
        title: masterclassBookings.masterclassTitle,
        seats: masterclassBookings.seats,
        amount: masterclassBookings.amount,
        currency: masterclassBookings.currency,
        status: masterclassBookings.status,
        provider: masterclassBookings.provider,
        createdAt: masterclassBookings.createdAt,
        paidAt: masterclassBookings.paidAt,
      })
      .from(masterclassBookings)
      .where(
        and(
          email ? or(eq(masterclassBookings.userId, userId), eq(masterclassBookings.email, email)) : eq(masterclassBookings.userId, userId),
          inArray(masterclassBookings.status, ["paid", "pending"]),
        ),
      )
      .orderBy(desc(masterclassBookings.createdAt))
      .limit(20);

    const orderRows = await db
      .select({
        id: orders.id,
        title: courses.title,
        total: orders.total,
        paidAmount: orders.paidAmount,
        currency: orders.currency,
        status: orders.paymentStatus,
        paidAt: orders.paidAt,
        createdAt: orders.createdAt,
      })
      .from(orders)
      .innerJoin(courses, eq(courses.id, orders.courseId))
      .where(eq(orders.userId, userId))
      .orderBy(desc(orders.createdAt))
      .limit(20);

    const payments = [
      ...orderRows
        .filter(o => o.status !== "pending" && o.status !== "cancelled")
        .map(o => ({ kind: "course" as const, reference: o.id, title: o.title, amount: o.paidAmount ?? o.total, currency: o.currency, status: o.status, date: o.paidAt ?? o.createdAt })),
      ...bookingRows
        .filter(b => b.status === "paid")
        .map(b => ({ kind: "masterclass" as const, reference: b.reference, title: b.title, amount: b.amount, currency: b.currency, status: b.status, date: b.paidAt ?? b.createdAt })),
    ].sort((a, b) => +new Date(b.date) - +new Date(a.date));

    return {
      enrolments: enrolmentRows,
      certificates: certificateRows,
      events: eventRows,
      bookings: bookingRows.filter(b => b.status === "paid"),
      payments,
    };
  }),
});
