import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Building, CalendarDays, CheckCircle2, Clock3, CreditCard, Landmark, Wallet, Loader2, Lock, Minus, Monitor, Plus } from "lucide-react";
import PageHero from "@/components/makzeon/PageHero";
import PaymentIssuePanel from "@/components/makzeon/PaymentIssuePanel";
import FadeUp from "@/components/makzeon/FadeUp";
import { getIcon } from "@/lib/makzeon/icons";
import { formatGbp, formatNgn, formatSessionDates, formatSessionTime, bookingMasterclasses as masterclasses, MAX_SEATS } from "@/lib/makzeon/masterclasses";

type Method = "stripe" | "stripe-ngn" | "paystack" | "paypal" | "transfer-gbp" | "transfer-ngn";
type Options = { stripe: boolean; paystack: boolean; paypal: boolean; transferGbp: boolean; transferNgn: boolean };

const methods: { id: Method; label: string; detail: string; icon: typeof CreditCard; currency: "GBP" | "NGN"; option: keyof Options }[] = [
  { id: "stripe", label: "Card in GBP (£)", detail: "Card, Apple Pay or Google Pay via Stripe", icon: CreditCard, currency: "GBP", option: "stripe" },
  { id: "stripe-ngn", label: "Card in NGN (₦)", detail: "Card via Stripe", icon: CreditCard, currency: "NGN", option: "stripe" },
  { id: "paypal", label: "PayPal (£)", detail: "Pay with your PayPal account or a card through PayPal", icon: Wallet, currency: "GBP", option: "paypal" },
  { id: "paystack", label: "Pay in Naira (₦)", detail: "Card, bank transfer or USSD via Paystack", icon: Landmark, currency: "NGN", option: "paystack" },
  { id: "transfer-gbp", label: "Bank transfer (UK bank)", detail: "Reserve now; we'll give you our bank details and a reference to quote", icon: Building, currency: "GBP", option: "transferGbp" },
  { id: "transfer-ngn", label: "Bank transfer (Nigerian bank)", detail: "Reserve now; we'll give you our bank details and a reference to quote", icon: Building, currency: "NGN", option: "transferNgn" },
];

const finishText: Record<Method, string> = {
  stripe: "You'll finish paying on Stripe's secure page. MakZeon never sees your card details.",
  "stripe-ngn": "You'll finish paying on Stripe's secure page in naira. MakZeon never sees your card details.",
  paypal: "You'll finish paying on PayPal's secure page.",
  paystack: "You'll finish paying on Paystack's secure page. MakZeon never sees your card details.",
  "transfer-gbp": "Your seat is held while we wait for the transfer. We'll email you your payment reference and our bank details.",
  "transfer-ngn": "Your seat is held while we wait for the transfer. We'll email you your payment reference and our bank details.",
};

