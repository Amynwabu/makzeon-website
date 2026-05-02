import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Building2, Cpu, Factory, GraduationCap, ShieldCheck, Sparkles, Workflow, Zap } from "lucide-react";
import { assets, capabilities, projects } from "@/lib/data";
import { Reveal } from "@/components/ui/Motion";
import ProjectCard from "@/components/ui/ProjectCard";
import CTABanner from "@/components/ui/CTABanner";

const iconMap: Record<string, any> = { Zap, BrainCircuit, Workflow, GraduationCap };
const features = [
  [ShieldCheck, "Engineering Excellence", "Technical expertise and industry experience"],
  [BrainCircuit, "AI-Driven Solutions", "Intelligent systems for better decision-making"],
  [Workflow, "Structured Delivery", "Proven methodologies for successful delivery"],
  [Factory, "Industry Expertise", "Deep understanding of critical industries"],
];
const industries = [
  [Zap, "Energy", "Oil & Gas, Renewables"],
  [Building2, "Infrastructure", "Utilities, EPC, Construction"],
  [Factory, "Manufacturing", "Industrial, Process"],
  [GraduationCap, "Government & Education", "Public Sector, Institutions"],
];

export default function Home() {
  return (
    <>
      <section className="relative min-h-screen overflow-hidden border-b border-white/10 pt-28">
        <div className="absolute inset-0">
          <img src={assets.hero} alt="Industrial energy facility with AI network overlay" className="h-full w-full object-cover opacity-70" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#050d1f_0%,rgba(5,13,31,.92)_35%,rgba(5,13,31,.62)_68%,rgba(5,13,31,.35)_100%)]" />
          <div className="absolute inset-0 technical-grid opacity-70" />
          <div className="absolute left-[8%] top-[24%] h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        </div>
        <div className="container relative flex min-h-[calc(100vh-7rem)] flex-col justify-center pb-10">
          <motion.div initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="max-w-3xl">
            <p className="inline-flex items-center gap-2 border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-bold uppercase tracking-[0.16em] text-blue-100"><span className="h-2 w-2 bg-blue-300 shadow-[0_0_14px_rgba(59,130,246,.9)]" /> Engineering Excellence</p>
            <h1 className="mt-7 font-heading text-5xl font-extrabold leading-[0.94] tracking-[-0.055em] text-white md:text-7xl">Delivering Intelligent Energy and Technology Solutions</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">MakZeon provides integrated engineering, AI, and project delivery services across energy and infrastructure sectors. We help organisations design, build, operate efficiently, and transition to future-ready systems.</p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row"><a href="/services" className="btn-primary">Our Services <ArrowRight className="h-4 w-4" /></a><a href="/contact" className="btn-outline">Contact Us</a></div>
          </motion.div>
          <div className="mt-14 grid border-y border-white/10 bg-[#061329]/70 backdrop-blur md:grid-cols-4">
            {features.map(([Icon, title, text]) => <div key={String(title)} className="group border-white/10 p-6 md:border-r"><Icon className="h-6 w-6 text-blue-300" /><h3 className="mt-4 font-heading font-bold text-white">{title as string}</h3><p className="mt-2 text-sm text-slate-400">{text as string}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="grid items-center gap-12 lg:grid-cols-[.95fr_1.05fr]">
          <Reveal>
            <p className="eyebrow">Who We Are</p>
            <h2 className="section-title">Engineering capability for complex environments.</h2>
            <p className="section-copy">MakZeon is a multidisciplinary engineering and technology firm delivering practical solutions across energy, infrastructure, and digital operations.</p>
            <p className="mt-5 text-slate-400 leading-8">We combine deep technical expertise with structured project delivery and AI-enabled workflows to support organisations through high-value transformation and operational improvement.</p>
            <a href="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-300 hover:text-white">Learn More <ArrowRight className="h-4 w-4" /></a>
          </Reveal>
          <Reveal className="image-panel h-[430px]" delay={0.1}><img src={assets.boardroom} alt="MakZeon professional team meeting" className="h-full w-full object-cover" /></Reveal>
        </div>
      </section>

      <section className="section bg-[#061329]/55">
        <Reveal className="max-w-2xl"><p className="eyebrow">Core Capabilities</p><h2 className="section-title">Integrated services for intelligent delivery.</h2></Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((item, index) => { const Icon = iconMap[item.icon]; return <Reveal key={item.title} delay={index * 0.05} className="card-panel p-6"><Icon className="h-7 w-7 text-blue-300" /><h3 className="mt-5 font-heading text-xl font-bold text-white">{item.title}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{item.text}</p><a href="/services" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-300">Read More <ArrowRight className="h-4 w-4" /></a></Reveal> })}
        </div>
      </section>

      <section className="section">
        <Reveal><p className="eyebrow">Selected Experience</p><h2 className="section-title">Solutions that create measurable impact.</h2></Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">{projects.slice(0,3).map((project) => <ProjectCard key={project.title} {...project} />)}</div>
      </section>

      <section className="section bg-[#061329]/55">
        <Reveal><p className="eyebrow">Industries We Serve</p><h2 className="section-title">Critical sectors, practical intelligence.</h2></Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{industries.map(([Icon, title, text]) => <div key={String(title)} className="card-panel p-6"><Icon className="h-7 w-7 text-blue-300" /><h3 className="mt-5 font-heading text-lg font-bold text-white">{title as string}</h3><p className="mt-2 text-sm text-slate-400">{text as string}</p></div>)}</div>
      </section>
      <CTABanner />
    </>
  );
}
