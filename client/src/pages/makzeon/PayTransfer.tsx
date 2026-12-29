import { useEffect, useState } from "react";
import { Link } from "wouter";
import { AlertTriangle, Building, CheckCircle2, Copy, Loader2 } from "lucide-react";

type Details = {
  reference: string;
  masterclass: string;
  seats: number;
  amount: number;
  currency: string;
  status: string;
  reported: boolean;
  bank: Array<[string, string]> | null;
};

function money(amount: number, currency: string) {
  return new Intl.NumberFormat(currency === "NGN" ? "en-NG" : "en-GB", { style: "currency", currency }).format(amount / 100);
}

function CopyRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className={`flex items-center justify-between gap-4 border-b border-[#859D30]/10 py-3 ${highlight ? "text-white" : ""}`}>
      <span className="text-sm text-slate-400">{label}</span>
      <span className="flex items-center gap-2">
        <span className={`font-mono ${highlight ? "text-lg font-bold text-[#C8DA7A]" : "text-white"}`}>{value}</span>
        <button
          type="button"
          aria-label={`Copy ${label}`}
          className="rounded p-1 text-slate-400 hover:text-[#9BB63B]"
          onClick={() => {
            navigator.clipboard?.writeText(value).then(() => {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1500);
            });
          }}
        >
          {copied ? <CheckCircle2 size={16} className="text-[#9BB63B]" /> : <Copy size={16} />}
        </button>
      </span>
    </div>
  );
}

/** Bank transfer instructions: /pay/transfer?reference=MZXXXXXXXX */
export default function PayTransfer() {
  const reference = new URLSearchParams(window.location.search).get("reference") ?? "";
  const [details, setDetails] = useState<Details | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reporting, setReporting] = useState(false);

  useEffect(() => {
    fetch(`/api/pay/transfer?reference=${encodeURIComponent(reference)}`)
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.message || "We couldn't find this booking.");
        setDetails(data as Details);
      })
      .catch((e) => setError(e instanceof Error ? e.message : "We couldn't find this booking."));
  }, [reference]);

  async function report() {
    setReporting(true);
    try {
      const r = await fetch("/api/pay/transfer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reported", reference }),
      });
      if (!r.ok) throw new Error();
      setDetails((d) => (d ? { ...d, reported: true } : d));
    } catch {
      setError("We couldn't record that just now. Please email info@makzeon.com with your reference.");
    } finally {
      setReporting(false);
    }
  }

  return (
    <section className="relative min-h-[80vh] bg-[#07100B] pt-32 pb-24">
      <div className="absolute inset-0 hero-grid-bg" />
      <div className="relative z-10 mx-auto w-full max-w-2xl px-4 sm:px-6">
        <div className="command-panel p-7 md:p-10" aria-live="polite">
          {!details && !error && (
            <div className="flex items-center justify-center gap-2 text-slate-300">
              <Loader2 className="animate-spin" size={20} /> Loading your payment details…
            </div>
          )}
          {error && !details && (
            <div className="text-center">
              <AlertTriangle size={40} className="mx-auto text-amber-400" />
              <h1 className="mt-4 text-2xl font-extrabold text-white">{error}</h1>
              <Link href="/pay" className="mt-6 inline-block font-semibold text-[#9BB63B]">Back to booking</Link>
            </div>
          )}
          {details && details.status === "paid" && (
            <div className="text-center">
              <CheckCircle2 size={48} className="mx-auto text-[#859D30]" />
              <h1 className="mt-5 text-3xl font-extrabold text-white">Payment received — you're booked</h1>
              <p className="mt-3 text-slate-300">Your place on {details.masterclass} is confirmed. Check your email for the details.</p>
            </div>
          )}
          {details && details.status !== "paid" && (
            <>
              <Building size={36} className="text-[#859D30]" aria-hidden />
              <h1 className="mt-4 text-3xl font-extrabold text-white">Complete your bank transfer</h1>
              <p className="mt-3 text-slate-300">
                Your seat on <strong className="text-white">{details.masterclass}</strong> is reserved. Send the amount below and quote the
                reference exactly, so we can match your payment. We've also emailed you these details.
              </p>

              <div className="mt-6">
                <CopyRow label="Amount to send" value={money(details.amount, details.currency)} highlight />
                <CopyRow label="Payment reference" value={details.reference} highlight />
                {details.bank ? (
                  details.bank.map(([label, value]) => <CopyRow key={label} label={label} value={value} />)
                ) : (
                  <p className="py-4 text-sm text-slate-300">We'll email our bank details to you within one working day. Please quote your reference when you pay.</p>
                )}
              </div>

              <ol className="mt-6 list-decimal space-y-1 pl-5 text-sm text-slate-400">
                <li>{details.bank ? "Open your banking app and make a transfer to the account above." : "When our bank details arrive by email, make the transfer from your banking app."}</li>
                <li>Enter <strong className="text-slate-200">{details.reference}</strong> as the payment reference.</li>
                <li>Press the button below once you've sent it. We'll email your confirmation when the money arrives, usually within one working day.</li>
              </ol>

              {details.reported ? (
                <p className="mt-6 flex items-center gap-2 border border-[#859D30]/30 bg-[#859D30]/10 p-4 text-sm text-[#C8DA7A]">
                  <CheckCircle2 size={18} /> Thank you — we've been told you've sent the transfer. We'll confirm by email as soon as it arrives.
                </p>
              ) : (
                <button
                  type="button"
                  onClick={report}
                  disabled={reporting}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[#859D30] px-6 py-4 font-bold text-[#07100B] hover:bg-[#9BB63B] disabled:opacity-60"
                >
                  {reporting ? <Loader2 size={18} className="animate-spin" /> : <CheckCircle2 size={18} />}
                  I've sent the transfer
                </button>
              )}
              {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
              <p className="mt-5 text-center text-xs text-slate-500">Seats: {details.seats} · Questions? Email info@makzeon.com and quote your reference.</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
