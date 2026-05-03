import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Star, Lightbulb, Shield, TrendingUp, Linkedin } from "lucide-react";
import { metrics, values } from "@/lib/data";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Star, Lightbulb, Shield, TrendingUp,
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

export default function About() {
  return (
    <div className="bg-[#080d1a]">
      {/* Page Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060b17]/97 via-[#060b17]/88 to-[#060b17]/60" />
        <div className="absolute inset-0 hero-grid-bg" />
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#0ea5e9] to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.2em] mb-4">About MakZeon</div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 max-w-2xl leading-tight">
              Engineering excellence. Intelligent solutions. Measurable impact.
            </h1>
            <p className="text-slate-300 text-lg max-w-xl">
              We bridge the gap between advanced engineering, emerging AI, and practical project delivery to create lasting value for our clients.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeUp>
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-20 h-20 border border-[#0ea5e9]/15" />
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                  alt="MakZeon office"
                  className="w-full h-[460px] object-cover"
                />
                <div className="absolute -bottom-4 -right-4 w-20 h-20 border border-[#0ea5e9]/15" />
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div>
                <div className="text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.2em] mb-3">Our Story</div>
                <h2 className="text-3xl font-bold text-white mb-6">Built to bridge engineering and intelligence</h2>
                <p className="text-slate-400 leading-relaxed mb-4">
                  MakZeon was founded with a clear purpose: to close the gap between the physical demands of engineering and infrastructure and the transformative potential of artificial intelligence and data-driven decision-making.
                </p>
                <p className="text-slate-400 leading-relaxed mb-4">
                  Today, we serve organisations across energy, infrastructure, and industrial sectors — helping them design, build, optimise, and transform their operations. We combine deep technical expertise with structured delivery capability and a genuine commitment to client outcomes.
                </p>
                <p className="text-slate-400 leading-relaxed">
                  Our teams are engineers, analysts, data scientists, and project managers who have spent careers on real projects. We know what works in the field, not just in the boardroom.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-[#060b17] grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-px bg-[#0ea5e9]/10">
            <FadeUp>
              <div className="bg-[#080d1a] p-12">
                <div className="w-10 h-1 bg-[#0ea5e9] mb-6" />
                <div className="text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.2em] mb-4">Our Mission</div>
                <h3 className="text-2xl font-bold text-white mb-5">Transforming organisations through intelligent engineering</h3>
                <p className="text-slate-400 leading-relaxed">
                  To empower organisations through innovation, expertise, and precision — delivering engineering and technology solutions that improve operational performance, reduce risk, and create sustainable competitive advantage. We are committed to measurable outcomes, technical excellence, and partnerships built on trust.
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.15}>
              <div className="bg-[#080d1a] p-12">
                <div className="w-10 h-1 bg-[#0ea5e9] mb-6" />
                <div className="text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.2em] mb-4">Our Vision</div>
                <h3 className="text-2xl font-bold text-white mb-5">A more intelligent, resilient industrial world</h3>
                <p className="text-slate-400 leading-relaxed">
                  To be recognised as the leading specialist at the intersection of engineering intelligence, AI transformation, and complex project delivery — helping organisations across energy and infrastructure sectors operate more efficiently, make better decisions, and lead their sector's transition to a smarter, more sustainable future.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <div className="text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.2em] mb-3">What Guides Us</div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white">Our Values</h2>
            </div>
          </FadeUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => {
              const Icon = iconMap[val.icon];
              return (
                <FadeUp key={val.title} delay={i * 0.1}>
                  <div className="border border-[#0ea5e9]/15 p-8 card-hover bg-[#0c1220]">
                    <div className="w-11 h-11 border border-[#0ea5e9]/30 flex items-center justify-center mb-5 bg-[#0ea5e9]/5">
                      {Icon && <Icon size={20} className="text-[#0ea5e9]" />}
                    </div>
                    <h3 className="text-white font-semibold text-lg mb-3">{val.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{val.description}</p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 bg-[#060b17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <div className="text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.2em] mb-3">Our Team</div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white">Leadership</h2>
            </div>
          </FadeUp>

          <div className="max-w-4xl mx-auto">
            <FadeUp delay={0.1}>
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="relative">
                  <div className="absolute -top-3 -left-3 w-full h-full border border-[#0ea5e9]/15" />
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80"
                    alt="MakZeon Leadership"
                    className="w-full h-[400px] object-cover object-top relative z-10"
                  />
                </div>
                <div>
                  <div className="w-8 h-0.5 bg-[#0ea5e9] mb-5" />
                  <h3 className="text-white font-bold text-2xl mb-1">Founder & Lead Consultant</h3>
                  <p className="text-[#0ea5e9] text-sm font-medium uppercase tracking-wider mb-5">MakZeon</p>
                  <p className="text-slate-400 leading-relaxed mb-5">
                    An experienced engineer, researcher, and project leader with a strong background in energy systems, AI, engineering, infrastructure, and technology. Passionate about solving complex problems, building high-performance teams, and delivering meaningful technological impact.
                  </p>
                  <p className="text-slate-400 leading-relaxed mb-7">
                    With expertise spanning process engineering, AI implementation, and major programme delivery, the leadership team brings the rare combination of technical depth and commercial acumen that complex engagements demand.
                  </p>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#0ea5e9] text-sm font-semibold hover:gap-3 transition-all"
                  >
                    <Linkedin size={16} /> Connect on LinkedIn
                  </a>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-20 border-y border-[#0ea5e9]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((m, i) => (
              <FadeUp key={m.label} delay={i * 0.1}>
                <div className="text-center">
                  <div className="text-4xl lg:text-5xl font-bold text-[#0ea5e9] mb-2">{m.value}</div>
                  <div className="text-slate-400 text-sm">{m.label}</div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <h2 className="text-3xl font-bold text-white mb-4">Ready to work with MakZeon?</h2>
            <p className="text-slate-400 mb-8 max-w-md mx-auto">
              Let's explore how our expertise can support your organisation's goals.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#0ea5e9] text-[#060b17] font-semibold text-sm uppercase tracking-wide hover:bg-[#38bdf8] transition-all blue-glow group"
            >
              Get In Touch <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
