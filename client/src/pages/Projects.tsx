import { useState } from "react";
import SectionHero from "@/components/ui/SectionHero";
import ProjectCard from "@/components/ui/ProjectCard";
import CTABanner from "@/components/ui/CTABanner";
import { Reveal } from "@/components/ui/Motion";
import { projects, assets } from "@/lib/data";

const tabs = ["All Projects", "AI & Technology", "Energy", "Infrastructure", "Consulting"];

export default function Projects() {
  const [active, setActive] = useState("All Projects");
  const filtered = active === "All Projects" ? projects : projects.filter((p) => p.category === active);
  return <>
    <SectionHero title="Projects & Case Studies" subtitle="Delivering intelligent solutions that create real impact." image={assets.command} compact />
    <section className="section"><Reveal><div className="flex flex-wrap gap-3">{tabs.map((tab) => <button key={tab} onClick={() => setActive(tab)} className={`px-5 py-3 text-sm font-bold transition ${active === tab ? "bg-blue-600 text-white shadow-[0_0_28px_rgba(26,111,255,.32)]" : "border border-white/10 bg-white/5 text-slate-300 hover:border-blue-400/60 hover:text-white"}`}>{tab}</button>)}</div></Reveal><div className="mt-10 grid gap-6 lg:grid-cols-2">{filtered.map((project) => <ProjectCard key={project.title} {...project} />)}</div></section>
    <CTABanner />
  </>;
}
