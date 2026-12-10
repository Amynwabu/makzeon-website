import FadeUp from "@/components/shared/FadeUp";
import PageHero from "@/components/shared/PageHero";
import CtaPanel from "@/components/shared/CtaPanel";
import { Eye, Target, CheckCircle2 } from "lucide-react";
import { getIcon } from "@/lib/icons";
import { brand, journey, values, whyMakzeon } from "@/lib/data";

const founderCredentials = [
  "PhD in Robotics & Deep Learning, Cranfield University",
  "University lecturer and Fellow of the Higher Education Academy (FHEA)",
  "Co-author of a book on education frameworks for the age of AI",
  "Member of the IET and reviewer for Springer and Nature publications",
];

export default function About() {
  return (
    <div className="bg-[#050d1a]">
      <PageHero
        eyebrow="About MakZeon"
        title={
          <>
            Making AI accessible <span className="text-gradient">to everyone.</span>
          </>
        }
        intro="MakZeon is an AI education, adoption, innovation and solutions company. We help individuals and small businesses learn, adopt and build with AI — confidently, responsibly and with real results."
      />

      {/* Vision & Mission */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {[
              { label: "Vision", icon: Eye, text: brand.vision },
              { label: "Mission", icon: Target, text: brand.mission },
            ].map(({ label, icon: Icon, text }, i) => (
              <FadeUp key={label} delay={i * 0.1}>
                <div className="command-panel h-full p-8 md:p-10">
                  <div className="flex items-center gap-3 mb-5">
                    <Icon size={20} className="text-[#0ea5e9]" />
                    <span className="font-command text-xs font-semibold uppercase tracking-[0.24em] text-[#0ea5e9]">{label}</span>
                  </div>
                  <p className="text-2xl font-bold leading-snug text-white">{text}</p>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.2}>
            <div className="mt-6 grid gap-px bg-[#0ea5e9]/15 sm:grid-cols-2 lg:grid-cols-4">
              {journey.map((stage) => {
                const Icon = getIcon(stage.icon);
                return (
                  <div key={stage.title} className="bg-[#071426] p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-command text-xs font-bold text-[#0ea5e9]">{stage.step}</span>
                      <Icon size={16} className="text-[#38bdf8]" />
                      <span className="text-white font-semibold">{stage.title}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-400">{stage.description}</p>
                  </div>
                );
              })}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Why MakZeon */}
      <section className="py-24 bg-[#071426] grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="max-w-3xl mb-14">
              <div className="font-command text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.24em] mb-3">Why MakZeon</div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-4">AI education that ends in real capability.</h2>
              <p className="text-slate-400 leading-relaxed">
                We build progressive capability — from basic AI literacy to building functional AI-powered solutions — and we make sure every learner leaves with something tangible.
              </p>
            </div>
          </FadeUp>
          <div className="grid gap-px bg-[#0ea5e9]/15 md:grid-cols-2 lg:grid-cols-3">
            {whyMakzeon.map((item, index) => (
              <FadeUp key={item.title} delay={index * 0.06}>
                <div className="h-full bg-[#050d1a] p-7 card-hover">
                  <div className="font-command mb-5 text-xs font-bold text-[#0ea5e9]">{item.num}</div>
                  <h3 className="text-lg font-extrabold text-white mb-3">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <FadeUp>
              <div className="command-panel p-8">
                <div className="font-command text-xs font-semibold uppercase tracking-[0.24em] text-[#0ea5e9] mb-3">Founder</div>
                <h2 className="text-3xl font-extrabold text-white">Dr Amaka Adiuku</h2>
                <p className="mt-2 text-[#38bdf8] font-semibold">AI researcher, educator and author</p>
              </div>
            </FadeUp>
            <FadeUp delay={0.15}>
              <div>
                <p className="text-slate-400 leading-relaxed mb-6">
                  MakZeon is led by an AI researcher and university educator who has spent years teaching deep learning, robotics and applied AI — and helping learners of every background turn understanding into working solutions.
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {founderCredentials.map((c) => (
                    <div key={c} className="flex items-start gap-3 border border-[#0ea5e9]/15 bg-[#071426] p-4">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#0ea5e9]" />
                      <span className="text-sm leading-relaxed text-slate-300">{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[#071426]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <div className="font-command text-[#0ea5e9] text-xs font-semibold uppercase tracking-[0.24em] mb-3">Values</div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white">How we work</h2>
            </div>
          </FadeUp>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => {
              const Icon = getIcon(val.icon);
              return (
                <FadeUp key={val.title} delay={i * 0.1}>
                  <div className="border border-[#0ea5e9]/15 p-8 card-hover bg-[#050d1a] h-full">
                    <div className="w-11 h-11 border border-[#0ea5e9]/30 flex items-center justify-center mb-5 bg-[#0ea5e9]/5">
                      <Icon size={20} className="text-[#0ea5e9]" />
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

      <CtaPanel
        title="Ready to make AI work for you?"
        text="Whether you're just starting out or ready to build, we'll help you find the right next step."
        secondaryLabel="View Workshops"
        secondaryHref="/workshops"
      />
    </div>
  );
}
