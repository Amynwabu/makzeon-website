/**
 * Paid masterclasses: the single source of truth for what can be bought and for how much.
 * Both the payment page and the Netlify checkout functions read this file, so the
 * server always charges the price listed here, never an amount sent by the browser.
 *
 * Prices are in the smallest unit: pence for GBP (Stripe), kobo for NGN (Paystack).
 * Session times are stored in UTC; UK times are GMT in January (Lagos is one hour ahead).
 */
export type Masterclass = {
  id: string;
  title: string;
  summary: string;
  duration: string;
  format: string;
  icon: string;
  /** Price in pence, charged through Stripe. */
  priceGbp: number;
  /** Price in kobo, charged through Paystack. */
  priceNgn: number;
  /** Live session start times (ISO, UTC). Empty when dates are still to be announced. */
  sessions: string[];
  /** Length of each session in minutes. */
  sessionMinutes: number;
  /** Promoted on the homepage. */
  featured?: boolean;
  /** Its own page, if it has one. */
  pageHref?: string;
  /** Headline and outcomes for its page and the homepage promotion. */
  headline?: string;
  outcomes?: string[];
};

export const masterclasses: Masterclass[] = [
  {
    id: "ai-masterclass-2027",
    title: "AI Masterclass Series 2027",
    headline: "Don't just learn AI. Put it to work.",
    summary: "Practical AI for individuals, professionals and small businesses, led by Dr Amaka Adiuku.",
    duration: "2 Saturdays, 2 hours each · price per session",
    format: "Live online",
    icon: "Sparkles",
    priceGbp: 6000,
    priceNgn: 10000000,
    sessions: ["2027-01-23T14:00:00Z", "2027-01-30T14:00:00Z"],
    sessionMinutes: 120,
    featured: true,
    pageHref: "/masterclass",
    outcomes: [
      "Create your own AI assistant for everyday life and work.",
      "Create professional documents, presentations and marketing content.",
      "Turn your ideas into websites and simple apps.",
      "Automate repetitive tasks and save valuable time.",
      "Create engaging images and videos to promote your business.",
      "Research faster, analyse data and use AI responsibly.",
    ],
  },
  {
    id: "idea-to-income",
    title: "From Idea to Income",
    summary: "Build a real business with AI in 10 steps: find your idea, plan it, and create your website and marketing.",
    duration: "2 Saturdays, 2 hours each",
    format: "Live online, hands-on",
    icon: "Rocket",
    priceGbp: 10000,
    priceNgn: 10000000,
    sessions: [],
    sessionMinutes: 120,
    pageHref: "/masterclass/from-idea-to-income",
  },
  {
    id: "ai-made-simple",
    title: "AI Made Simple",
    summary: "Understand AI and start using it confidently in everyday work and life.",
    duration: "1 Saturday, 2 hours",
    format: "Live online",
    icon: "Lightbulb",
    priceGbp: 5000,
    priceNgn: 7500000,
    sessions: ["2027-01-30T17:00:00Z"],
    sessionMinutes: 120,
  },
  {
    id: "build-your-first-ai-agent",
    title: "Build Your First AI Agent",
    summary: "Design and build a working intelligent assistant, no coding background needed.",
    duration: "2 Saturdays, 2 hours each",
    format: "Live online",
    icon: "Bot",
    priceGbp: 10000,
    priceNgn: 10000000,
    sessions: [],
    sessionMinutes: 120,
  },
  {
    id: "automate-your-business",
    title: "Automate Your Business with AI",
    summary: "Find the repetitive work in your business and automate it with AI tools.",
    duration: "2 Saturdays, 2 hours each",
    format: "Live online",
    icon: "Workflow",
    priceGbp: 10000,
    priceNgn: 10000000,
    sessions: [],
    sessionMinutes: 120,
  },
];

// Keep the series entry for marketing and historical booking records. New registrations select a dated session.
const series = masterclasses[0];
export const bookingMasterclasses: Masterclass[] = [
  { ...series, id: "ai-masterclass-2027-01-23", title: "AI Masterclass Series 2027 – 23 January", duration: "1 Saturday, 2 hours", sessions: [series.sessions[0]], featured: false },
  { ...series, id: "ai-masterclass-2027-01-30", title: "AI Masterclass Series 2027 – 30 January", duration: "1 Saturday, 2 hours", sessions: [series.sessions[1]], featured: false },
  ...masterclasses.slice(1),
];

export const MAX_SEATS = 10;

export function findMasterclass(id: unknown): Masterclass | undefined {
  return bookingMasterclasses.find((m) => m.id === id) ?? masterclasses.find((m) => m.id === id);
}

export function formatGbp(pence: number) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(pence / 100);
}

export function formatNgn(kobo: number) {
  return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(kobo / 100);
}

const dayFmt = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "Europe/London" });
const timeFmt = (timeZone: string) => new Intl.DateTimeFormat("en-GB", { hour: "numeric", minute: "2-digit", hour12: true, timeZone });

/** "Sat 23 Jan 2027 & Sat 30 Jan 2027" or "Dates to be announced". */
export function formatSessionDates(m: Masterclass) {
  if (m.sessions.length === 0) return "Dates to be announced";
  return m.sessions.map((iso) => dayFmt.format(new Date(iso))).join(" & ");
}

/** "2:00–4:00 pm UK (3:00–5:00 pm Lagos)" for the first session. */
export function formatSessionTime(m: Masterclass) {
  if (m.sessions.length === 0) return "";
  const start = new Date(m.sessions[0]);
  const end = new Date(start.getTime() + m.sessionMinutes * 60_000);
  const range = (tz: string) => `${timeFmt(tz).format(start).replace(/\s?[ap]m/i, "")}–${timeFmt(tz).format(end)}`;
  return `${range("Europe/London")} UK (${range("Africa/Lagos")} Lagos)`;
}

export function featuredMasterclass() {
  return masterclasses.find((m) => m.featured && m.sessions.length > 0);
}
