import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import MzLayout from "@/components/makzeon/MzLayout";
import { featuredMasterclass, formatGbp, formatNgn, formatSessionDates, formatSessionTime } from "@/lib/makzeon/masterclasses";

/** Confirmation page shown after a form is sent: /thank-you?type=consultation|contact|newsletter|waitlist */
const MESSAGES = {
  consultation: {
    title: "Your consultation request has been sent",
    body: "Thank you. We've emailed you a copy of your request. Dr Amaka Adiuku or a member of the MakZeon team will reply within two working days to arrange a time.",
  },
  contact: {
    title: "Your message has been sent",
    body: "Thank you for getting in touch. We read every message and will reply to the email address you gave within two working days.",
  },
  newsletter: {
    title: "You're subscribed",
    body: "Thank you for joining the MakZeon newsletter. Please check your inbox for a welcome email; if it isn't there in a few minutes, look in your spam or promotions folder.",
  },
  waitlist: {
    title: "You're on the waitlist",
    body: "Thank you. We'll email you as soon as places open up.",
  },
} as const;

type MessageType = keyof typeof MESSAGES;

export default function ThankYou() {
  const params = new URLSearchParams(window.location.search);
  const requested = params.get("type");
  const type: MessageType = requested && requested in MESSAGES ? (requested as MessageType) : "contact";
  const message = MESSAGES[type];
  const featured = featuredMasterclass();

  return (
    <MzLayout>
      <section className="pt-36 pb-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <CheckCircle2 className="mx-auto mb-6 text-[#859D30]" size={56} aria-hidden />
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">{message.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">{message.body}</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className="inline-flex items-center justify-center gap-2 bg-[#859D30] px-6 py-3 font-bold text-[#07100B] hover:bg-[#9BB63B]">
              Back to the homepage
            </Link>
            <Link href="/resources" className="inline-flex items-center justify-center gap-2 border border-[#859D30]/40 px-6 py-3 font-semibold text-white hover:border-[#859D30]">
              Browse free resources
            </Link>
          </div>
        </div>
        {featured && (
          <div className="mx-auto mt-16 max-w-3xl px-4 sm:px-6">
            <div className="command-panel p-6 sm:p-8">
              <p className="font-command text-xs font-semibold uppercase tracking-[0.24em] text-[#859D30]">Next masterclass</p>
              <h2 className="mt-2 text-2xl font-extrabold text-white">{featured.title}</h2>
              <p className="mt-2 text-slate-300">{formatSessionDates(featured)} · {formatSessionTime(featured)}</p>
              <p className="mt-1 text-sm text-slate-400">{featured.duration} · {formatGbp(featured.priceGbp)} or {formatNgn(featured.priceNgn)}</p>
              <Link href={`/pay?masterclass=${featured.id}`} className="mt-5 inline-flex items-center gap-2 font-semibold text-[#9BB63B]">
                Reserve a seat <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        )}
      </section>
    </MzLayout>
  );
}
