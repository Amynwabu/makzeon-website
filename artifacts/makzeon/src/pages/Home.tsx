import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import FadeUp from "@/components/shared/FadeUp";
import CtaPanel from "@/components/shared/CtaPanel";
import { getIcon } from "@/lib/icons";
import { audiences, brand, journey, pillars, programmes, tangibleOutcomes, workshops } from "@/lib/data";

function WorkshopTicker() {
  const repeated = [...workshops, ...workshops];
  return (
    <section className="overflow-hidden border-y border-[#0ea5e9]/20 bg-[#050d1a]">
      <div className="ticker-track flex w-max gap-4 py-4">
        {repeated.map((item, index) => {
          const Icon = getIcon(item.icon);
          return (
            <div
              key={`${item.title}-${index}`}
              className="font-command mx-2 inline-flex items-center gap-2 border border-[#0ea5e9]/20 bg-[#071426] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300"
            >
              <Icon size={14} className="text-[#0ea5e9]" />
              {item.title}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function Home() {
  const featuredProgrammes = programmes.filter((p) => p.featured);

  return (
    <div className="bg-[#050d1a]">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#050d1a]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: "url('https://d2xsxph8kpxj0f.cloudfront.net/93064684/35MjLzcC2BmoEYM5pz8t7z/makzeon-hero-bg-LxgBC7SBpE9CScakGLu5Nf.webp')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050d1a] via-[#050d1a]/90 to-[#050d1a]/55" />
        <div className="absolute inset-0 hero-grid-bg" />
        <div className="scanline" />
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#0ea5e9] to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 pt-40">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
            className="max-w-5xl"
          >
            <div className="font-command inline-flex items-center gap-3 mb-6 border border-[#0ea5e9]/30 bg-[#0ea5e9]/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#0ea5e9]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0ea5e9] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0ea5e9]" />
              </span>
              {brand.tagline}
            </div>

            <h1 className="max-w-4xl text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-white leading-[0.95] tracking-[-0.04em] mb-6">
              Make AI <br className="hidden sm:block" />
              <span className="text-gradient">Work for You.</span>
            </h1>

            <p className="text-slate-300 text-lg max-w-2xl mb-10 leading-relaxed">{brand.intro}</p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/training"
                data-track="hero-explore-training"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0ea5e9] text-[#050d1a] font-bold text-sm uppercase tracking-wide hover:bg-[#38bdf8] transition-all duration-200 blue-glow group"
              >
                Explore Training
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                data-track="book-discovery-call"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#0ea5e9]/30 text-slate-200 font-semibold text-sm uppercase tracking-wide hover:border-[#0ea5e9] hover:text-[#0ea5e9] transition-all duration-200"
              >
                Book a Discovery Call
              </Link>
            </div>

            <div className="mt-14 grid gap-px bg-[#0ea5e9]/20 sm:grid-cols-2 lg:grid-cols-4">
              {journey.map((stage) => {
                const Icon = getIcon(stage.icon);
                return (
                  <div key={stage.title} className="bg-[#071426]/90 p-5 backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-command text-2xl font-bold text-[#38bdf8]">{stage.title}</span>
                      <Icon size={18} className="text-[#0ea5e9]" />
                    </div>
                    <p className="mt-2 text-sm text-slate-400 leading-relaxed">{stage.description}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <WorkshopTicker />

      {/* Who We Are */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
            <FadeUp>
              <div>
                <div className="font-command text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.24em] mb-3">Who We Are</div>
                <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-6 leading-tight">
                  AI that is practical, responsible and within reach.
                </h2>
                <p className="text-slate-400 leading-relaxed mb-4">
                  MakZeon is an AI education, adoption, innovation and solutions company. We help individuals and small businesses move from curiosity to confidence — and from confidence to real results.
                </p>
                <p className="text-slate-400 leading-relaxed mb-8">
                  Our vision is simple: {brand.vision.charAt(0).toLowerCase() + brand.vision.slice(1)}
                </p>
                <Link href="/about" className="inline-flex items-center gap-2 text-[#0ea5e9] text-sm font-semibold hover:gap-3 transition-all">
                  More about MakZeon <ArrowRight size={16} />
                </Link>
              </div>
            </FadeUp>

            <FadeUp delay={0.15}>
              <div className="grid gap-4 sm:grid-cols-2">
                {audiences.map((a) => {
                  const Icon = getIcon(a.icon);
                  return (
                    <div key={a.title} className="border border-[#0ea5e9]/15 bg-[#071426] p-6 card-hover h-full">
                      <Icon size={20} className="text-[#0ea5e9] mb-4" />
                      <h3 className="text-white font-semibold mb-2">{a.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{a.description}</p>
                    </div>
                  );
                })}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Five Pillars */}
      <section className="py-24 bg-[#071426] grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <div className="font-command text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.24em] mb-3">What We Do</div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white">Five ways we help you succeed with AI</h2>
            </div>
          </FadeUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-[#0ea5e9]/10">
            {pillars.map((p, i) => {
              const Icon = getIcon(p.icon);
              return (
                <FadeUp key={p.id} delay={i * 0.08}>
                  <Link href="/services" className="block bg-[#050d1a] p-7 card-hover h-full group">
                    <div className="font-command text-xs font-bold text-[#0ea5e9] mb-5">{p.num}</div>
                    <div className="w-12 h-12 border border-[#0ea5e9]/30 flex items-center justify-center mb-5 bg-[#0ea5e9]/5">
                      <Icon size={22} className="text-[#0ea5e9]" />
                    </div>
                    <h3 className="text-white font-semibold text-lg mb-3 leading-snug">{p.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{p.short}</p>
                  </Link>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tangible outcomes principle */}
      <section className="relative overflow-hidden border-b border-[#0ea5e9]/15 bg-[#050d1a]">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <FadeUp>
            <div className="command-panel grid gap-10 p-8 md:p-10 lg:grid-cols-[0.9fr_1.3fr] lg:items-center">
              <div>
                <div className="font-command mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#0ea5e9]">Our promise</div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
                  Less theory without application. <span className="text-gradient">More learning through doing.</span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  Education should be more than teaching people how to prompt ChatGPT. Every MakZeon session ends with something you can use.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {tangibleOutcomes.map((o) => {
                  const Icon = getIcon(o.icon);
                  return (
                    <div key={o.title} className="flex items-center gap-3 border border-[#0ea5e9]/15 bg-[#071426]/70 p-4">
                      <Icon size={18} className="shrink-0 text-[#38bdf8]" />
                      <p className="text-sm font-semibold text-slate-200">{o.title}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Featured programmes */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <div>
                <div className="font-command text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.24em] mb-3">Training Programmes</div>
                <h2 className="text-3xl lg:text-4xl font-extrabold text-white">From AI literacy to building solutions</h2>
              </div>
              <Link href="/training" className="inline-flex items-center gap-2 text-[#0ea5e9] text-sm font-semibold hover:gap-3 transition-all shrink-0">
                All nine programmes <ArrowRight size={16} />
              </Link>
            </div>
          </FadeUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProgrammes.map((prog, i) => {
              const Icon = getIcon(prog.icon);
              return (
                <FadeUp key={prog.title} delay={i * 0.1}>
                  <div className="bg-[#071426] border border-[#0ea5e9]/10 p-7 card-hover h-full flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 border border-[#0ea5e9]/30 flex items-center justify-center bg-[#0ea5e9]/5">
                        <Icon size={20} className="text-[#0ea5e9]" />
                      </div>
                      <span className="font-command text-[10px] font-semibold uppercase tracking-[0.15em] text-[#0ea5e9] bg-[#0ea5e9]/10 border border-[#0ea5e9]/30 px-2.5 py-1">
                        {prog.audience}
                      </span>
                    </div>
                    <h3 className="text-white font-semibold text-xl mb-4">{prog.title}</h3>
                    <ul className="space-y-2 flex-1">
                      {prog.topics.map((t) => (
                        <li key={t} className="flex items-start gap-2 text-sm text-slate-400">
                          <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#0ea5e9]" />
                          {t}
                        </li>
                      ))}
                    </ul>
                    <Link href="/training" className="inline-flex items-center gap-1.5 text-[#0ea5e9] text-xs font-semibold mt-6 hover:gap-2.5 transition-all">
                      View programme <ChevronRight size={14} />
                    </Link>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Signature workshops preview */}
      <section className="py-24 bg-[#071426]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <div className="max-w-2xl">
                <div className="font-command text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.24em] mb-3">Signature Workshops</div>
                <h2 className="text-3xl lg:text-4xl font-extrabold text-white">Hands-on sessions, online or in person</h2>
              </div>
              <Link href="/workshops" className="inline-flex items-center gap-2 text-[#0ea5e9] text-sm font-semibold hover:gap-3 transition-all shrink-0">
                See all workshops <ArrowRight size={16} />
              </Link>
            </div>
          </FadeUp>

          <div className="grid gap-px bg-[#0ea5e9]/15 sm:grid-cols-2 lg:grid-cols-4">
            {workshops.slice(0, 8).map((w, i) => {
              const Icon = getIcon(w.icon);
              return (
                <FadeUp key={w.title} delay={i * 0.04}>
                  <div className="bg-[#050d1a] p-6 h-full card-hover">
                    <Icon size={18} className="text-[#0ea5e9] mb-4" />
                    <h3 className="text-white font-semibold mb-2">{w.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{w.outcome}</p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      <CtaPanel
        eyebrow="Start your AI journey"
        title="Not sure where to begin? Let's talk."
        text="Tell us where you are today and what you want AI to help you do. We'll recommend the right programme, workshop or solution for you or your business."
        secondaryLabel="Explore Training"
        secondaryHref="/training"
      />
    </div>
  );
}
