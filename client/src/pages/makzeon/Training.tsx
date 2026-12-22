import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChevronRight, Clock3 } from "lucide-react";
import FadeUp from "@/components/makzeon/FadeUp";
import PageHero from "@/components/makzeon/PageHero";
import CtaPanel from "@/components/makzeon/CtaPanel";
import { getIcon } from "@/lib/makzeon/icons";
import { learningFormats, programmeLevels, programmes } from "@/lib/makzeon/data";

const filters = ["All", ...programmeLevels] as const;

export default function Training() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const filtered = active === "All" ? programmes : programmes.filter((p) => p.level === active);

  return (
    <div className="bg-[#050d1a]">
      <PageHero
        eyebrow="Education & Training"
        title={
          <>
            From AI literacy to <span className="text-gradient">building real solutions.</span>
          </>
        }
        intro="Education should be more than teaching people how to prompt ChatGPT. Our programmes build progressive capability — and every one ends with something you can use."
      />

      {/* Programmes */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="font-command text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.24em] mb-3">Training Programmes</div>
                <h2 className="text-3xl font-extrabold text-white">Nine programmes for every stage</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {filters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setActive(f)}
                    className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] border transition-all duration-200 ${
                      active === f
                        ? "bg-[#0ea5e9] text-[#050d1a] border-[#0ea5e9]"
                        : "border-[#0ea5e9]/20 text-slate-400 hover:border-[#0ea5e9]/50 hover:text-slate-200"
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
                  key={prog.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex h-full flex-col border border-[#0ea5e9]/12 bg-[#071426] p-7 card-hover"
                >
                  <div className="mb-6 flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center border border-[#0ea5e9]/30 bg-[#0ea5e9]/5">
                      <Icon size={22} className="text-[#0ea5e9]" />
                    </div>
                    <span className="font-command text-3xl font-bold text-[#0ea5e9]/25">{String(prog.num).padStart(2, "0")}</span>
                  </div>
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className="font-command border border-[#0ea5e9]/30 bg-[#0ea5e9]/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#38bdf8]">
                      {prog.level}
                    </span>
                    <span className="border border-[#0ea5e9]/10 px-2.5 py-1 text-xs uppercase tracking-[0.12em] text-slate-400">
                      {prog.audience}
                    </span>
                  </div>
                  <h3 className="mb-4 text-xl font-extrabold text-white">{prog.title}</h3>
                  <div className="flex flex-1 flex-wrap content-start gap-2">
                    {prog.topics.slice(0, 3).map((t) => (
                      <span key={t} className="bg-[#050d1a] border border-[#0ea5e9]/10 px-2.5 py-1 text-xs text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/contact"
                    data-track={`programme-${prog.num}`}
                    className="mt-6 inline-flex w-fit items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#0ea5e9] hover:gap-3 transition-all"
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
      <section className="py-24 bg-[#071426] grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="max-w-3xl mb-12">
              <div className="font-command text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.24em] mb-3">Ways to Learn</div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-4">Choose the format that fits your time and goals.</h2>
              <p className="text-slate-400 leading-relaxed">From a 30-minute introduction to an intensive bootcamp or ongoing coaching.</p>
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="overflow-x-auto border border-[#0ea5e9]/15">
              <table className="w-full min-w-[560px] text-left">
                <thead>
                  <tr className="bg-[#050d1a]">
                    {["Learning format", "Purpose", "Typical duration"].map((h) => (
                      <th key={h} className="font-command px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#0ea5e9]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {learningFormats.map((row) => (
                    <tr key={row.format} className="border-t border-[#0ea5e9]/10 bg-[#071426] hover:bg-[#0ea5e9]/5 transition-colors">
                      <td className="px-6 py-4 font-semibold text-white">{row.format}</td>
                      <td className="px-6 py-4 text-sm text-slate-400">{row.purpose}</td>
                      <td className="px-6 py-4 text-sm text-slate-300">
                        <span className="inline-flex items-center gap-2">
                          <Clock3 size={14} className="text-[#0ea5e9]" />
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

      <CtaPanel
        eyebrow="Training for teams"
        title="Need training shaped around your organisation?"
        text="Business training is customised to your team, your tools and the work you do every day."
        primaryLabel="Discuss Team Training"
        track="team-training"
        secondaryLabel="View Workshops"
        secondaryHref="/workshops"
      />
    </div>
  );
}
