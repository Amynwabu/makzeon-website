/**
 * Brevo transactional email — the single email provider for MakZeon.
 * Used by newsletter, owner notifications, password/event emails and webinars.
 */

export type BrevoAttachment = { name: string; content: string /* base64 */ };

export type BrevoMessage = {
  to: string | string[];
  subject: string;
  text?: string;
  html?: string;
  senderName?: string;
  senderEmail?: string;
  replyTo?: string;
  attachments?: BrevoAttachment[];
};

const BREVO_URL = "https://api.brevo.com/v3";
let senderLookup: Promise<string> | undefined;

function apiKey() {
  return process.env.BREVO_API_KEY;
}

export function isBrevoConfigured() {
  return Boolean(apiKey());
}

/** Sender address: EMAIL_FROM_ADDRESS, BREVO_SENDER_EMAIL, or the first active sender in Brevo. */
export async function getBrevoSenderEmail(): Promise<string> {
  const configured = process.env.EMAIL_FROM_ADDRESS ?? process.env.BREVO_SENDER_EMAIL;
  if (configured) return configured;
  const key = apiKey();
  if (!key) throw new Error("Brevo is not configured");
  senderLookup ??= fetch(`${BREVO_URL}/senders`, {
    headers: { accept: "application/json", "api-key": key },
  }).then(async response => {
    const body = (await response.json().catch(() => ({}))) as {
      senders?: Array<{ email?: string; active?: boolean }>;
      message?: string;
    };
    if (!response.ok) throw new Error(body.message || `Brevo sender lookup failed (${response.status})`);
    const sender = body.senders?.find(candidate => candidate.active && candidate.email);
    if (!sender?.email) {
      throw new Error("Brevo has no active sender. Configure BREVO_SENDER_EMAIL or verify a sender in Brevo.");
    }
    return sender.email;
  });
  return senderLookup;
}

/** Sends one transactional email. Returns Brevo's message id; throws on failure. */
export async function sendBrevoEmail(message: BrevoMessage): Promise<string | null> {
  const key = apiKey();
  if (!key) throw new Error("Brevo is not configured");
  if (!message.text && !message.html) throw new Error("Email needs text or HTML content");

  const senderEmail = message.senderEmail ?? (await getBrevoSenderEmail());
  const replyTo = message.replyTo ?? process.env.EMAIL_REPLY_TO;
  const recipients = Array.isArray(message.to) ? message.to : [message.to];

  const response = await fetch(`${BREVO_URL}/smtp/email`, {
    method: "POST",
    headers: { accept: "application/json", "api-key": key, "content-type": "application/json" },
    body: JSON.stringify({
      sender: { email: senderEmail, name: message.senderName ?? process.env.EMAIL_FROM_NAME ?? "MakZeon" },
      replyTo: replyTo ? { email: replyTo } : undefined,
      to: recipients.map(email => ({ email })),
      subject: message.subject,
      textContent: message.text,
      htmlContent: message.html,
      attachment: message.attachments?.length ? message.attachments : undefined,
    }),
  });
  const body = (await response.json().catch(() => ({}))) as { messageId?: string; message?: string };
  if (!response.ok) throw new Error(body.message || `Brevo delivery failed (${response.status})`);
  return body.messageId ?? null;
}

/** Lightweight key check (no email sent). */
export async function validateBrevoConfig(): Promise<{ valid: boolean; error?: string }> {
  const key = apiKey();
  if (!key) return { valid: false, error: "Brevo API key not configured" };
  try {
    const response = await fetch(`${BREVO_URL}/account`, { headers: { accept: "application/json", "api-key": key } });
    return response.ok ? { valid: true } : { valid: false, error: `Invalid API key (${response.status})` };
  } catch (error) {
    return { valid: false, error: error instanceof Error ? error.message : String(error) };
  }
}
