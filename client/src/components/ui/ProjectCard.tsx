import { ArrowRight } from "lucide-react";

type Props = { title: string; category: string; text: string; image: string };

export default function ProjectCard({ title, category, text, image }: Props) {
  return (
    <article className="group overflow-hidden border border-white/10 bg-[#07172f] transition duration-300 hover:-translate-y-1 hover:border-blue-400/60 hover:shadow-[0_24px_80px_rgba(26,111,255,.14)]">
      <div className="relative h-64 overflow-hidden">
        <img src={image} alt={title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050d1f] via-transparent to-transparent" />
        <span className="absolute left-5 top-5 border border-blue-300/40 bg-blue-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-blue-100 backdrop-blur">{category}</span>
      </div>
      <div className="p-6">
        <h3 className="font-heading text-xl font-bold text-white">{title}</h3>
        <p className="mt-3 min-h-14 text-sm leading-6 text-slate-400">{text}</p>
        <a href="#" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition hover:text-white">View Case Study <ArrowRight className="h-4 w-4" /></a>
      </div>
    </article>
  );
}
