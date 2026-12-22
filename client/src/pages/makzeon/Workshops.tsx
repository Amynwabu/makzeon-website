import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChevronRight, Monitor, MapPin } from "lucide-react";
import FadeUp from "@/components/makzeon/FadeUp";
import PageHero from "@/components/makzeon/PageHero";
import CtaPanel from "@/components/makzeon/CtaPanel";
import { getIcon } from "@/lib/makzeon/icons";
import { workshops } from "@/lib/makzeon/data";

const tracks = ["All", ...Array.from(new Set(workshops.map((w) => w.track)))];

export default function Workshops() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? workshops : workshops.filter((w) => w.track === active);

  return (
    <div className="bg-[#07100B]">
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
          <span className="inline-flex items-center gap-2 border border-[#859D30]/25 px-3 py-1.5"><Monitor size={14} className="text-[#859D30]" /> Online</span>
          <span className="inline-flex items-center gap-2 border border-[#859D30]/25 px-3 py-1.5"><MapPin size={14} className="text-[#859D30]" /> In person</span>
        </div>
        <Link
          href="/pay"
          data-track="workshops-book-masterclass"
          className="mt-8 inline-flex items-center gap-2 bg-[#859D30] px-7 py-3.5 font-bold text-sm uppercase tracking-wide text-[#07100B] blue-glow hover:bg-[#9BB63B] transition-colors"
        >
          Book a masterclass <ChevronRight size={16} />
        </Link>
      </PageHero>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="font-command text-[#859D30] text-xs font-semibold uppercase tracking-[0.24em] mb-3">Signature Sessions</div>
                <h2 className="text-3xl font-extrabold text-white">Twelve workshops, one promise</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {tracks.map((t) => (
                  <button
                    key={t}
                    onClick={() => setActive(t)}
                    className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] border transition-all duration-200 ${
                      active === t
                        ? "bg-[#859D30] text-[#07100B] border-[#859D30]"
                        : "border-[#859D30]/20 text-slate-400 hover:border-[#859D30]/50 hover:text-slate-200"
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
                  className="flex h-full flex-col border border-[#859D30]/12 bg-[#111118] p-7 card-hover"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center border border-[#859D30]/30 bg-[#859D30]/5">
                      <Icon size={20} className="text-[#859D30]" />
                    </div>
                    <span className="font-command text-xs font-semibold uppercase tracking-[0.15em] text-[#9BB63B]">{w.track}</span>
                  </div>
                  <h3 className="mb-4 text-xl font-extrabold text-white">{w.title}</h3>
                  <p className="flex-1 text-slate-300 leading-relaxed">{w.outcome}</p>
                  <Link
                    href="/contact"
                    data-track={`workshop-${w.title.toLowerCase().replace(/\s+/g, "-")}`}
                    className="mt-6 inline-flex w-fit items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#859D30] hover:gap-3 transition-all"
                  >
                    Book or enquire <ChevronRight size={14} />
                  </Link>
                </motion.article>
              );
            })}
          </div>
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
