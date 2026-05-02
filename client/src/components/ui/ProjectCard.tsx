/* Neo-Industrial Futurism: project cards are evidence panels with image-led credibility and measurable impact language. */
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Motion";

type Props = { title: string; category: string; image: string; text: string; impact?: string; tags?: string[] };
export default function ProjectCard({ title, category, image, text, impact, tags = [] }: Props) {
  return (
    <Reveal className="group card-panel h-full">
      <div className="card-content">
        <div className="relative h-64 overflow-hidden"><img src={image} alt={title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-[#06101f] via-transparent to-transparent" /><span className="absolute left-4 top-4 border border-blue-300/35 bg-blue-950/75 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-blue-100 backdrop-blur">{category}</span></div>
        <div className="p-6">
          <h3 className="font-heading text-xl font-bold text-white">{title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>
          {impact && <p className="mt-4 border-l-2 border-blue-300/70 pl-4 text-sm font-semibold text-blue-100">{impact}</p>}
          <div className="mt-5 flex flex-wrap gap-2">{tags.map((tag) => <span key={tag} className="border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300">{tag}</span>)}</div>
          <a href="#" className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-blue-200 transition hover:text-white">View Case Study <ArrowRight className="h-4 w-4" /></a>
        </div>
      </div>
    </Reveal>
  );
}