export default function Payment() {
  const query = new URLSearchParams(window.location.search);
  const cancelled = query.has("cancelled");
  const requested = masterclasses.find((m) => m.id === query.get("masterclass"));
  const [selectedId, setSelectedId] = useState(requested?.id ?? masterclasses[0].id);
  const [currency, setCurrency] = useState<"GBP" | "NGN">(query.get("currency") === "NGN" ? "NGN" : "GBP");
  const [method, setMethod] = useState<Method>("transfer-gbp");
  const [options, setOptions] = useState<Options | null>(null);
  const [, navigate] = useLocation();

  useEffect(() => {
    fetch("/api/pay/options")
      .then((r) => (r.ok ? (r.json() as Promise<Options>) : Promise.reject()))
      .then((o) => setOptions(o))
      .catch(() => setOptions({ stripe: false, paystack: false, paypal: false, transferGbp: false, transferNgn: false }));
  }, []);

  // Online methods appear when they are switched on; bank transfer is always offered, so a
  // customer can always reserve a seat (bank details are emailed if not yet on the site).
  const available = options
    ? methods.filter((m) => m.currency === currency && (m.id.startsWith("transfer") || options[m.option]))
    : [];
  useEffect(() => {
    if (available.length && !available.some((m) => m.id === method)) setMethod(available[0].id);
  }, [currency, options]); // eslint-disable-line react-hooks/exhaustive-deps
  const current = methods.find((m) => m.id === method) ?? methods[0];
  const [seats, setSeats] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(cancelled && !query.get("reference") ? "Payment was cancelled. You have not been charged." : null);
  // A saved registration whose payment didn't go through: offers the follow-up email.
  const [issue, setIssue] = useState<{ reference: string; reason: "cancelled" | "failed" } | null>(
    cancelled && query.get("reference") ? { reference: query.get("reference")!, reason: "cancelled" } : null,
  );

  const selected = masterclasses.find((m) => m.id === selectedId) ?? masterclasses[0];
  const total = currency === "GBP" ? formatGbp(selected.priceGbp * seats) : formatNgn(selected.priceNgn * seats);
  const isTransfer = method === "transfer-gbp" || method === "transfer-ngn";

  async function handlePay(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) return setError("Please enter your full name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Please enter a valid email address.");
    if (phone.trim() && !/^\+?[0-9 ()-]{7,20}$/.test(phone.trim())) return setError("Please enter your WhatsApp number with its country code, for example +44 7700 900123.");

    if (!available.some((m) => m.id === method)) return setError("Please select a payment method for your chosen currency.");
    setBusy(true);
    try {
      const endpoint = isTransfer ? "transfer" : method === "stripe-ngn" ? "stripe" : method;
      const response = await fetch(`/api/pay/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          masterclassId: selected.id,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          marketingOptIn,
          seats,
          currency: current.currency,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as { url?: string; message?: string; reference?: string | null };
      if (!response.ok && data.reference) setIssue({ reference: data.reference, reason: "failed" });
      if (!response.ok || !data.url) throw new Error(data.message || "We could not start the payment. Please try again.");
      if (isTransfer) navigate(data.url);
      else window.location.assign(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "We could not start the payment. Please try again.");
      setBusy(false);
    }
  }

  return (
    <div className="bg-[#07100B]">
      <PageHero
        eyebrow="Book a Masterclass"
        title={
          <>
            Reserve your seat. <span className="text-gradient">Pay securely.</span>
          </>
        }
        intro="Choose an individual masterclass session, then pay by card, PayPal or bank transfer, in pounds or naira. We'll email your confirmation and joining details before the session."
      />

      <section className="pb-24">
        <form onSubmit={handlePay} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-[1.3fr_0.9fr] items-start">
          {/* Step 1: choose a masterclass */}
          <FadeUp>
            <fieldset>
              <legend className="font-command text-[#859D30] text-xs font-semibold uppercase tracking-[0.24em] mb-5">1 · Choose a masterclass</legend>
              <div className="grid gap-4">
                {masterclasses.map((m) => {
                  const Icon = getIcon(m.icon);
                  const active = m.id === selectedId;
                  return (
                    <label
                      key={m.id}
                      className={`flex cursor-pointer gap-5 border p-6 transition-colors ${
                        active ? "border-[#859D30] bg-[#859D30]/10" : "border-[#859D30]/15 bg-[#111118] hover:border-[#859D30]/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="masterclass"
                        value={m.id}
                        checked={active}
                        onChange={() => setSelectedId(m.id)}
                        className="sr-only"
                      />
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#859D30]/30 bg-[#859D30]/5">
                        <Icon size={22} className="text-[#859D30]" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h2 className="text-xl font-extrabold text-white">{m.title}</h2>
                          <span className="font-semibold text-[#9BB63B]">
                            {formatGbp(m.priceGbp)} <span className="text-slate-500">/</span> {formatNgn(m.priceNgn)}
                          </span>
                        </div>
                        <p className="mt-2 text-slate-400 leading-relaxed">{m.summary}</p>
                        <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-300">
                          <span className="inline-flex items-center gap-1.5"><Clock3 size={14} className="text-[#859D30]" />{m.duration}</span>
                          <span className="inline-flex items-center gap-1.5"><Monitor size={14} className="text-[#859D30]" />{m.format}</span>
                        </div>
                        <p className="mt-2 inline-flex flex-wrap items-center gap-1.5 text-sm text-slate-300">
                          <CalendarDays size={14} className="text-[#859D30]" />
                          {formatSessionDates(m)}
                          {m.sessions.length > 0 && <span className="text-slate-400">· {formatSessionTime(m)}</span>}
                        </p>
                      </div>
                      {active && <CheckCircle2 size={22} className="shrink-0 text-[#859D30]" aria-hidden />}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </FadeUp>

          {/* Steps 2–3: details and payment */}
          <FadeUp delay={0.1}>
            <div className="command-panel p-7 md:p-8 lg:sticky lg:top-28">
              <div className="font-command text-[#859D30] text-xs font-semibold uppercase tracking-[0.24em] mb-5">2 · Your details</div>
              <div className="grid gap-4">
                <label className="grid gap-1.5 text-sm text-slate-300">
                  Full name
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    required
                    className="border border-[#859D30]/20 bg-[#07100B] px-4 py-3 text-base text-white outline-none focus:border-[#859D30]"
                  />
                </label>
                <label className="grid gap-1.5 text-sm text-slate-300">
                  Email for your confirmation
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                    className="border border-[#859D30]/20 bg-[#07100B] px-4 py-3 text-base text-white outline-none focus:border-[#859D30]"
                  />
                </label>
                <label className="grid gap-1.5 text-sm text-slate-300">
                  WhatsApp number (optional)
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    autoComplete="tel"
                    placeholder="+44 7700 900123"
                    className="border border-[#859D30]/20 bg-[#07100B] px-4 py-3 text-base text-white outline-none placeholder:text-slate-600 focus:border-[#859D30]"
                  />
                  <span className="text-xs text-slate-500">For joining reminders. Include your country code.</span>
                </label>
                <label className="flex items-start gap-3 text-sm text-slate-300">
                  <input type="checkbox" checked={marketingOptIn} onChange={(e) => setMarketingOptIn(e.target.checked)} className="mt-1 h-4 w-4 accent-[#859D30]" />
                  <span>Send me news about future masterclasses and events by email{phone.trim() ? " and WhatsApp" : ""}. You can unsubscribe at any time.</span>
                </label>
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Seats</span>
                  <div className="flex items-center border border-[#859D30]/20">
                    <button type="button" aria-label="Remove a seat" onClick={() => setSeats((s) => Math.max(1, s - 1))} className="px-3 py-2 text-slate-300 hover:text-[#859D30]">
                      <Minus size={16} />
                    </button>
                    <span className="w-10 text-center text-base font-semibold text-white" aria-live="polite">{seats}</span>
                    <button type="button" aria-label="Add a seat" onClick={() => setSeats((s) => Math.min(MAX_SEATS, s + 1))} className="px-3 py-2 text-slate-300 hover:text-[#859D30]">
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="font-command text-[#859D30] text-xs font-semibold uppercase tracking-[0.24em] mt-8 mb-4">3 · How you'd like to pay</div>
              <div className="grid gap-3">
                <div className="mb-2 grid grid-cols-2 gap-3" role="radiogroup" aria-label="Currency">
                  {(["GBP", "NGN"] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      role="radio"
                      aria-checked={currency === c}
                      onClick={() => setCurrency(c)}
                      className={`border p-4 text-left transition-colors ${currency === c ? "border-[#859D30] bg-[#859D30]/10" : "border-[#859D30]/15 hover:border-[#859D30]/50"}`}
                    >
                      <span className="block text-lg font-bold text-white">{c === "GBP" ? "Pay in Pounds (£)" : "Pay in Naira (₦)"}</span>
                      <span className="block text-sm text-slate-400">{c === "GBP" ? formatGbp(selected.priceGbp * seats) : formatNgn(selected.priceNgn * seats)}</span>
                    </button>
                  ))}
                </div>
                {options === null && <p className="text-sm text-slate-400">Loading payment options…</p>}
                <div className="grid gap-3" role="radiogroup" aria-label="Payment method">
                {available.map((p) => {
                  const active = p.id === method;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setMethod(p.id)}
                      className={`flex items-center gap-4 border p-4 text-left transition-colors ${
                        active ? "border-[#859D30] bg-[#859D30]/10" : "border-[#859D30]/15 hover:border-[#859D30]/50"
                      }`}
                    >
                      <p.icon size={20} className="shrink-0 text-[#9BB63B]" />
                      <span>
                        <span className="block font-semibold text-white">{p.label}</span>
                        <span className="block text-sm text-slate-400">{p.detail}</span>
                      </span>
                    </button>
                  );
                })}
                </div>
              </div>

              <div className="mt-8 flex items-baseline justify-between border-t border-[#859D30]/15 pt-5">
                <span className="text-slate-300">Total</span>
                <span className="text-2xl font-extrabold text-white">{total}</span>
              </div>

              {issue && (
                <div className="mt-4">
                  <PaymentIssuePanel key={issue.reference} reference={issue.reference} reason={issue.reason} />
                </div>
              )}

              {error && (
                <p role="alert" className="mt-4 border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={busy || available.length === 0}
                data-track={`pay-${method}`}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[#859D30] px-7 py-4 font-bold uppercase tracking-wide text-[#07100B] blue-glow transition-colors hover:bg-[#9BB63B] disabled:cursor-wait disabled:opacity-70"
              >
                {busy ? <Loader2 size={18} className="animate-spin" /> : <Lock size={16} />}
                {busy ? (isTransfer ? "Reserving your seat…" : "Opening secure checkout…") : isTransfer ? `Reserve and pay ${total} by transfer` : `Pay ${total}`}
              </button>
              <p className="mt-4 text-center text-sm text-slate-500">
                {finishText[method]}
              </p>
            </div>
          </FadeUp>
        </form>
      </section>
    </div>
  );
}
