import { ArrowRight } from "lucide-react";
import { Reveal } from "./Motion";

export default function CTABanner() {
  return (
    <section className="section-tight">
      <Reveal>
        <div className="relative overflow-hidden border border-blue-400/25 bg-[#071a3b] p-8 shadow-[0_0_60px_rgba(26,111,255,.16)] md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(59,130,246,.32),transparent_35%),linear-gradient(135deg,rgba(26,111,255,.16),transparent_55%)]" />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow">Consultation Ready</p>
              <h2 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold tracking-[-0.03em] text-white md:text-4xl">Partner with MakZeon to deliver intelligent, future-ready solutions.</h2>
              <p className="mt-3 text-slate-300">Speak with us to explore how we can support your organisation.</p>
            </div>
            <a href="/contact" className="btn-primary shrink-0">Book Consultation <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
