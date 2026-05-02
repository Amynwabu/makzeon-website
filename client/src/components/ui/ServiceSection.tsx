import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "./Motion";

type Props = { title: string; image: string; text: string; bullets: string[]; reverse?: boolean };

export default function ServiceSection({ title, image, text, bullets, reverse = false }: Props) {
  return (
    <Reveal className={`grid items-center gap-10 lg:grid-cols-2 ${reverse ? "lg:[&>div:first-child]:order-2" : ""}`}>
      <div className="image-panel h-[360px]">
        <img src={image} alt={title} className="h-full w-full object-cover transition duration-700 hover:scale-105" />
      </div>
      <div className="card-panel p-7 md:p-9">
        <p className="eyebrow">Service Capability</p>
        <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.03em] text-white">{title}</h2>
        <p className="mt-4 text-base leading-8 text-slate-300">{text}</p>
        <ul className="mt-6 grid gap-3">
          {bullets.map((bullet) => <li key={bullet} className="flex items-center gap-3 text-slate-300"><CheckCircle2 className="h-5 w-5 text-blue-300" />{bullet}</li>)}
        </ul>
        <a href="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-300 hover:text-white">Learn More <ArrowRight className="h-4 w-4" /></a>
      </div>
    </Reveal>
  );
}
