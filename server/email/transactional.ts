import { isBrevoConfigured, sendBrevoEmail } from "../_core/brevo";

/**
 * Branded transactional emails (booking, enrolment, payment, consultation).
 * Sending never throws: a failed email is logged and must not break the request
 * that triggered it.
 */
export type TransactionalEmail = {
  to: string;
  subject: string;
  heading: string;
  paragraphs: string[];
  details?: Array<[label: string, value: string]>;
  cta?: { label: string; url: string };
};

const escape = (value: string) =>
  value.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function siteUrl() {
  return (process.env.SITE_URL || process.env.APP_URL || "https://makzeon.com").replace(/\/$/, "");
}

export function renderTransactional(email: TransactionalEmail) {
  const rows = (email.details ?? [])
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#6b6b74">${escape(k)}</td><td style="padding:6px 0;color:#111">${escape(v)}</td></tr>`)
    .join("");
  const html = `<!doctype html><html><body style="margin:0;background:#f4f7ea;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden">
<tr><td style="background:#07100b;padding:20px 28px;color:#ffffff;font-weight:800;letter-spacing:.14em">MAKZEON</td></tr>
<tr><td style="padding:28px">
<h1 style="margin:0 0 16px;font-size:22px;color:#111">${escape(email.heading)}</h1>
${email.paragraphs.map(p => `<p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#333">${escape(p)}</p>`).join("")}
${rows ? `<table role="presentation" style="margin:8px 0 18px;font-size:14px">${rows}</table>` : ""}
${email.cta ? `<p style="margin:20px 0"><a href="${escape(email.cta.url)}" style="background:#859d30;color:#07100b;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:8px;display:inline-block">${escape(email.cta.label)}</a></p>` : ""}
<p style="margin:24px 0 0;font-size:13px;color:#6b6b74">Questions? Reply to this email or write to office@makzeon.com.</p>
</td></tr>
<tr><td style="padding:16px 28px;background:#f7f8f5;font-size:12px;color:#6b6b74">MAKZEON · Transforming intelligence into practical impact.</td></tr>
</table></td></tr></table></body></html>`;
  const text = [
    email.heading,
    "",
    ...email.paragraphs,
    "",
    ...(email.details ?? []).map(([k, v]) => `${k}: ${v}`),
    email.cta ? `\n${email.cta.label}: ${email.cta.url}` : "",
    "\nQuestions? Reply to this email or write to office@makzeon.com.",
  ].join("\n");
  return { html, text };
}

export async function sendTransactional(email: TransactionalEmail): Promise<boolean> {
  if (!isBrevoConfigured()) {
    console.warn(`[email] Brevo not configured; not sent: ${email.subject}`);
    return false;
  }
  try {
    const { html, text } = renderTransactional(email);
    await sendBrevoEmail({ to: email.to, subject: email.subject, html, text });
    return true;
  } catch (error) {
    console.warn(`[email] Failed to send "${email.subject}"`, error);
    return false;
  }
}

export function formatMoney(amountMinor: number, currency: string) {
  const code = currency.toUpperCase();
  return new Intl.NumberFormat(code === "NGN" ? "en-NG" : "en-GB", { style: "currency", currency: code }).format(amountMinor / 100);
}

const firstName = (name?: string | null) => (name?.trim().split(/\s+/)[0] || "there");

export function sendCourseEnrolmentEmail(input: { to: string; name?: string | null; courseTitle: string; courseId: number; paid?: { amount: number; currency: string } }) {
  return sendTransactional({
    to: input.to,
    subject: input.paid ? `Payment received: ${input.courseTitle}` : `You're enrolled: ${input.courseTitle}`,
    heading: `Welcome to ${input.courseTitle}, ${firstName(input.name)}`,
    paragraphs: [
      input.paid
        ? "Thank you for your payment. Your enrolment is confirmed and the course is ready in My Learning."
        : "Your enrolment is confirmed. You can start whenever you're ready, and your progress is saved as you go.",
    ],
    details: [
      ["Course", input.courseTitle],
      ...(input.paid ? ([["Amount paid", formatMoney(input.paid.amount, input.paid.currency)]] as Array<[string, string]>) : []),
    ],
    cta: { label: "Start learning", url: `${siteUrl()}/courses/${input.courseId}` },
  });
}

export function sendConsultationAcknowledgement(input: { to: string; name: string; organisation?: string | null }) {
  return sendTransactional({
    to: input.to,
    subject: "We've received your consultation request",
    heading: `Thank you, ${firstName(input.name)}`,
    paragraphs: [
      `We've received your consultation request${input.organisation ? ` for ${input.organisation}` : ""}.`,
      "Dr Amaka Adiuku or a member of the MakZeon team will reply within two working days to arrange a time.",
    ],
    cta: { label: "Explore our services", url: `${siteUrl()}/services` },
  });
}

/** Tells a customer how to pay by bank transfer, with the amount and the reference to quote. */
export function sendTransferInstructions(input: {
  to: string;
  name: string;
  masterclass: { title: string; sessions: string[] };
  seats: number;
  amount: number;
  currency: string;
  reference: string;
  bank: Array<[string, string]> | null;
}) {
  return sendTransactional({
    to: input.to,
    subject: `How to pay for ${input.masterclass.title}`,
    heading: `Your seat is reserved, ${firstName(input.name)}`,
    paragraphs: [
      `To confirm your place on ${input.masterclass.title}, please send the amount below by bank transfer and use your booking reference as the payment reference.`,
      input.bank
        ? "We'll email your confirmation as soon as the money arrives. Transfers usually reach us within one working day."
        : "We'll email you our bank details within one working day. Once the money arrives, we'll send your confirmation.",
    ],
    details: [
      ["Amount", formatMoney(input.amount, input.currency)],
      ["Payment reference", input.reference],
      ["Seats", String(input.seats)],
      ...(input.bank ?? []),
    ],
    cta: { label: "View payment details", url: `${siteUrl()}/pay/transfer?reference=${input.reference}` },
  });
}

/**
 * Sent when the customer asks for it after a payment did not go through: their registration is
 * kept, and the email gives them a one-click way back to finish, plus other ways to pay.
 */
export function sendPaymentIssueEmail(input: {
  to: string;
  name: string;
  masterclassTitle: string;
  masterclassId: string;
  seats: number;
  amount: number;
  currency: string;
  reference: string;
  when?: string | null;
}) {
  return sendTransactional({
    to: input.to,
    subject: `Your payment for ${input.masterclassTitle} didn't go through`,
    heading: `We've saved your registration, ${firstName(input.name)}`,
    paragraphs: [
      `Your payment for ${input.masterclassTitle} wasn't completed, so you haven't been charged. Your registration is saved, and you can finish booking whenever you're ready.`,
      "If your card was declined, you can try again, pay with PayPal, or pay by bank transfer if it's available. If money did leave your account, please don't pay again — reply to this email with your reference and we'll sort it out.",
    ],
    details: [
      ["Masterclass", input.masterclassTitle],
      ...(input.when ? ([["When", input.when]] as Array<[string, string]>) : []),
      ["Seats", String(input.seats)],
      ["Amount", formatMoney(input.amount, input.currency)],
      ["Your reference", input.reference],
    ],
    cta: { label: "Finish my booking", url: `${siteUrl()}/pay?masterclass=${encodeURIComponent(input.masterclassId)}` },
  });
}
