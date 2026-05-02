/* Neo-Industrial Futurism: CTA should feel like a decisive activation panel for enterprise engagement. */
import { ArrowRight, CalendarClock } from "lucide-react";
import { Link } from "wouter";
import { Reveal } from "./Motion";

export default function CTABanner() {
  return (
    <section className="section-tight">
      <Reveal className="card-panel p-8 md:p-11">
        <div className="card-content grid gap-8 lg:grid-cols-[1.4fr_.6fr] lg:items-center">
          <div>
            <span className="eyebrow"><span className="kicker-dot" />Engage MakZeon</span>
            <h2 className="mt-4 max-w-4xl font-heading text-3xl font-extrabold tracking-[-0.04em] text-white md:text-5xl">Turn operational complexity into intelligent, future-ready execution.</h2>
            <p className="mt-5 max-w-3xl text-slate-300">Whether you need energy expertise, AI adoption planning, project delivery assurance, or capability building, MakZeon can help shape a practical route from ambition to measurable progress.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1"><Link href="/contact" className="btn-primary"><CalendarClock className="h-4 w-4" />Book Consultation</Link><Link href="/services" className="btn-secondary">Explore Services <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </Reveal>
    </section>
  );
}
