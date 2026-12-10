import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChevronRight, Monitor, MapPin } from "lucide-react";
import FadeUp from "@/components/shared/FadeUp";
import PageHero from "@/components/shared/PageHero";
import CtaPanel from "@/components/shared/CtaPanel";
import { getIcon } from "@/lib/icons";
import { tangibleOutcomes, workshops } from "@/lib/data";

const tracks = ["All", ...Array.from(new Set(workshops.map((w) => w.track)))];

export default function Workshops() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? workshops : workshops.filter((w) => w.track === active);

  return (
    <div className="bg-[#050d1a]">
      <PageHero
        eyebrow="Workshops & Masterclasses"
        title={
          <>
            Hands-on sessions. <span className="text-gradient">Tangible results.</span>
          </>
        }
        intro="Our signature workshops and masterclasses run regularly, online or in person. Each one is built around doing — so you leave with something that works."
      >
        <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-300">
          <span className="inline-flex items-center gap-2 border border-[#0ea5e9]/25 px-3 py-1.5"><Monitor size={14} className="text-[#0ea5e9]" /> Online</span>
          <span className="inline-flex items-center gap-2 border border-[#0ea5e9]/25 px-3 py-1.5"><MapPin size={14} className="text-[#0ea5e9]" /> In person</span>
        </div>
      </PageHero>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="font-command text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.24em] mb-3">Signature Sessions</div>
                <h2 className="text-3xl font-extrabold text-white">Twelve workshops, one promise</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {tracks.map((t) => (
                  <button
                    key={t}
                    onClick={() => setActive(t)}
                    className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] border transition-all duration-200 ${
                      active === t
                        ? "bg-[#0ea5e9] text-[#050d1a] border-[#0ea5e9]"
                        : "border-[#0ea5e9]/20 text-slate-400 hover:border-[#0ea5e9]/50 hover:text-slate-200"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </FadeUp>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((w) => {
              const Icon = getIcon(w.icon);
              return (
                <motion.article
                  layout
                  key={w.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex h-full flex-col border border-[#0ea5e9]/12 bg-[#071426] p-7 card-hover"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center border border-[#0ea5e9]/30 bg-[#0ea5e9]/5">
                      <Icon size={20} className="text-[#0ea5e9]" />
                    </div>
                    <span className="font-command text-[10px] font-semibold uppercase tracking-[0.15em] text-[#38bdf8]">{w.track}</span>
                  </div>
                  <h3 className="mb-4 text-xl font-extrabold text-white">{w.title}</h3>
                  <div className="flex-1 border border-[#0ea5e9]/15 bg-[#050d1a] p-4">
                    <div className="font-command mb-2 text-[10px] uppercase tracking-[0.16em] text-[#0ea5e9]">You will</div>
                    <p className="text-sm text-slate-300">{w.outcome}</p>
                  </div>
                  <Link
                    href="/contact"
                    data-track={`workshop-${w.title.toLowerCase().replace(/\s+/g, "-")}`}
                    className="mt-6 inline-flex w-fit items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#0ea5e9] hover:gap-3 transition-all"
                  >
                    Book or enquire <ChevronRight size={14} />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#071426] border-y border-[#0ea5e9]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.3fr] lg:items-center">
              <div>
                <div className="font-command text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.24em] mb-3">What you leave with</div>
                <h2 className="text-3xl font-extrabold text-white mb-4">Less theory without application.</h2>
                <p className="text-slate-400 leading-relaxed">Every participant leaves with at least one of these.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {tangibleOutcomes.map((o) => {
                  const Icon = getIcon(o.icon);
                  return (
                    <div key={o.title} className="flex items-center gap-3 border border-[#0ea5e9]/15 bg-[#050d1a] p-4">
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

      <CtaPanel
        eyebrow="Private sessions"
        title="Run a workshop for your team or community."
        text="Any of our workshops can be delivered privately for your business, school, network or event, online or in person."
        primaryLabel="Request a Private Workshop"
        track="private-workshop"
      />
    </div>
  );
}
