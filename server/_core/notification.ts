import { TRPCError } from "@trpc/server";
import sgMail from "@sendgrid/mail";
import { ENV } from "./env";

/** Sends the owner notification by email through SendGrid when the Manus service is absent. */
async function emailOwnerFallback(title: string, content: string): Promise<boolean> {
  const apiKey = process.env.SENDGRID_API_KEY;
  const to = process.env.OWNER_NOTIFICATION_EMAIL || process.env.EMAIL_REPLY_TO || "info@makzeon.com";
  const from = process.env.SENDGRID_SENDER_EMAIL || process.env.EMAIL_FROM_ADDRESS || "info@makzeon.com";
  if (!apiKey) {
    console.warn(`[Notification] No notification service or SendGrid key configured; not delivered: ${title}`);
    return false;
  }
  try {
    sgMail.setApiKey(apiKey);
    await sgMail.send({ to, from: { email: from, name: "MakZeon Website" }, subject: title, text: content });
    return true;
  } catch (error) {
    console.warn("[Notification] Owner email failed:", error);
    return false;
  }
}

export type NotificationPayload = {
  title: string;
  content: string;
};

const TITLE_MAX_LENGTH = 1200;
const CONTENT_MAX_LENGTH = 20000;

const trimValue = (value: string): string => value.trim();
const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

const buildEndpointUrl = (baseUrl: string): string => {
  const normalizedBase = baseUrl.endsWith("/")
    ? baseUrl
    : `${baseUrl}/`;
  return new URL(
    "webdevtoken.v1.WebDevService/SendNotification",
    normalizedBase
  ).toString();
};

const validatePayload = (input: NotificationPayload): NotificationPayload => {
  if (!isNonEmptyString(input.title)) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Notification title is required.",
    });
  }
  if (!isNonEmptyString(input.content)) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Notification content is required.",
    });
  }

  const title = trimValue(input.title);
  const content = trimValue(input.content);

  if (title.length > TITLE_MAX_LENGTH) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `Notification title must be at most ${TITLE_MAX_LENGTH} characters.`,
    });
  }

  if (content.length > CONTENT_MAX_LENGTH) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `Notification content must be at most ${CONTENT_MAX_LENGTH} characters.`,
    });
  }

  return { title, content };
};

/**
 * Dispatches a project-owner notification through the Manus Notification Service.
 * Returns `true` if the request was accepted, `false` when the upstream service
 * cannot be reached (callers can fall back to email/slack). Validation errors
 * bubble up as TRPC errors so callers can fix the payload.
 */
export async function notifyOwner(
  payload: NotificationPayload
): Promise<boolean> {
  const { title, content } = validatePayload(payload);

  // Outside Manus hosting (for example on Netlify) the notification service is not
  // configured. Email the owner instead, and never fail the visitor's request.
  if (!ENV.forgeApiUrl || !ENV.forgeApiKey) {
    return emailOwnerFallback(title, content);
  }

  const endpoint = buildEndpointUrl(ENV.forgeApiUrl);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        accept: "application/json",
        authorization: `Bearer ${ENV.forgeApiKey}`,
        "content-type": "application/json",
        "connect-protocol-version": "1",
      },
      body: JSON.stringify({ title, content }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.warn(
        `[Notification] Failed to notify owner (${response.status} ${response.statusText})${
          detail ? `: ${detail}` : ""
        }`
      );
      return false;
    }

    return true;
  } catch (error) {
    console.warn("[Notification] Error calling notification service:", error);
    return false;
  }
}
