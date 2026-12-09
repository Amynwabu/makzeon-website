import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import FadeUp from "@/components/shared/FadeUp";
import PageHero from "@/components/shared/PageHero";
import CtaPanel from "@/components/shared/CtaPanel";
import { getIcon } from "@/lib/icons";
import { faqs, pillars } from "@/lib/data";

export default function Services() {
  return (
    <div className="bg-[#050d1a]">
      <PageHero
        eyebrow="What We Do"
        title={
          <>
            Learn, adopt and build <span className="text-gradient">with AI.</span>
          </>
        }
        intro="Five connected services that take you from first steps with AI to intelligent assistants, automated workflows and products of your own."
      >
        <div className="mt-10 flex flex-wrap gap-2">
          {pillars.map((p) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className="font-command border border-[#0ea5e9]/25 bg-[#0ea5e9]/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300 hover:border-[#0ea5e9] hover:text-[#0ea5e9] transition-colors"
            >
              {p.num} {p.title}
            </a>
          ))}
        </div>
      </PageHero>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {pillars.map((pillar, index) => {
            const Icon = getIcon(pillar.icon);
            return (
              <FadeUp key={pillar.id} delay={index * 0.04}>
                <article id={pillar.id} className="scroll-mt-24 grid overflow-hidden border border-[#0ea5e9]/15 bg-[#071426] lg:grid-cols-[0.8fr_1.2fr]">
                  <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden border-b border-[#0ea5e9]/15 bg-[#050d1a] p-8 lg:border-b-0 lg:border-r">
                    <div className="absolute inset-0 grid-bg opacity-60" />
                    <div className="absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-[#0ea5e9]/10 blur-3xl" />
                    <span className="relative font-command text-6xl font-bold text-[#0ea5e9]/30">{pillar.num}</span>
                    <div className="relative flex h-16 w-16 items-center justify-center border border-[#0ea5e9]/40 bg-[#0ea5e9]/10">
                      <Icon size={30} className="text-[#38bdf8]" />
                    </div>
                  </div>
                  <div className="p-7 md:p-9">
                    <h2 className="text-2xl font-extrabold text-white">{pillar.title}</h2>
                    <p className="mt-2 text-[#38bdf8] font-semibold">{pillar.short}</p>
                    <p className="mt-5 text-sm leading-relaxed text-slate-400">{pillar.description}</p>
                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                      {pillar.points.map((item) => (
                        <div key={item} className="flex items-start gap-2 text-sm text-slate-300">
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#0ea5e9]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <Link
                      href={pillar.link}
                      data-track={`pillar-${pillar.id}`}
                      className="mt-8 inline-flex items-center gap-2 text-[#0ea5e9] text-sm font-semibold hover:gap-3 transition-all"
                    >
                      {pillar.link === "/training" ? "Browse training programmes" : "Talk to us about this"} <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              </FadeUp>
            );
          })}
        </div>
      </section>

      <section className="py-24 bg-[#071426]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="mb-12 max-w-3xl">
              <div className="font-command text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.24em] mb-3">FAQ</div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white">Common questions</h2>
            </div>
          </FadeUp>
          <div className="grid gap-px border border-[#0ea5e9]/15 bg-[#0ea5e9]/15 lg:grid-cols-2">
            {faqs.map((item, index) => (
              <FadeUp key={item.question} delay={index * 0.05}>
                <article className="h-full bg-[#050d1a] p-7">
                  <div className="font-command mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0ea5e9]">
                    Question {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="text-lg font-extrabold text-white">{item.question}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{item.answer}</p>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <CtaPanel
        title="Tell us what you want AI to do for you."
        text="A short discovery call is the quickest way to find the right mix of training, advice and build support."
      />
    </div>
  );
}
