import { useEffect, useState } from "react";
import { Link } from "wouter";
import { AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import PaymentIssuePanel from "@/components/makzeon/PaymentIssuePanel";

type Result = { paid?: boolean; reference?: string | null; masterclass?: string | null; email?: string | null; amount?: number | null; currency?: string | null; message?: string };

function formatAmount(amount?: number | null, currency?: string | null) {
  if (amount == null || !currency) return null;
  return new Intl.NumberFormat(currency === "NGN" ? "en-NG" : "en-GB", { style: "currency", currency }).format(amount / 100);
}

export default function PaymentSuccess() {
  const [state, setState] = useState<"checking" | "paid" | "unconfirmed">("checking");
  const [result, setResult] = useState<Result>({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const provider = params.get("provider");
    const refParam = provider === "stripe" ? "session_id" : provider === "paypal" ? "token" : "reference";
    const ref = provider === "stripe" ? params.get("session_id") : provider === "paypal" ? params.get("token") : (params.get("reference") || params.get("trxref"));
    if (!provider || !ref) {
      setState("unconfirmed");
      return;
    }
    const query = new URLSearchParams({ provider, [refParam]: ref });
    fetch(`/api/pay/verify?${query}`)
      .then((r) => r.json() as Promise<Result>)
      .then((data) => {
        setResult(data);
        setState(data.paid ? "paid" : "unconfirmed");
      })
      .catch(() => setState("unconfirmed"));
  }, []);

  const amount = formatAmount(result.amount, result.currency);

  return (
    <section className="relative flex min-h-[80vh] items-center bg-[#07100B] pt-32 pb-24">
      <div className="absolute inset-0 hero-grid-bg" />
      <div className="relative z-10 mx-auto w-full max-w-2xl px-4 sm:px-6">
        <div className="command-panel p-8 md:p-12 text-center" aria-live="polite">
          {state === "checking" && (
            <>
              <Loader2 size={40} className="mx-auto animate-spin text-[#859D30]" />
              <h1 className="mt-6 text-3xl font-extrabold text-white">Confirming your payment…</h1>
            </>
          )}
          {state === "paid" && (
            <>
              <CheckCircle2 size={48} className="mx-auto text-[#859D30]" />
              <h1 className="mt-6 text-3xl md:text-4xl font-extrabold text-white">You're booked in!</h1>
              <p className="mt-4 text-lg text-slate-300 leading-relaxed">
                Thank you{result.masterclass ? <> for booking <strong className="text-white">{result.masterclass}</strong></> : null}
                {amount ? <> ({amount})</> : null}. We'll email joining details
                {result.email ? <> to <strong className="text-white">{result.email}</strong></> : null} before the session.
              </p>
            </>
          )}
          {state === "unconfirmed" && (
            <>
              <AlertTriangle size={44} className="mx-auto text-amber-400" />
              <h1 className="mt-6 text-3xl font-extrabold text-white">We couldn't confirm this payment yet</h1>
              <p className="mt-4 text-lg text-slate-300 leading-relaxed">
                If money left your account, don't pay again. Email{" "}
                <a href="mailto:info@makzeon.com" className="text-[#9BB63B] underline">info@makzeon.com</a> with your receipt and we'll sort it out.
              </p>
              {result.reference && (
                <div className="mt-6">
                  <PaymentIssuePanel reference={result.reference} reason="failed" />
                </div>
              )}
            </>
          )}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/workshops" className="border border-[#859D30]/30 px-6 py-3 font-semibold text-slate-200 hover:border-[#859D30] hover:text-[#859D30]">
              Explore more workshops
            </Link>
            <Link href="/" className="bg-[#859D30] px-6 py-3 font-bold text-[#07100B] hover:bg-[#9BB63B]">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
