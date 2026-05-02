/* Neo-Industrial Futurism: service sections alternate like technical mission modules with clear outcomes. */
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Reveal } from "./Motion";

type Props = { title: string; eyebrow: string; image: string; text: string; bullets: string[]; outcomes: string[]; reverse?: boolean };
export default function ServiceSection({ title, eyebrow, image, text, bullets, outcomes, reverse = false }: Props) {
  return (
    <Reveal className={`grid gap-8 lg:grid-cols-2 lg:items-stretch ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
      <div className="card-panel min-h-[430px]"><div className="card-content h-full"><img src={image} alt={title} className="h-full min-h-[430px] w-full object-cover opacity-90" /></div></div>
      <div className="card-panel p-7 md:p-10">
        <div className="card-content">
          <span className="eyebrow"><span className="kicker-dot" />{eyebrow}</span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-[-0.04em] text-white md:text-4xl">{title}</h2>
          <p className="mt-5 leading-8 text-slate-300">{text}</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">{bullets.map((item) => <span key={item} className="flex gap-3 text-sm text-slate-300"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />{item}</span>)}</div>
          <div className="mt-8 grid gap-3 md:grid-cols-3">{outcomes.map((outcome) => <div key={outcome} className="stat-tile"><p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-200">Outcome</p><p className="mt-2 text-sm font-semibold text-white">{outcome}</p></div>)}</div>
          <a href="/contact" className="mt-8 inline-flex items-center gap-2 font-extrabold text-blue-200">Discuss this service <ArrowRight className="h-4 w-4" /></a>
        </div>
      </div>
    </Reveal>
  );
}
