import { useEffect, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, Loader2, Mail } from "lucide-react";

type Response = { reference?: string; masterclass?: string; email?: string; status?: string; sent?: boolean; paid?: boolean; message?: string };

/**
 * Shown when a payment did not go through. The registration is already saved. On arrival the
 * panel asks the server to follow up, which emails the customer automatically (once); the
 * customer can ask for the email again.
 */
export default function PaymentIssuePanel({ reference, reason }: { reference: string; reason: "cancelled" | "failed" }) {
  const [info, setInfo] = useState<Response | null>(null);
  const [state, setState] = useState<"working" | "sent" | "error">("working");
  const [message, setMessage] = useState<string | null>(null);
  const started = useRef(false);

  async function post(resend: boolean) {
    setState("working");
    setMessage(null);
    try {
      const r = await fetch("/api/pay/issue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reference, reason, resend }),
      });
      const data = (await r.json().catch(() => ({}))) as Response;
      setInfo(data);
      if (data.sent || r.status === 429) {
        setState("sent");
        if (data.message) setMessage(data.message);
      } else {
        setState("error");
        setMessage(data.message ?? "We saved your registration but couldn't send the email. Please contact info@makzeon.com.");
      }
    } catch {
      setState("error");
      setMessage("We saved your registration but couldn't send the email. Please contact info@makzeon.com.");
    }
  }

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void post(false);
  }, [reference]); // eslint-disable-line react-hooks/exhaustive-deps

  if (info?.paid) return null;

  return (
    <div className="p-5 text-left" role="status" style={{ background: "#17150B", border: "1px solid rgba(251,191,36,0.35)" }}>
      <p className="flex items-start gap-2 font-semibold text-white">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-400" />
        {reason === "cancelled" ? "Your payment was cancelled, so you haven't been charged." : "Your payment didn't go through."}
      </p>
      <p className="mt-2 text-sm text-slate-300">
        Your registration{info?.masterclass ? <> for <strong className="text-white">{info.masterclass}</strong></> : null} is saved
        (reference <span className="font-mono text-[#C8DA7A]">{reference}</span>). You can try again below, choose another way to pay, or finish later.
      </p>
      {state === "working" && (
        <p className="mt-4 flex items-center gap-2 text-sm text-slate-300">
          <Loader2 size={16} className="animate-spin" /> Sending you an email with a link to finish booking…
        </p>
      )}
      {state === "sent" && (
        <p className="mt-4 flex items-center gap-2 text-sm text-[#C8DA7A]">
          <CheckCircle2 size={16} /> {message ?? <>We've emailed you{info?.email ? <> at {info.email}</> : null} with a link to finish booking.</>}
        </p>
      )}
      {state === "error" && message && <p className="mt-4 text-sm text-red-300">{message}</p>}
      {state !== "working" && (
        <button
          type="button"
          onClick={() => post(true)}
          className="mt-3 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold"
          style={{ background: "transparent", color: "#C8DA7A", border: "1px solid rgba(133,157,48,0.6)" }}
        >
          <Mail size={15} /> {state === "error" ? "Try sending the email again" : "Send the email again"}
        </button>
      )}
    </div>
  );
}
