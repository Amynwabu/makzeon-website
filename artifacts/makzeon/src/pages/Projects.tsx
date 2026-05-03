import { useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { projects } from "@/lib/data";

const categories = ["All Projects", "AI & Technology", "Energy", "Infrastructure", "Consulting"];

function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.4, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All Projects");

  const filtered = activeCategory === "All Projects"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-[#080d1a]">
      {/* Page Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060b17]/97 via-[#060b17]/88 to-[#060b17]/50" />
        <div className="absolute inset-0 hero-grid-bg" />
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#0ea5e9] to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.2em] mb-4">Our Work</div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 max-w-2xl">
              Projects & Case Studies
            </h1>
            <p className="text-slate-300 text-lg max-w-xl">
              Delivering intelligent solutions that create real impact across energy, infrastructure, and AI transformation programmes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filters */}
          <FadeUp>
            <div className="flex flex-wrap gap-2 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] border transition-all duration-200 ${
                    activeCategory === cat
                      ? "bg-[#0ea5e9] text-[#060b17] border-[#0ea5e9]"
                      : "border-[#0ea5e9]/20 text-slate-400 hover:border-[#0ea5e9]/50 hover:text-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeUp>

          {/* Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <FadeUp key={project.id} delay={i * 0.08}>
                <motion.div
                  layout
                  className="group bg-[#0c1220] border border-[#0ea5e9]/10 overflow-hidden card-hover h-full flex flex-col"
                >
                  <div className="relative overflow-hidden h-52">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c1220] to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#0ea5e9] bg-[#060b17]/90 border border-[#0ea5e9]/30 px-2.5 py-1">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-white font-semibold text-base mb-3 leading-snug">{project.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed flex-1">{project.description}</p>

                    <div className="flex flex-wrap gap-2 mt-4 mb-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] text-slate-400 bg-[#0ea5e9]/5 border border-[#0ea5e9]/10 px-2 py-0.5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button className="inline-flex items-center gap-1.5 text-[#0ea5e9] text-xs font-semibold hover:gap-3 transition-all w-fit">
                      View Case Study <ChevronRight size={14} />
                    </button>
                  </div>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Have a project CTA */}
      <section className="py-20 bg-[#060b17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="border border-[#0ea5e9]/20 p-10 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 bg-[#080d1a] grid-bg">
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">Have a project in mind?</h2>
                <p className="text-slate-400 max-w-lg">
                  We'd love to hear how MakZeon can support your next programme. Book a consultation and let's start the conversation.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0ea5e9] text-[#060b17] font-semibold text-sm uppercase tracking-wide hover:bg-[#38bdf8] transition-all blue-glow group"
                >
                  Book Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
