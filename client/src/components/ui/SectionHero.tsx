/* Neo-Industrial Futurism: internal hero sections use dark image systems, grid texture, and concise executive messaging. */
import { assets } from "@/lib/data";
import { Reveal } from "./Motion";

type Props = { title: string; subtitle: string; image?: string; compact?: boolean; label?: string };
export default function SectionHero({ title, subtitle, image = assets.hero, compact = false, label = "MakZeon Command Brief" }: Props) {
  return (
    <section className={`relative overflow-hidden ${compact ? "py-24 md:py-28" : "py-28 md:py-36"}`}>
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-38" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#06101f] via-[#06101f]/82 to-[#06101f]/42" />
      <div className="absolute inset-0 tech-grid opacity-55" />
      <div className="orbital-ring -right-24 top-8 h-80 w-80" />
      <Reveal className="container relative">
        <span className="eyebrow"><span className="kicker-dot" />{label}</span>
        <h1 className="mt-5 max-w-4xl font-heading text-4xl font-extrabold tracking-[-0.05em] text-white md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{subtitle}</p>
      </Reveal>
    </section>
  );
}
