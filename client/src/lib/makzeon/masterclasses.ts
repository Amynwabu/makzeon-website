/**
 * Paid masterclasses: the single source of truth for what can be bought and for how much.
 * Both the payment page and the Netlify checkout functions read this file, so the
 * server always charges the price listed here, never an amount sent by the browser.
 *
 * Prices are in the smallest unit: pence for GBP (Stripe), kobo for NGN (Paystack).
 * PLACEHOLDER PRICES AND DATES: replace them with your real ones before taking payments.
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
};

export const masterclasses: Masterclass[] = [
  {
    id: "idea-to-income",
    title: "From Idea to Income",
    summary: "Build a real business with AI in 10 steps: find your idea, plan it, and create your website and marketing.",
    duration: "10 modules over 2 Saturdays",
    format: "Live, hands-on",
    icon: "Rocket",
    priceGbp: 5000,
    priceNgn: 7500000,
  },
  {
    id: "ai-made-simple",
    title: "AI Made Simple",
    summary: "Understand AI and start using it confidently in everyday work and life.",
    duration: "2 hours",
    format: "Live online",
    icon: "Lightbulb",
    priceGbp: 5000,
    priceNgn: 7500000,
  },
  {
    id: "build-your-first-ai-agent",
    title: "Build Your First AI Agent",
    summary: "Design and build a working intelligent assistant, no coding background needed.",
    duration: "3 hours",
    format: "Live online",
    icon: "Bot",
    priceGbp: 5000,
    priceNgn: 7500000,
  },
  {
    id: "automate-your-business",
    title: "Automate Your Business with AI",
    summary: "Find the repetitive work in your business and automate it with AI tools.",
    duration: "3 hours",
    format: "Live online",
    icon: "Workflow",
    priceGbp: 5000,
    priceNgn: 7500000,
  },
];

export const MAX_SEATS = 10;

export function findMasterclass(id: unknown): Masterclass | undefined {
  return masterclasses.find((m) => m.id === id);
}

export function formatGbp(pence: number) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(pence / 100);
}

export function formatNgn(kobo: number) {
  return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(kobo / 100);
}
