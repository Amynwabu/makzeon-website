import { useEffect, useState } from "react";
import { HASH_EVENT } from "@/components/Navbar";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChevronRight, Clock3 } from "lucide-react";
import FadeUp from "@/components/makzeon/FadeUp";
import PageHero from "@/components/makzeon/PageHero";
import CtaPanel from "@/components/makzeon/CtaPanel";
import { getIcon } from "@/lib/makzeon/icons";
import { learningFormats, programmeLevels, programmes } from "@/lib/makzeon/data";
import { UpcomingEvents, VerifiedTestimonials } from "@/components/makzeon/SiteSections";
import { masterclasses, formatGbp, formatNgn, formatSessionDates, formatSessionTime } from "@/lib/makzeon/masterclasses";

const filters = ["All", ...programmeLevels] as const;

export default function Training() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  // A menu link to one programme must never land on a filtered-out card.
  useEffect(() => {
    const reset = () => {
      if (programmes.some((p) => `#${p.id}` === window.location.hash)) setActive("All");
    };
    window.addEventListener(HASH_EVENT, reset);
    return () => window.removeEventListener(HASH_EVENT, reset);
  }, []);
  const filtered = active === "All" ? programmes : programmes.filter((p) => p.level === active);

  return (
    <div className="bg-[#07100B]">
      <PageHero
        eyebrow="Training & Events"
        title={
          <>
            From AI literacy to <span className="text-gradient">building real solutions.</span>
          </>
        }
        intro="Education should be more than teaching people how to prompt ChatGPT. Our programmes build progressive capability — and every one ends with something you can use."
      />

      {/* Upcoming events and masterclasses */}
      <section id="events" className="scroll-mt-24 py-20 border-b border-[#859D30]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="mb-10 max-w-2xl">
              <div className="font-command text-[#859D30] text-xs font-semibold uppercase tracking-[0.24em] mb-3">Upcoming Events</div>
              <h2 id="webinars" className="scroll-mt-28 text-3xl font-extrabold text-white">Webinars and live sessions</h2>
            </div>
          </FadeUp>
          <UpcomingEvents emptyText="No webinars are scheduled right now. Subscribe to the newsletter to hear about new dates first." />
          <div id="masterclasses" className="scroll-mt-24 mt-16">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="font-command text-[#859D30] text-xs font-semibold uppercase tracking-[0.24em] mb-3">Masterclasses</div>
                <h2 className="text-3xl font-extrabold text-white">Paid live masterclasses</h2>
              </div>
              <Link href="/workshops" className="inline-flex items-center gap-1 text-sm font-semibold text-[#9BB63B]">Browse workshops <ChevronRight size={16} /></Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {masterclasses.map((m) => (
                <article key={m.id} className="flex flex-col border border-[#859D30]/15 bg-[#111118] p-6">
                  <h3 className="font-bold text-white">{m.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-slate-400">{m.summary}</p>
                  <p className="mt-4 text-xs text-slate-300">{formatSessionDates(m)}{m.sessions.length > 0 ? ` · ${formatSessionTime(m)}` : ""}</p>
                  <p className="mt-1 text-xs text-slate-500">{m.duration} · {m.format} · {formatGbp(m.priceGbp)} or {formatNgn(m.priceNgn)}</p>
                  <Link href={`/pay?masterclass=${m.id}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#9BB63B]">Book a place <ChevronRight size={16} /></Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="font-command text-[#859D30] text-xs font-semibold uppercase tracking-[0.24em] mb-3">Training Programmes</div>
                <h2 className="text-3xl font-extrabold text-white">Programmes for every stage</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {filters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setActive(f)}
                    className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] border transition-all duration-200 ${
                      active === f
                        ? "bg-[#859D30] text-[#07100B] border-[#859D30]"
                        : "border-[#859D30]/20 text-slate-400 hover:border-[#859D30]/50 hover:text-slate-200"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </FadeUp>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((prog) => {
              const Icon = getIcon(prog.icon);
              return (
                <motion.article
                  layout
                  id={prog.id}
                  key={prog.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex h-full scroll-mt-28 flex-col border border-[#859D30]/12 bg-[#111118] p-7 card-hover target:border-[#859D30]"
                >
                  <div className="mb-6 flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center border border-[#859D30]/30 bg-[#859D30]/5">
                      <Icon size={22} className="text-[#859D30]" />
                    </div>
                    
                  </div>
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className="font-command border border-[#859D30]/30 bg-[#859D30]/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#9BB63B]">
                      {prog.level}
                    </span>
                    <span className="border border-[#859D30]/10 px-2.5 py-1 text-xs uppercase tracking-[0.12em] text-slate-400">
                      {prog.audience}
                    </span>
                  </div>
                  <h3 className="mb-2 text-xl font-extrabold text-white">{prog.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-slate-400">{prog.summary}</p>
                  <div className="flex flex-1 flex-wrap content-start gap-2">
                    {prog.topics.map((t) => (
                      <span key={t} className="bg-[#07100B] border border-[#859D30]/10 px-2.5 py-1 text-xs text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={prog.id === "corporate-ai-training" ? "/consult" : "/contact"}
                    data-track={`programme-${prog.id}`}
                    className="mt-6 inline-flex w-fit items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#859D30] hover:gap-3 transition-all"
                  >
                    Register interest <ChevronRight size={14} />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning formats */}
      <section className="py-24 bg-[#111118] grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="max-w-3xl mb-12">
              <div className="font-command text-[#859D30] text-xs font-semibold uppercase tracking-[0.24em] mb-3">Ways to Learn</div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-4">Choose the format that fits your time and goals.</h2>
              <p className="text-slate-400 leading-relaxed">From a 30-minute introduction to an intensive bootcamp or ongoing coaching.</p>
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="overflow-x-auto border border-[#859D30]/15">
              <table className="w-full min-w-[560px] text-left">
                <thead>
                  <tr className="bg-[#07100B]">
                    {["Learning format", "Purpose", "Typical duration"].map((h) => (
                      <th key={h} className="font-command px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#859D30]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {learningFormats.map((row) => (
                    <tr key={row.format} className="border-t border-[#859D30]/10 bg-[#111118] hover:bg-[#859D30]/5 transition-colors">
                      <td className="px-6 py-4 font-semibold text-white">{row.format}</td>
                      <td className="px-6 py-4 text-sm text-slate-400">{row.purpose}</td>
                      <td className="px-6 py-4 text-sm text-slate-300">
                        <span className="inline-flex items-center gap-2">
                          <Clock3 size={14} className="text-[#859D30]" />
                          {row.duration}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeUp>
        </div>
      </section>

      <VerifiedTestimonials />

      <div id="teams" className="scroll-mt-24">
      <CtaPanel
        eyebrow="Training for teams"
        title="Need training shaped around your organisation?"
        text="Business training is customised to your team, your tools and the work you do every day."
        primaryLabel="Discuss Team Training"
        track="team-training"
        secondaryLabel="View Workshops"
        secondaryHref="/workshops"
        primaryHref="/consult"
      />
      </div>
    </div>
  );
}
