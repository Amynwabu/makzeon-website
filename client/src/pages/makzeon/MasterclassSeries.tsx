import { Link } from "wouter";
import { ArrowRight, CalendarDays, CheckCircle2, Clock3, Infinity as InfinityIcon, Monitor } from "lucide-react";
import FadeUp from "@/components/makzeon/FadeUp";
import { findMasterclass, formatGbp, formatNgn, formatSessionDates, formatSessionTime } from "@/lib/makzeon/masterclasses";

/** AI Masterclass Series 2027 — the masterclass on the January 2027 flyer. Details come from masterclasses.ts. */
export default function MasterclassSeries() {
  const m = findMasterclass("ai-masterclass-2027")!;
  const bookHref = `/pay?masterclass=${m.id}`;

  return (
    <div className="bg-[#07100B]">
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 hero-grid-bg" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(133,157,48,0.22),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
          <FadeUp>
            <span className="inline-block rounded-full bg-[#D4AF37] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#07100B]">
              {m.title}
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              Don't just learn AI.
              <span className="block text-[#E5C76B]">Put it to work.</span>
            </h1>
            <p className="mt-5 text-xl text-slate-300">Practical AI for individuals, professionals and small businesses.</p>

            <ul className="mt-8 grid gap-3 text-slate-200 sm:grid-cols-2">
              <li className="flex items-center gap-2"><CalendarDays size={18} className="text-[#9BB63B]" aria-hidden /> {formatSessionDates(m)}</li>
              <li className="flex items-center gap-2"><Clock3 size={18} className="text-[#9BB63B]" aria-hidden /> {formatSessionTime(m)}</li>
              <li className="flex items-center gap-2"><Monitor size={18} className="text-[#9BB63B]" aria-hidden /> {m.duration} · {m.format}</li>
              <li className="flex items-center gap-2"><InfinityIcon size={18} className="text-[#9BB63B]" aria-hidden /> Unlimited places available</li>
            </ul>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href={bookHref} data-track="masterclass-2027-register" className="inline-flex items-center justify-center gap-2 bg-[#D4AF37] px-8 py-4 text-lg font-extrabold text-[#07100B] transition-colors hover:bg-[#E5C76B]">
                Register now <ArrowRight size={20} />
              </Link>
              <p className="text-2xl font-extrabold text-white">
                {formatGbp(m.priceGbp)} <span className="text-base font-semibold text-slate-400">or</span> {formatNgn(m.priceNgn)}
                <span className="block text-sm font-normal text-slate-400">per person, both Saturdays included</span>
              </p>
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <img
              src="/masterclass-2027-flyer.webp"
              alt="AI Masterclass Series 2027 flyer: Don't just learn AI, put it to work. 23 and 30 January 2027 at 2pm, £60 or ₦100,000, with Dr Amaka Adiuku."
              width={1122}
              height={1402}
              className="mx-auto w-full max-w-md rounded-xl border border-[#D4AF37]/30 shadow-2xl"
            />
          </FadeUp>
        </div>
      </section>

      {/* What you will learn */}
      <section className="border-y border-[#859D30]/15 bg-[#0B140E] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-extrabold text-white lg:text-4xl">What you will learn</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {m.outcomes!.map((item) => (
              <div key={item} className="flex items-start gap-4 border border-[#859D30]/15 bg-[#111118] p-5">
                <CheckCircle2 size={24} className="mt-0.5 shrink-0 text-[#D4AF37]" aria-hidden />
                <p className="text-lg text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Your facilitator */}
      <section className="py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[0.6fr_1.4fr] lg:px-8">
          <img src="/founder-amaka-adiuku-portrait.webp" alt="Dr Amaka Adiuku" width={941} height={1232} loading="lazy" className="mx-auto h-72 w-auto object-contain" />
          <div>
            <p className="font-command text-xs font-semibold uppercase tracking-[0.24em] text-[#859D30]">Your facilitator</p>
            <h2 className="mt-2 text-3xl font-extrabold text-white">Dr Amaka Adiuku</h2>
            <p className="mt-1 font-semibold text-[#C8DA7A]">Lecturer in Robotics &amp; AI · Co-founder, MakZeon</p>
            <p className="mt-4 leading-relaxed text-slate-300">
              Amaka holds a PhD in Robotics and Deep Learning from Cranfield University and teaches AI at university level. In this
              masterclass she shows you, step by step, how to use AI tools for real work: no technical background needed.
            </p>
          </div>
        </div>
      </section>

      {/* How it runs / book */}
      <section className="pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="command-panel p-8 text-center md:p-12">
            <h2 className="text-3xl font-extrabold text-white">Save your place</h2>
            <p className="mt-3 text-slate-300">
              {formatSessionDates(m)} · {formatSessionTime(m)}. Pay in pounds or naira — by card, PayPal or bank transfer. We'll email
              your confirmation and joining link.
            </p>
            <p className="mt-6 text-3xl font-extrabold text-white">
              {formatGbp(m.priceGbp)} <span className="text-lg font-semibold text-slate-400">/</span> {formatNgn(m.priceNgn)}
            </p>
            <Link href={bookHref} className="mt-8 inline-flex items-center justify-center gap-2 bg-[#D4AF37] px-10 py-4 text-lg font-extrabold text-[#07100B] hover:bg-[#E5C76B]">
              Register now <ArrowRight size={20} />
            </Link>
            <p className="mt-6 text-sm italic text-slate-400">Learn AI. Adopt AI. Build with AI.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
