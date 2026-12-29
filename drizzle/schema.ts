import { integer, bigint, pgTable, text, timestamp, varchar, boolean, index, jsonb, uniqueIndex } from "drizzle-orm/pg-core";

/** Timestamps are stored with time zone (timestamptz), matching the existing Supabase tables. */
const ts = (name: string) => timestamp(name, { withTimezone: true, mode: "date" });

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types (quoted identifiers in PostgreSQL).
 */
export const users = pgTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: text("role", { enum: ["user", "admin"] }).default("user").notNull(),
  avatar: text("avatar"),
  bio: text("bio"),
  domain: text("domain", { enum: ["business", "education", "faith", "creator"] }),
  timeCommitment: varchar("timeCommitment", { length: 20 }),
  interest: varchar("interest", { length: 50 }),
  totalXP: integer("totalXP").default(0).notNull(),
  currentStreak: integer("currentStreak").default(0).notNull(),
  longestStreak: integer("longestStreak").default(0).notNull(),
  lastActivityDate: ts("lastActivityDate"),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
  lastSignedIn: ts("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Instructors table
 */
export const instructors = pgTable("instructors", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  userId: integer("userId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  bio: text("bio"),
  expertise: text("expertise"),
  credentials: text("credentials"),
  avatar: text("avatar"),
  rating: integer("rating").default(0),
  totalStudents: integer("totalStudents").default(0).notNull(),
  totalCourses: integer("totalCourses").default(0).notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

export type Instructor = typeof instructors.$inferSelect;
export type InsertInstructor = typeof instructors.$inferInsert;

/**
 * Courses table
 */
export const courses = pgTable("courses", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  category: text("category", { enum: ["business", "education", "faith", "creator", "general"] }).notNull(),
  level: text("level", { enum: ["beginner", "intermediate", "advanced"] }).notNull(),
  thumbnail: text("thumbnail"),
  instructorId: integer("instructorId").notNull(),
  price: integer("price").default(0).notNull(),
  stripePriceId: varchar("stripePriceId", { length: 255 }),
  currency: varchar("currency", { length: 3 }).default("gbp").notNull(),
  isPremium: boolean("isPremium").default(false).notNull(),
  totalModules: integer("totalModules").default(0).notNull(),
  estimatedHours: integer("estimatedHours").default(0).notNull(),
  rating: integer("rating").default(0),
  enrollmentCount: integer("enrollmentCount").default(0).notNull(),
  isPublished: boolean("isPublished").default(false).notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

export type Course = typeof courses.$inferSelect;
export type InsertCourse = typeof courses.$inferInsert;

/**
 * Course reviews
 */
export const courseReviews = pgTable("course_reviews", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  courseId: integer("courseId").notNull(),
  userId: integer("userId").notNull(),
  rating: integer("rating").notNull(),
  comment: text("comment"),
  isVerifiedPurchase: boolean("isVerifiedPurchase").default(false).notNull(),
  helpfulCount: integer("helpfulCount").default(0).notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

export type CourseReview = typeof courseReviews.$inferSelect;
export type InsertCourseReview = typeof courseReviews.$inferInsert;

/**
 * Course modules
 */
export const courseModules = pgTable("course_modules", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  courseId: integer("courseId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  orderIndex: integer("orderIndex").notNull(),
  videoUrl: text("videoUrl"),
  duration: integer("duration").default(0).notNull(),
  content: text("content"),
  isLocked: boolean("isLocked").default(false).notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

export type CourseModule = typeof courseModules.$inferSelect;
export type InsertCourseModule = typeof courseModules.$inferInsert;

/**
 * User course enrollments
 */
export const enrollments = pgTable("enrollments", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  userId: integer("userId").notNull().references(() => users.id, { onDelete: "restrict", onUpdate: "cascade" }),
  courseId: integer("courseId").notNull().references(() => courses.id, { onDelete: "restrict", onUpdate: "cascade" }),
  progress: integer("progress").default(0).notNull(),
  completedModules: integer("completedModules").default(0).notNull(),
  lastAccessedAt: ts("lastAccessedAt"),
  completedAt: ts("completedAt"),
  enrolledAt: ts("enrolledAt").defaultNow().notNull(),
}, table => [
  uniqueIndex("enrollments_user_course_unique").on(table.userId, table.courseId),
]);

export type Enrollment = typeof enrollments.$inferSelect;
export type InsertEnrollment = typeof enrollments.$inferInsert;

/**
 * Authoritative payment records. Amounts are stored in the currency's smallest
 * unit (pence for GBP). Access is granted only after a verified Stripe webhook.
 */
export const orders = pgTable("orders", {
  id: varchar("id", { length: 32 }).primaryKey(),
  checkoutRequestId: varchar("checkoutRequestId", { length: 64 }).notNull().unique(),
  userId: integer("userId").notNull().references(() => users.id, { onDelete: "restrict", onUpdate: "cascade" }),
  courseId: integer("courseId").notNull().references(() => courses.id, { onDelete: "restrict", onUpdate: "cascade" }),
  stripeCustomerId: varchar("stripeCustomerId", { length: 255 }),
  stripeCheckoutSessionId: varchar("stripeCheckoutSessionId", { length: 255 }).unique(),
  stripePaymentIntentId: varchar("stripePaymentIntentId", { length: 255 }),
  paymentMethod: varchar("paymentMethod", { length: 64 }),
  subtotal: integer("subtotal").notNull(),
  discount: integer("discount").default(0).notNull(),
  total: integer("total").notNull(),
  currency: varchar("currency", { length: 3 }).default("gbp").notNull(),
  paymentStatus: text("paymentStatus", { enum: [
    "pending",
    "processing",
    "paid",
    "failed",
    "cancelled",
    "refunded",
    "partially_refunded",
  ] }).default("pending").notNull(),
  customerName: varchar("customerName", { length: 255 }),
  customerEmail: varchar("customerEmail", { length: 320 }).notNull(),
  paidAmount: integer("paidAmount"),
  refundedAmount: integer("refundedAmount").default(0).notNull(),
  paidAt: ts("paidAt"),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
}, table => [
  index("orders_user_idx").on(table.userId),
  index("orders_course_idx").on(table.courseId),
  index("orders_payment_intent_idx").on(table.stripePaymentIntentId),
  index("orders_status_idx").on(table.paymentStatus),
]);

export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;

/** Stripe event IDs make webhook processing idempotent across retries. */
export const stripeWebhookEvents = pgTable("stripe_webhook_events", {
  id: varchar("id", { length: 255 }).primaryKey(),
  type: varchar("type", { length: 100 }).notNull(),
  processedAt: ts("processedAt").defaultNow().notNull(),
});

/**
 * User progress tracking
 */
export const userProgress = pgTable("user_progress", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  userId: integer("userId").notNull(),
  moduleId: integer("moduleId").notNull(),
  courseId: integer("courseId").notNull(),
  completed: boolean("completed").default(false).notNull(),
  completedAt: ts("completedAt"),
  xpEarned: integer("xpEarned").default(0).notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

export type UserProgress = typeof userProgress.$inferSelect;
export type InsertUserProgress = typeof userProgress.$inferInsert;

/**
 * User achievements and badges
 */
export const achievements = pgTable("achievements", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  userId: integer("userId").notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  icon: varchar("icon", { length: 50 }),
  xpAwarded: integer("xpAwarded").default(0).notNull(),
  earnedAt: ts("earnedAt").defaultNow().notNull(),
});

export type Achievement = typeof achievements.$inferSelect;
export type InsertAchievement = typeof achievements.$inferInsert;

/**
 * Automation templates
 */
export const templates = pgTable("templates", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  category: text("category", { enum: ["business", "education", "faith", "creator", "general"] }).notNull(),
  thumbnail: text("thumbnail"),
  price: integer("price").default(0).notNull(),
  isFree: boolean("isFree").default(true).notNull(),
  rating: integer("rating").default(0),
  usageCount: integer("usageCount").default(0).notNull(),
  integrations: text("integrations"),
  setupSteps: text("setupSteps"),
  createdBy: integer("createdBy").notNull(),
  isPublished: boolean("isPublished").default(false).notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

export type Template = typeof templates.$inferSelect;
export type InsertTemplate = typeof templates.$inferInsert;

/**
 * Template deployments
 */
export const templateDeployments = pgTable("template_deployments", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  userId: integer("userId").notNull(),
  templateId: integer("templateId").notNull(),
  status: text("status", { enum: ["active", "paused", "stopped"] }).default("active").notNull(),
  configuration: text("configuration"),
  deployedAt: ts("deployedAt").defaultNow().notNull(),
  lastUsedAt: ts("lastUsedAt"),
});

export type TemplateDeployment = typeof templateDeployments.$inferSelect;
export type InsertTemplateDeployment = typeof templateDeployments.$inferInsert;

/**
 * Blog categories
 */
export const blogCategories = pgTable("blog_categories", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  description: text("description"),
  createdAt: ts("createdAt").defaultNow().notNull(),
});

export type BlogCategory = typeof blogCategories.$inferSelect;
export type InsertBlogCategory = typeof blogCategories.$inferInsert;

/**
 * Blog posts
 */
export const blogPosts = pgTable("blog_posts", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  excerpt: text("excerpt"),
  content: text("content").notNull(),
  coverImage: text("coverImage"),
  authorId: integer("authorId").notNull(),
  categoryId: integer("categoryId").notNull(),
  tags: text("tags"),
  publishedAt: ts("publishedAt"),
  views: integer("views").default(0).notNull(),
  readTime: integer("readTime").default(5).notNull(),
  isPublished: boolean("isPublished").default(false).notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

export type BlogPost = typeof blogPosts.$inferSelect;
export type InsertBlogPost = typeof blogPosts.$inferInsert;

/**
 * Blog comments
 */
export const blogComments = pgTable("blog_comments", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  postId: integer("postId").notNull(),
  userId: integer("userId").notNull(),
  content: text("content").notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

export type BlogComment = typeof blogComments.$inferSelect;
export type InsertBlogComment = typeof blogComments.$inferInsert;

/**
 * Marketplace products (DEPRECATED - Replaced by Blog)
 */
/* export const products = pgTable("products", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  category: text("category", { enum: ["tool", "template", "course", "certification", "ebook", "plugin"] }).notNull(),
  thumbnail: text("thumbnail"),
  price: integer("price").notNull(),
  stripePriceId: varchar("stripePriceId", { length: 255 }),
  stripeProductId: varchar("stripeProductId", { length: 255 }),
  type: text("type", { enum: ["digital", "service", "subscription"] }).notNull(),
  downloadUrl: text("downloadUrl"),
  rating: integer("rating").default(0),
  salesCount: integer("salesCount").default(0).notNull(),
  sellerId: integer("sellerId").notNull(),
  isPublished: boolean("isPublished").default(false).notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert; */

/**
 * Orders (DEPRECATED - Replaced by Blog)
 */
/* export const orders = pgTable("orders", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  userId: integer("userId").notNull(),
  stripeSessionId: varchar("stripeSessionId", { length: 255 }),
  stripePaymentIntentId: varchar("stripePaymentIntentId", { length: 255 }),
  totalAmount: integer("totalAmount").notNull(),
  status: text("status", { enum: ["pending", "completed", "failed", "refunded"] }).default("pending").notNull(),
  items: text("items"),
  createdAt: ts("createdAt").defaultNow().notNull(),
  completedAt: ts("completedAt"),
});

export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert; */

/**
 * Notifications
 */
export const notifications = pgTable("notifications", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  userId: integer("userId").notNull(),
  type: text("type", { enum: ["achievement", "event", "reply", "challenge", "system"] }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message"),
  link: text("link"),
  isRead: boolean("isRead").default(false).notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
});

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;

/**
 * Community posts
 */
export const communityPosts = pgTable("community_posts", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  userId: integer("userId").notNull(),
  category: text("category", { enum: ["business", "education", "faith", "creator", "general"] }).notNull(),
  content: text("content").notNull(),
  attachments: text("attachments"),
  tags: text("tags"),
  isPinned: boolean("isPinned").default(false).notNull(),
  likeCount: integer("likeCount").default(0).notNull(),
  commentCount: integer("commentCount").default(0).notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

export type CommunityPost = typeof communityPosts.$inferSelect;
export type InsertCommunityPost = typeof communityPosts.$inferInsert;

/**
 * Community comments
 */
export const communityComments = pgTable("community_comments", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  postId: integer("postId").notNull(),
  userId: integer("userId").notNull(),
  content: text("content").notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

export type CommunityComment = typeof communityComments.$inferSelect;
export type InsertCommunityComment = typeof communityComments.$inferInsert;

/**
 * Post likes
 */
export const postLikes = pgTable("post_likes", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  postId: integer("postId").notNull(),
  userId: integer("userId").notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
});

export type PostLike = typeof postLikes.$inferSelect;
export type InsertPostLike = typeof postLikes.$inferInsert;

/**
 * Live events
 */
export const liveEvents = pgTable("live_events", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  category: text("category", { enum: ["business", "education", "faith", "creator", "general"] }).notNull(),
  eventDate: ts("eventDate").notNull(),
  duration: integer("duration").default(60).notNull(),
  meetingLink: text("meetingLink"),
  thumbnail: text("thumbnail"),
  hostId: integer("hostId").notNull(),
  attendeeCount: integer("attendeeCount").default(0).notNull(),
  maxAttendees: integer("maxAttendees"),
  isPublished: boolean("isPublished").default(false).notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

export type LiveEvent = typeof liveEvents.$inferSelect;
export type InsertLiveEvent = typeof liveEvents.$inferInsert;

/**
 * Event RSVPs
 */
export const eventRsvps = pgTable("event_rsvps", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  eventId: integer("eventId").notNull(),
  userId: integer("userId").notNull(),
  status: text("status", { enum: ["going", "interested", "not_going"] }).default("going").notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
});

export type EventRsvp = typeof eventRsvps.$inferSelect;
export type InsertEventRsvp = typeof eventRsvps.$inferInsert;

/**
 * Consultation bookings
 */
export const consultations = pgTable("consultations", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  userId: integer("userId").notNull(),
  consultantId: integer("consultantId").notNull(),
  serviceType: varchar("serviceType", { length: 100 }).notNull(),
  scheduledDate: ts("scheduledDate").notNull(),
  duration: integer("duration").default(60).notNull(),
  status: text("status", { enum: ["pending", "confirmed", "completed", "cancelled"] }).default("pending").notNull(),
  meetingLink: text("meetingLink"),
  notes: text("notes"),
  amount: integer("amount"),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

export type Consultation = typeof consultations.$inferSelect;
export type InsertConsultation = typeof consultations.$inferInsert;

/**
 * Certificates
 */
export const certificates = pgTable("certificates", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  userId: integer("userId").notNull(),
  courseId: integer("courseId").notNull(),
  certificateId: varchar("certificateId", { length: 100 }).notNull().unique(),
  studentName: varchar("studentName", { length: 255 }).notNull(),
  courseName: varchar("courseName", { length: 255 }).notNull(),
  instructorName: varchar("instructorName", { length: 255 }),
  completionDate: ts("completionDate").notNull(),
  pdfUrl: text("pdfUrl"),
  issuedAt: ts("issuedAt").defaultNow().notNull(),
});

export type Certificate = typeof certificates.$inferSelect;
export type InsertCertificate = typeof certificates.$inferInsert;

/**
 * Newsletter subscribers
 */
export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  status: text("status", { enum: ["active", "unsubscribed"] }).default("active").notNull(),
  // Content category preferences
  prefAiNews: boolean("prefAiNews").default(true).notNull(),
  prefCourseUpdates: boolean("prefCourseUpdates").default(true).notNull(),
  prefEvents: boolean("prefEvents").default(true).notNull(),
  prefTips: boolean("prefTips").default(true).notNull(),
  // Preference management token for email-based access
  preferencesToken: varchar("preferencesToken", { length: 64 }),
  subscribedAt: ts("subscribedAt").defaultNow().notNull(),
  unsubscribedAt: ts("unsubscribedAt"),
});

export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
export type InsertNewsletterSubscriber = typeof newsletterSubscribers.$inferInsert;


/**
 * Email Events - for tracking email analytics (opens, clicks, bounces, etc.)
 */
export const emailEvents = pgTable("email_events", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  messageId: varchar("messageId", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  eventType: text("eventType", { enum: [
    "processed",
    "dropped",
    "delivered",
    "deferred",
    "bounce",
    "open",
    "click",
    "spamreport",
    "unsubscribe",
    "group_unsubscribe",
    "group_resubscribe"
  ] }).notNull(),
  templateType: varchar("templateType", { length: 50 }), // welcome, preference_confirmation, password_reset, event_registration
  url: text("url"), // For click events
  userAgent: text("userAgent"),
  ip: varchar("ip", { length: 45 }),
  reason: text("reason"), // For bounce/drop events
  timestamp: ts("timestamp").notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
});

export type EmailEvent = typeof emailEvents.$inferSelect;
export type InsertEmailEvent = typeof emailEvents.$inferInsert;


// Email Campaigns
export const emailCampaigns = pgTable("email_campaigns", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  name: varchar("name", { length: 255 }).notNull(),
  subject: varchar("subject", { length: 500 }).notNull(),
  templateType: varchar("templateType", { length: 50 }).notNull(), // newsletter, announcement, promotion, event_invite, custom
  htmlContent: text("htmlContent").notNull(),
  textContent: text("textContent"),
  recipientFilter: varchar("recipientFilter", { length: 50 }).notNull(), // all, ai_news, course_updates, events, tips
  status: varchar("status", { length: 20 }).notNull().default("draft"), // draft, scheduled, sending, sent, cancelled, failed
  scheduledAt: ts("scheduledAt"),
  startedAt: ts("startedAt"),
  completedAt: ts("completedAt"),
  totalRecipients: integer("totalRecipients").default(0).notNull(),
  sentCount: integer("sentCount").default(0).notNull(),
  failedCount: integer("failedCount").default(0).notNull(),
  createdBy: integer("createdBy").notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
});

export type EmailCampaign = typeof emailCampaigns.$inferSelect;
export type InsertEmailCampaign = typeof emailCampaigns.$inferInsert;

// Campaign Recipients
export const campaignRecipients = pgTable("campaign_recipients", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  campaignId: integer("campaignId").notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("pending"), // pending, sent, failed, bounced
  messageId: varchar("messageId", { length: 255 }),
  sentAt: ts("sentAt"),
  error: text("error"),
  createdAt: ts("createdAt").defaultNow().notNull(),
});

export type CampaignRecipient = typeof campaignRecipients.$inferSelect;
export type InsertCampaignRecipient = typeof campaignRecipients.$inferInsert;


// ── Webinars ──────────────────────────────────────────────────────────────
// These four tables already exist in Supabase (supabase/001_webinar.sql) with
// snake_case columns. The definitions below map to those columns exactly; the
// first migration only adds the extra columns the platform uses.

export const webinars = pgTable("webinars", {
  id: bigint("id", { mode: "number" }).primaryKey().generatedByDefaultAsIdentity(),
  title: text("title").notNull(),
  slug: text("slug").notNull(),
  subtitle: text("subtitle"),
  description: text("description"),
  format: text("format").notNull().default("Free live online webinar"),
  speakerName: text("speaker_name"),
  speakerTitle: text("speaker_title"),
  speakerBiography: text("speaker_biography"),
  speakerImageUrl: text("speaker_image_url"),
  eventStartAt: ts("event_start_at"),
  eventEndAt: ts("event_end_at"),
  registrationOpensAt: ts("registration_opens_at"),
  registrationClosesAt: ts("registration_closes_at"),
  timezone: text("timezone").notNull().default("Europe/London"),
  meetingProvider: text("meeting_provider"),
  meetingUrl: text("meeting_url"),
  meetingId: text("meeting_id"),
  meetingPassword: text("meeting_password"),
  maximumAttendees: integer("maximum_attendees"),
  status: text("status", { enum: ["draft", "published", "registration_closed", "live", "completed", "cancelled"] }).default("draft").notNull(),
  recordingAvailable: boolean("recording_available").default(false).notNull(),
  recordingUrl: text("recording_url"),
  masterclassUrl: text("masterclass_url"),
  confirmationEmailEnabled: boolean("confirmation_email_enabled").default(true).notNull(),
  twoDayReminderEnabled: boolean("two_day_reminder_enabled").default(true).notNull(),
  oneHourReminderEnabled: boolean("one_hour_reminder_enabled").default(true).notNull(),
  followUpEnabled: boolean("follow_up_enabled").default(true).notNull(),
  createdAt: ts("created_at").defaultNow().notNull(),
  updatedAt: ts("updated_at").defaultNow().$onUpdate(() => new Date()).notNull(),
}, table => [
  uniqueIndex("webinars_slug_unique").on(table.slug),
  index("webinars_status_start_idx").on(table.status, table.eventStartAt),
]);

// Webinar registrations. Legacy display fields remain nullable for registrations
// created by the previous single-event implementation.
export const webinarRegistrations = pgTable("webinar_registrations", {
  id: bigint("id", { mode: "number" }).primaryKey().generatedByDefaultAsIdentity(),
  webinarId: bigint("webinar_id", { mode: "number" }).references(() => webinars.id, { onDelete: "cascade" }),
  firstName: text("first_name"),
  lastName: text("last_name"),
  fullName: text("full_name"),
  email: text("email").notNull(),
  emailNormalised: text("email_normalised"),
  phone: text("phone"),
  organisation: text("organisation"),
  role: text("role"),
  automationGoal: text("automation_goal"),
  eventConsent: boolean("event_consent").default(false).notNull(),
  eventConsentAt: ts("event_consent_at"),
  marketingConsent: boolean("marketing_consent").default(false).notNull(),
  marketingConsentAt: ts("marketing_consent_at"),
  registrationStatus: text("registration_status", { enum: ["registered", "waitlisted", "cancelled", "attended", "no_show"] }).default("registered").notNull(),
  utmSource: text("utm_source"),
  utmMedium: text("utm_medium"),
  utmCampaign: text("utm_campaign"),
  utmContent: text("utm_content"),
  utmTerm: text("utm_term"),
  referrerUrl: text("referrer_url"),
  landingPage: text("landing_page"),
  userAgent: text("user_agent"),
  ipHash: text("ip_hash"),
  unsubscribeToken: text("unsubscribe_token"),
  confirmationToken: text("confirmation_token"),
  // Legacy columns retained for backwards compatibility.
  name: text("name"),
  company: text("company"),
  webinarTitle: text("webinar_title"),
  webinarDate: text("webinar_date"),
  confirmationSent: boolean("confirmation_sent").default(false).notNull(),
  attended: boolean("attended").default(false).notNull(),
  reminderSent: boolean("reminder_sent").default(false).notNull(),
  createdAt: ts("created_at").defaultNow().notNull(),
  updatedAt: ts("updated_at").defaultNow().$onUpdate(() => new Date()).notNull(),
}, table => [
  uniqueIndex("webinar_registration_email_unique").on(table.webinarId, table.emailNormalised),
  index("webinar_registration_status_idx").on(table.webinarId, table.registrationStatus),
  index("webinar_registration_created_idx").on(table.createdAt),
  uniqueIndex("webinar_registration_unsubscribe_unique").on(table.unsubscribeToken),
  uniqueIndex("webinar_registration_confirmation_unique").on(table.confirmationToken),
]);

export type WebinarRegistration = typeof webinarRegistrations.$inferSelect;
export type InsertWebinarRegistration = typeof webinarRegistrations.$inferInsert;

export const webinarEmailQueue = pgTable("webinar_email_queue", {
  id: bigint("id", { mode: "number" }).primaryKey().generatedByDefaultAsIdentity(),
  webinarId: bigint("webinar_id", { mode: "number" }).notNull().references(() => webinars.id, { onDelete: "cascade" }),
  registrationId: bigint("registration_id", { mode: "number" }).notNull().references(() => webinarRegistrations.id, { onDelete: "cascade" }),
  emailType: text("email_type", { enum: ["confirmation", "reminder_2_days", "reminder_1_hour", "webinar_live", "follow_up_attended", "follow_up_no_show"] }).notNull(),
  scheduledFor: ts("scheduled_for").notNull(),
  status: text("status", { enum: ["pending", "processing", "sent", "delivered", "failed", "cancelled"] }).default("pending").notNull(),
  attemptCount: integer("attempt_count").default(0).notNull(),
  provider: text("provider").default("brevo"),
  providerMessageId: text("provider_message_id"),
  lastError: text("last_error"),
  processingStartedAt: ts("processing_started_at"),
  sentAt: ts("sent_at"),
  deliveredAt: ts("delivered_at"),
  failedAt: ts("failed_at"),
  createdAt: ts("created_at").defaultNow().notNull(),
  updatedAt: ts("updated_at").defaultNow().$onUpdate(() => new Date()).notNull(),
}, table => [
  uniqueIndex("webinar_email_registration_type_unique").on(table.registrationId, table.emailType),
  index("webinar_email_due_idx").on(table.status, table.scheduledFor),
  index("webinar_email_webinar_idx").on(table.webinarId),
  index("webinar_email_registration_idx").on(table.registrationId),
  index("webinar_email_type_idx").on(table.emailType),
]);

export const webinarEmailEvents = pgTable("webinar_email_events", {
  id: bigint("id", { mode: "number" }).primaryKey().generatedByDefaultAsIdentity(),
  emailQueueId: bigint("email_queue_id", { mode: "number" }).references(() => webinarEmailQueue.id, { onDelete: "set null" }),
  registrationId: bigint("registration_id", { mode: "number" }).notNull().references(() => webinarRegistrations.id, { onDelete: "cascade" }),
  webinarId: bigint("webinar_id", { mode: "number" }).notNull().references(() => webinars.id, { onDelete: "cascade" }),
  eventType: text("event_type", { enum: ["queued", "processing", "sent", "delivered", "opened", "clicked", "bounced", "complained", "failed", "unsubscribed"] }).notNull(),
  providerEventId: text("provider_event_id"),
  eventData: jsonb("event_data"),
  createdAt: ts("created_at").defaultNow().notNull(),
}, table => [
  index("webinar_event_queue_idx").on(table.emailQueueId),
  index("webinar_event_registration_idx").on(table.registrationId),
  index("webinar_event_webinar_idx").on(table.webinarId),
  uniqueIndex("webinar_event_provider_unique").on(table.providerEventId),
]);

export type Webinar = typeof webinars.$inferSelect;
export type InsertWebinar = typeof webinars.$inferInsert;
export type WebinarEmailQueueItem = typeof webinarEmailQueue.$inferSelect;
export type WebinarEmailEvent = typeof webinarEmailEvents.$inferSelect;

// ── MakZeon v2: testimonials, products and masterclass bookings ─────────────

/** Testimonials are shown publicly only when approved and consent is recorded. */
export const testimonials = pgTable("testimonials", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  name: varchar("name", { length: 120 }).notNull(),
  role: varchar("role", { length: 160 }),
  organisation: varchar("organisation", { length: 160 }),
  quote: text("quote").notNull(),
  context: varchar("context", { length: 160 }),
  consentToPublish: boolean("consentToPublish").default(false).notNull(),
  status: text("status", { enum: ["draft", "published", "archived"] }).default("draft").notNull(),
  displayOrder: integer("displayOrder").default(0).notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
}, table => [index("testimonials_status_idx").on(table.status, table.displayOrder)]);

export type Testimonial = typeof testimonials.$inferSelect;

/** MakZeon products and their availability, editable by admins. */
export const products = pgTable("products", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  slug: varchar("slug", { length: 80 }).notNull(),
  name: varchar("name", { length: 120 }).notNull(),
  summary: text("summary").notNull(),
  url: varchar("url", { length: 500 }),
  availability: text("availability", { enum: ["available", "pilot", "in_development"] }).default("in_development").notNull(),
  status: text("status", { enum: ["draft", "published", "archived"] }).default("draft").notNull(),
  waitlistEnabled: boolean("waitlistEnabled").default(true).notNull(),
  displayOrder: integer("displayOrder").default(0).notNull(),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
}, table => [uniqueIndex("products_slug_unique").on(table.slug)]);

export type Product = typeof products.$inferSelect;

export const productWaitlist = pgTable("product_waitlist", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  productId: integer("productId").notNull().references(() => products.id, { onDelete: "cascade" }),
  email: varchar("email", { length: 320 }).notNull(),
  name: varchar("name", { length: 120 }),
  createdAt: ts("createdAt").defaultNow().notNull(),
}, table => [uniqueIndex("product_waitlist_unique").on(table.productId, table.email)]);

/** Masterclass and workshop bookings paid through Stripe (GBP) or Paystack (NGN). */
export const masterclassBookings = pgTable("masterclass_bookings", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  reference: varchar("reference", { length: 64 }).notNull(),
  masterclassId: varchar("masterclassId", { length: 80 }).notNull(),
  masterclassTitle: varchar("masterclassTitle", { length: 200 }).notNull(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 40 }),
  seats: integer("seats").default(1).notNull(),
  provider: text("provider", { enum: ["stripe", "paystack", "paypal", "bank_transfer"] }).notNull(),
  currency: varchar("currency", { length: 3 }).notNull(),
  amount: integer("amount").notNull(),
  status: text("status", { enum: ["pending", "paid", "failed", "cancelled"] }).default("pending").notNull(),
  providerSessionId: varchar("providerSessionId", { length: 255 }),
  providerPaymentId: varchar("providerPaymentId", { length: 255 }),
  userId: integer("userId").references(() => users.id, { onDelete: "set null" }),
  confirmationEmailSentAt: ts("confirmationEmailSentAt"),
  /** Bank transfer: when the customer told us they had sent the money. */
  transferReportedAt: ts("transferReportedAt"),
  paidAt: ts("paidAt"),
  createdAt: ts("createdAt").defaultNow().notNull(),
  updatedAt: ts("updatedAt").defaultNow().$onUpdate(() => new Date()).notNull(),
}, table => [
  uniqueIndex("masterclass_bookings_reference_unique").on(table.reference),
  index("masterclass_bookings_email_idx").on(table.email),
  index("masterclass_bookings_status_idx").on(table.status),
]);

export type MasterclassBooking = typeof masterclassBookings.$inferSelect;
