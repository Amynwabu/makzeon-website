import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Settings, Brain, BarChart3, Award, Zap, Building2, Factory, Landmark, ChevronRight } from "lucide-react";
import { capabilities, projects, industries } from "@/lib/data";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Settings, Brain, BarChart3, Award, Zap, Building2, Factory, Landmark,
};

function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.4, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const selectedProjects = projects.slice(0, 3);

  return (
    <div className="bg-[#080d1a]">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060b17]/95 via-[#060b17]/80 to-[#060b17]/40" />
        <div className="absolute inset-0 hero-grid-bg" />

        {/* Blue accent line */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#0ea5e9] to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 pt-40">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 border border-[#0ea5e9]/30 bg-[#0ea5e9]/5">
              <div className="w-1.5 h-1.5 bg-[#0ea5e9] rounded-full animate-pulse" />
              <span className="text-[#0ea5e9] text-xs font-medium uppercase tracking-[0.2em]">Engineering Intelligence</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight max-w-3xl mb-6">
              Delivering{" "}
              <span className="text-gradient">Intelligent Energy</span>{" "}
              and Technology Solutions
            </h1>

            <p className="text-slate-300 text-lg max-w-xl mb-10 leading-relaxed">
              MakZeon provides integrated engineering, AI, and project delivery services across energy and infrastructure sectors — helping organisations design, build, operate efficiently, and transition to future-ready systems.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0ea5e9] text-[#060b17] font-semibold text-sm uppercase tracking-wide hover:bg-[#38bdf8] transition-all duration-200 blue-glow group"
              >
                Our Services
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-slate-600 text-slate-200 font-semibold text-sm uppercase tracking-wide hover:border-[#0ea5e9] hover:text-[#0ea5e9] transition-all duration-200"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <div className="w-px h-12 bg-gradient-to-b from-[#0ea5e9] to-transparent" />
        </motion.div>
      </section>

      {/* Capability Strip */}
      <section className="border-y border-[#0ea5e9]/15 bg-[#060b17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#0ea5e9]/10">
            {capabilities.map((cap, i) => {
              const Icon = iconMap[cap.icon];
              return (
                <FadeUp key={cap.title} delay={i * 0.1}>
                  <div className="lg:px-8 flex items-start gap-3">
                    {Icon && <Icon size={20} className="text-[#0ea5e9] mt-0.5 shrink-0" />}
                    <div>
                      <p className="text-white text-sm font-semibold mb-1">{cap.title}</p>
                      <p className="text-slate-500 text-xs leading-relaxed hidden lg:block">{cap.description.split(".")[0]}.</p>
                    </div>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeUp>
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-16 h-16 border border-[#0ea5e9]/20" />
                <img
                  src="https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80"
                  alt="MakZeon team"
                  className="w-full h-[420px] object-cover"
                />
                <div className="absolute -bottom-4 -right-4 w-16 h-16 border border-[#0ea5e9]/20" />
                {/* Stats overlay */}
                <div className="absolute bottom-6 left-6 bg-[#060b17]/95 border border-[#0ea5e9]/20 px-5 py-4">
                  <div className="flex gap-6">
                    <div className="text-center">
                      <p className="text-[#0ea5e9] text-2xl font-bold">50+</p>
                      <p className="text-slate-400 text-xs">Projects</p>
                    </div>
                    <div className="w-px bg-[#0ea5e9]/20" />
                    <div className="text-center">
                      <p className="text-[#0ea5e9] text-2xl font-bold">10+</p>
                      <p className="text-slate-400 text-xs">Years</p>
                    </div>
                    <div className="w-px bg-[#0ea5e9]/20" />
                    <div className="text-center">
                      <p className="text-[#0ea5e9] text-2xl font-bold">5+</p>
                      <p className="text-slate-400 text-xs">Countries</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div>
                <div className="text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.2em] mb-3">Who We Are</div>
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                  A multidisciplinary engineering and technology firm delivering real impact
                </h2>
                <p className="text-slate-400 leading-relaxed mb-4">
                  MakZeon was founded with a clear purpose: to bridge the gap between advanced engineering, emerging AI, and practical project delivery. We partner with organisations across energy, infrastructure, and industrial sectors to tackle their most complex operational challenges.
                </p>
                <p className="text-slate-400 leading-relaxed mb-8">
                  We believe deeply technical problems require deeply technical people — combined with the structured delivery capability to turn analysis into action and action into results. That's what MakZeon offers.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-[#0ea5e9] text-sm font-semibold hover:gap-3 transition-all"
                >
                  Learn More <ArrowRight size={16} />
                </Link>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-24 bg-[#060b17] grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <div className="text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.2em] mb-3">What We Do</div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white">Our Core Capabilities</h2>
            </div>
          </FadeUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#0ea5e9]/10">
            {capabilities.map((cap, i) => {
              const Icon = iconMap[cap.icon];
              return (
                <FadeUp key={cap.title} delay={i * 0.1}>
                  <div className="bg-[#080d1a] p-8 card-hover h-full">
                    <div className="w-12 h-12 border border-[#0ea5e9]/30 flex items-center justify-center mb-5 bg-[#0ea5e9]/5">
                      {Icon && <Icon size={22} className="text-[#0ea5e9]" />}
                    </div>
                    <h3 className="text-white font-semibold text-lg mb-3">{cap.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{cap.description}</p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Selected Experience */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <div>
                <div className="text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.2em] mb-3">Case Studies</div>
                <h2 className="text-3xl lg:text-4xl font-bold text-white">Selected Experience</h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-[#0ea5e9] text-sm font-semibold hover:gap-3 transition-all shrink-0"
              >
                View All Projects <ArrowRight size={16} />
              </Link>
            </div>
          </FadeUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectedProjects.map((project, i) => (
              <FadeUp key={project.id} delay={i * 0.1}>
                <div className="group bg-[#0c1220] border border-[#0ea5e9]/10 overflow-hidden card-hover h-full flex flex-col">
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c1220] via-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#0ea5e9] bg-[#0ea5e9]/10 border border-[#0ea5e9]/30 px-2.5 py-1">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-white font-semibold text-base mb-2 leading-tight">{project.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed flex-1">{project.description}</p>
                    <Link
                      href="/projects"
                      className="inline-flex items-center gap-1.5 text-[#0ea5e9] text-xs font-semibold mt-4 hover:gap-2.5 transition-all"
                    >
                      View Case Study <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24 bg-[#060b17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <div className="text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.2em] mb-3">Sector Focus</div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white">Industries We Serve</h2>
              <p className="text-slate-400 mt-3 max-w-xl mx-auto text-sm">
                Specialist capability across the sectors where engineering precision and intelligent solutions matter most.
              </p>
            </div>
          </FadeUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind, i) => {
              const Icon = iconMap[ind.icon];
              return (
                <FadeUp key={ind.title} delay={i * 0.1}>
                  <div className="border border-[#0ea5e9]/15 p-7 card-hover bg-[#080d1a]/50">
                    <div className="w-10 h-10 border border-[#0ea5e9]/30 flex items-center justify-center mb-4">
                      {Icon && <Icon size={18} className="text-[#0ea5e9]" />}
                    </div>
                    <h3 className="text-white font-semibold mb-2">{ind.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{ind.description}</p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80')" }}
        />
        <div className="absolute inset-0 bg-[#060b17]/90" />
        <div className="absolute inset-0 hero-grid-bg opacity-50" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="max-w-3xl">
              <div className="text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.2em] mb-4">Get Started</div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Partner with MakZeon to deliver intelligent, future-ready solutions
              </h2>
              <p className="text-slate-300 mb-8 text-base">
                Let's discuss how we can help you achieve your goals. Our team is ready to support your next engineering or technology programme.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0ea5e9] text-[#060b17] font-semibold text-sm uppercase tracking-wide hover:bg-[#38bdf8] transition-all blue-glow group"
                >
                  Book Consultation <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-slate-600 text-slate-200 font-semibold text-sm uppercase tracking-wide hover:border-[#0ea5e9] hover:text-[#0ea5e9] transition-all"
                >
                  Explore Services
                </Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
