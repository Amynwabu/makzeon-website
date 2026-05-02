/* Neo-Industrial Futurism: projects page must communicate proof, maturity, and delivery confidence through evidence-rich cards. */
import { useState } from "react";
import { ArrowRight, BarChart3, BrainCircuit, Factory, ShieldCheck } from "lucide-react";
import SectionHero from "@/components/ui/SectionHero";
import ProjectCard from "@/components/ui/ProjectCard";
import CTABanner from "@/components/ui/CTABanner";
import { Reveal } from "@/components/ui/Motion";
import { assets, projects } from "@/lib/data";

const filters = ["All Projects", "AI & Technology", "Energy", "Infrastructure", "Consulting"];

export default function Projects() {
  const [active, setActive] = useState("All Projects");
  const visible = active === "All Projects" ? projects : projects.filter((project) => project.category === active);
  return <><SectionHero title="Projects & Case Studies" subtitle="Selected examples of intelligent solutions, project delivery support, AI adoption, and infrastructure-focused transformation." image={assets.command} label="Experience Portfolio" />
  <section className="section-tight"><Reveal className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]"><div><span className="eyebrow"><span className="kicker-dot" />Evidence-Led Delivery</span><h2 className="mt-5 font-heading text-4xl font-extrabold text-white">From inspection intelligence to programme assurance.</h2></div><p className="text-lg leading-8 text-slate-300">MakZeon’s project experience demonstrates a practical blend of engineering context, digital tooling, AI strategy, project governance, and capability development. Each engagement is structured around measurable progress rather than technology for its own sake.</p></Reveal><div className="mt-10 grid gap-5 md:grid-cols-4">{[{icon: BrainCircuit, title: "AI Integration"}, {icon: Factory, title: "Energy Operations"}, {icon: BarChart3, title: "Digital Controls"}, {icon: ShieldCheck, title: "Delivery Assurance"}].map((item) => <Reveal key={item.title} className="card-panel p-6"><div className="card-content"><item.icon className="h-7 w-7 text-blue-300" /><h3 className="mt-4 font-heading font-bold text-white">{item.title}</h3></div></Reveal>)}</div></section>
  <section className="section-tight"><div className="flex flex-wrap gap-3">{filters.map((filter) => <button key={filter} onClick={() => setActive(filter)} className={`border px-4 py-2 text-sm font-extrabold transition ${active === filter ? "border-blue-300 bg-blue-600 text-white" : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-blue-300/50"}`}>{filter}</button>)}</div><div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{visible.map((project) => <ProjectCard key={project.title} {...project} />)}</div></section>
  <section className="section-tight"><Reveal className="card-panel p-8"><div className="card-content grid gap-6 lg:grid-cols-[1fr_.45fr] lg:items-center"><div><span className="eyebrow"><span className="kicker-dot" />Case Study Expansion</span><h2 className="mt-4 font-heading text-3xl font-extrabold text-white">Ready to turn these summaries into detailed case studies.</h2><p className="mt-4 text-slate-400">Each project card can be expanded into a dedicated page with challenge, approach, technical architecture, delivery model, outcomes, lessons learned, and related services.</p></div><a href="/contact" className="btn-primary">Request Case Study Support <ArrowRight className="h-4 w-4" /></a></div></Reveal></section><CTABanner /></>;
}
