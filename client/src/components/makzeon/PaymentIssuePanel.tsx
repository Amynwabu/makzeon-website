import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Loader2, Mail } from "lucide-react";

type Summary = { reference: string; masterclass: string; email: string; status: string };

/**
 * Shown when a payment did not go through. The registration is already saved; this offers the
 * customer a button that emails them a personalised message with a link to finish booking.
 */
export default function PaymentIssuePanel({ reference, reason }: { reference: string; reason: "cancelled" | "failed" }) {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/pay/issue?reference=${encodeURIComponent(reference)}`)
      .then((r) => (r.ok ? (r.json() as Promise<Summary>) : null))
      .then((s) => s && setSummary(s))
      .catch(() => undefined);
  }, [reference]);

  async function send() {
    setState("sending");
    setMessage(null);
    try {
      const r = await fetch("/api/pay/issue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reference, reason }),
      });
      const data = (await r.json().catch(() => ({}))) as { sent?: boolean; message?: string; email?: string };
      if (data.sent) {
        setState("sent");
        if (data.email) setSummary((s) => (s ? { ...s, email: data.email! } : s));
      } else {
        setState(r.status === 429 ? "sent" : "error");
        setMessage(data.message ?? "We couldn't send the email. Please contact info@makzeon.com.");
      }
    } catch {
      setState("error");
      setMessage("We couldn't send the email. Please contact info@makzeon.com.");
    }
  }

  if (summary?.status === "paid") return null;

  return (
    <div className="p-5 text-left" role="status" style={{ background: "#17150B", border: "1px solid rgba(251,191,36,0.35)" }}>
      <p className="flex items-start gap-2 font-semibold text-white">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-400" />
        {reason === "cancelled" ? "Your payment was cancelled, so you haven't been charged." : "Your payment didn't go through."}
      </p>
      <p className="mt-2 text-sm text-slate-300">
        Your registration{summary ? <> for <strong className="text-white">{summary.masterclass}</strong></> : null} is saved
        (reference <span className="font-mono text-[#C8DA7A]">{reference}</span>). We can email you the details with a link to finish booking later.
      </p>
      {state === "sent" ? (
        <p className="mt-4 flex items-center gap-2 text-sm text-[#C8DA7A]">
          <CheckCircle2 size={16} /> {message ?? <>Sent{summary ? <> to {summary.email}</> : null}. Check your inbox (and spam folder).</>}
        </p>
      ) : (
        <button
          type="button"
          onClick={send}
          disabled={state === "sending"}
          className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold disabled:opacity-60"
          style={{ background: "#859D30", color: "#07100B" }}
        >
          {state === "sending" ? <Loader2 size={16} className="animate-spin" /> : <Mail size={16} />}
          Email me the details to finish later
        </button>
      )}
      {state === "error" && message && <p className="mt-2 text-sm text-red-300">{message}</p>}
    </div>
  );
}
