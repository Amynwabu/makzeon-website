import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import FadeUp from "@/components/makzeon/FadeUp";
import PageHero from "@/components/makzeon/PageHero";
import CtaPanel from "@/components/makzeon/CtaPanel";
import { getIcon } from "@/lib/makzeon/icons";
import { faqs, pillars, serviceList } from "@/lib/makzeon/data";
import { ProductsGrid } from "@/components/makzeon/SiteSections";

export default function Services() {
  return (
    <div className="bg-[#07100B]">
      <PageHero
        eyebrow="Services & Products"
        title={
          <>
            Learn, adopt and build <span className="text-gradient">with AI.</span>
          </>
        }
        intro="Connected services that take you from first steps with AI to intelligent assistants, automated workflows and products of your own — plus the AI products we build ourselves."
      />

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {pillars.map((pillar, index) => {
            const Icon = getIcon(pillar.icon);
            return (
              <FadeUp key={pillar.id} delay={index * 0.04}>
                <article id={pillar.id} className="scroll-mt-24 grid overflow-hidden border border-[#859D30]/15 bg-[#111118] lg:grid-cols-[0.8fr_1.2fr]">
                  <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden border-b border-[#859D30]/15 bg-[#07100B] p-8 lg:border-b-0 lg:border-r">
                    <div className="absolute inset-0 grid-bg opacity-60" />
                    <div className="absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-[#859D30]/10 blur-3xl" />
                    <span className="relative font-command text-6xl font-bold text-[#859D30]/30">{pillar.num}</span>
                    <div className="relative flex h-16 w-16 items-center justify-center border border-[#859D30]/40 bg-[#859D30]/10">
                      <Icon size={30} className="text-[#9BB63B]" />
                    </div>
                  </div>
                  <div className="p-7 md:p-9">
                    <h2 className="text-2xl font-extrabold text-white">{pillar.title}</h2>
                    <p className="mt-2 text-[#9BB63B] font-semibold">{pillar.short}</p>
                    <p className="mt-5 text-base leading-relaxed text-slate-400">{pillar.description}</p>
                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                      {pillar.points.slice(0, 4).map((item) => (
                        <div key={item} className="flex items-start gap-2 text-sm text-slate-300">
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#859D30]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <Link
                      href={pillar.id === "products" ? "/services#our-products" : pillar.link}
                      data-track={`pillar-${pillar.id}`}
                      className="mt-8 inline-flex items-center gap-2 text-[#859D30] text-sm font-semibold hover:gap-3 transition-all"
                    >
                      {pillar.link === "/training" ? "Browse training programmes" : pillar.id === "products" ? "See our products" : "Talk to us about this"} <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              </FadeUp>
            );
          })}
        </div>
      </section>

      <section id="services" className="scroll-mt-24 py-24 border-t border-[#859D30]/10 bg-[#0B140E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="mb-10 max-w-3xl">
              <div className="font-command text-[#859D30] text-xs font-semibold uppercase tracking-[0.24em] mb-3">Our Services</div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white">Services</h2>
              <p className="mt-4 text-slate-400">Advice, implementation and technical support, scoped to your goals and budget.</p>
            </div>
          </FadeUp>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {serviceList.map((service) => {
              const Icon = getIcon(service.icon);
              return (
                <article key={service.id} id={service.id} className="flex scroll-mt-28 flex-col border border-[#859D30]/15 bg-[#111118] p-6">
                  <Icon size={22} className="mb-4 text-[#9BB63B]" aria-hidden />
                  <h3 className="text-lg font-extrabold text-white first-letter:uppercase">{service.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{service.summary}</p>
                  <Link href="/consult" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9BB63B] hover:text-[#C8DA7A]">
                    Book a consultation <ArrowRight size={14} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="our-products" className="scroll-mt-24 py-24 border-t border-[#859D30]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="mb-10 max-w-3xl">
              <div className="font-command text-[#859D30] text-xs font-semibold uppercase tracking-[0.24em] mb-3">Our Products</div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white">Products and platforms</h2>
              <p className="mt-4 text-slate-400">Each product is labelled as available, in pilot or in development.</p>
            </div>
          </FadeUp>
          <ProductsGrid />
        </div>
      </section>

      <section className="py-24 bg-[#111118]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="mb-12 max-w-3xl">
              <div className="font-command text-[#859D30] text-xs font-semibold uppercase tracking-[0.24em] mb-3">FAQ</div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white">Common questions</h2>
            </div>
          </FadeUp>
          <div className="grid gap-px border border-[#859D30]/15 bg-[#859D30]/15 lg:grid-cols-2">
            {faqs.map((item, index) => (
              <FadeUp key={item.question} delay={index * 0.05}>
                <article className="h-full bg-[#07100B] p-7">
                  <div className="font-command mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#859D30]">
                    Question {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="text-lg font-extrabold text-white">{item.question}</h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-400">{item.answer}</p>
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
