import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "@/lib/data";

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

export default function Services() {
  return (
    <div className="bg-[#080d1a]">
      {/* Page Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://d2xsxph8kpxj0f.cloudfront.net/93064684/7wKSAV5akw4MYW3LNE6Na9/makzeon-hero-industrial-ai-mUJum3SKSTuAj3Gfv75ndi.webp')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060b17]/97 via-[#060b17]/88 to-[#060b17]/50" />
        <div className="absolute inset-0 hero-grid-bg" />
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#0ea5e9] to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.2em] mb-4">What We Offer</div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 max-w-2xl leading-tight">
              Our Services
            </h1>
            <p className="text-slate-300 text-lg max-w-xl">
              Integrated solutions across energy, AI, project delivery, and capability building — delivering measurable outcomes at every stage.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <div>
        {services.map((service, i) => {
          const isEven = i % 2 === 0;
          const hasSecondary = "secondaryImage" in service && !!(service as { secondaryImage?: string }).secondaryImage;
          const secondaryImage = hasSecondary ? (service as { secondaryImage: string }).secondaryImage : null;

          return (
            <section key={service.id} className={`py-24 ${isEven ? "bg-[#080d1a]" : "bg-[#060b17]"}`}>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`grid lg:grid-cols-2 gap-16 items-center ${isEven ? "" : "lg:flex-row-reverse"}`}>
                  <FadeUp delay={isEven ? 0 : 0.1} className={isEven ? "" : "lg:order-2"}>
                    {hasSecondary ? (
                      /* Dual-image layout for Training */
                      <div className="relative">
                        <div className={`absolute -top-4 ${isEven ? "-left-4" : "-right-4"} w-20 h-20 border border-[#0ea5e9]/15`} />
                        <div className="grid grid-cols-2 gap-2">
                          <div className="overflow-hidden">
                            <img
                              src={service.image}
                              alt={`${service.title} - workshop`}
                              className="w-full h-[400px] object-cover"
                            />
                          </div>
                          <div className="overflow-hidden">
                            <img
                              src={secondaryImage!}
                              alt={`${service.title} - training`}
                              className="w-full h-[400px] object-cover"
                            />
                          </div>
                        </div>
                        <div className={`absolute -bottom-4 ${isEven ? "-right-4" : "-left-4"} w-20 h-20 border border-[#0ea5e9]/15`} />
                        <div className="absolute top-5 left-5 bg-[#060b17]/90 border border-[#0ea5e9]/30 px-3 py-1.5">
                          <span className="text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.15em]">
                            0{i + 1}
                          </span>
                        </div>
                      </div>
                    ) : (
                      /* Single-image layout */
                      <div className="relative">
                        <div className={`absolute -top-4 ${isEven ? "-left-4" : "-right-4"} w-20 h-20 border border-[#0ea5e9]/15`} />
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-[400px] object-cover"
                        />
                        <div className={`absolute -bottom-4 ${isEven ? "-right-4" : "-left-4"} w-20 h-20 border border-[#0ea5e9]/15`} />
                        <div className="absolute top-5 left-5 bg-[#060b17]/90 border border-[#0ea5e9]/30 px-3 py-1.5">
                          <span className="text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.15em]">
                            0{i + 1}
                          </span>
                        </div>
                      </div>
                    )}
                  </FadeUp>

                  <FadeUp delay={isEven ? 0.15 : 0} className={isEven ? "" : "lg:order-1"}>
                    <div>
                      <div className="text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.2em] mb-3">{service.subtitle}</div>
                      <h2 className="text-3xl lg:text-4xl font-bold text-white mb-5">{service.title}</h2>
                      <p className="text-slate-400 leading-relaxed mb-8">{service.description}</p>

                      <div className="space-y-3 mb-8">
                        {service.capabilities.map((cap) => (
                          <div key={cap} className="flex items-center gap-3">
                            <CheckCircle2 size={15} className="text-[#0ea5e9] shrink-0" />
                            <span className="text-slate-300 text-sm">{cap}</span>
                          </div>
                        ))}
                      </div>

                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#0ea5e9] text-[#060b17] font-semibold text-sm uppercase tracking-wide hover:bg-[#38bdf8] transition-all blue-glow-hover group"
                      >
                        Enquire Now <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </FadeUp>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* CTA Banner */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://d2xsxph8kpxj0f.cloudfront.net/93064684/7wKSAV5akw4MYW3LNE6Na9/makzeon-energy-project-delivery-LJtEnjdgZpfFWSSnQoKPab.webp')" }}
        />
        <div className="absolute inset-0 bg-[#060b17]/88" />
        <div className="absolute inset-0 hero-grid-bg opacity-40" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Ready to transform your organisation?
            </h2>
            <p className="text-slate-300 max-w-lg mx-auto mb-8">
              Let's discuss how we can help you achieve your goals.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#0ea5e9] text-[#060b17] font-semibold text-sm uppercase tracking-wide hover:bg-[#38bdf8] transition-all blue-glow group"
            >
              Book Consultation <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
