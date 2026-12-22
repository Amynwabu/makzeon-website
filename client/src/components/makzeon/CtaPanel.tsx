import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import FadeUp from "./FadeUp";

export default function CtaPanel({
  eyebrow = "Next step",
  title,
  text,
  primaryLabel = "Book a Discovery Call",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  track = "book-discovery-call",
}: {
  eyebrow?: string;
  title: string;
  text: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  track?: string;
}) {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 hero-grid-bg opacity-50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="command-panel p-8 md:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <div className="font-command text-[#859D30] text-xs font-semibold uppercase tracking-[0.24em] mb-3">{eyebrow}</div>
              <h2 className="text-3xl font-extrabold text-white mb-3">{title}</h2>
              <p className="text-slate-400 leading-relaxed">{text}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4 lg:mt-0 lg:shrink-0">
              <Link
                href={primaryHref}
                data-track={track}
                className="inline-flex items-center gap-2 bg-[#859D30] px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-[#07100B] transition-all hover:bg-[#9BB63B] blue-glow"
              >
                {primaryLabel} <ArrowRight size={16} />
              </Link>
              {secondaryLabel && secondaryHref && (
                <Link
                  href={secondaryHref}
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#859D30]/30 text-slate-200 font-semibold text-sm uppercase tracking-wide hover:border-[#859D30] hover:text-[#859D30] transition-all"
                >
                  {secondaryLabel}
                </Link>
              )}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
