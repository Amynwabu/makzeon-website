import { assets } from "@/lib/data";
import { Reveal } from "./Motion";

type Props = { title: string; subtitle: string; image?: string; compact?: boolean };

export default function SectionHero({ title, subtitle, image = assets.hero, compact = false }: Props) {
  return (
    <section className={`relative overflow-hidden border-b border-white/10 ${compact ? "pt-32 pb-16" : "pt-36 pb-24"}`}>
      <div className="absolute inset-0">
        <img src={image} alt="" className="h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#050d1f_0%,rgba(5,13,31,.85)_42%,rgba(5,13,31,.55)_100%)]" />
        <div className="absolute inset-0 technical-grid opacity-60" />
      </div>
      <div className="container relative">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">MakZeon Intelligence Node</p>
          <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-[-0.04em] text-white md:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">{subtitle}</p>
        </Reveal>
      </div>
    </section>
  );
}
