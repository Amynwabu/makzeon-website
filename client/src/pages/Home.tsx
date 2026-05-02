/* Neo-Industrial Futurism: homepage must establish MakZeon as a credible command-centre partner for energy, AI, and delivery transformation. */
import { ArrowRight, BrainCircuit, Factory, GraduationCap, ShieldCheck, Workflow, Zap, Network, Gauge, Building2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "wouter";
import { assets, capabilities, industries, metrics, process, projects } from "@/lib/data";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import CTABanner from "@/components/ui/CTABanner";
import ProjectCard from "@/components/ui/ProjectCard";

const iconMap: Record<string, LucideIcon> = { Zap, BrainCircuit, Workflow, GraduationCap };
const signals = [{ icon: ShieldCheck, title: "Engineering Excellence", text: "Technical rigour, practical judgement, and disciplined assurance." }, { icon: BrainCircuit, title: "AI-Driven Solutions", text: "Applied intelligence that improves decisions, workflows, and performance." }, { icon: Workflow, title: "Structured Delivery", text: "Governance, controls, and execution models for complex programmes." }, { icon: Factory, title: "Industry Expertise", text: "Deep understanding of asset-heavy, regulated, and operational environments." }];

export default function Home() {
  return (
    <>
      <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden">
        <img src={assets.hero} alt="Industrial energy facility with digital intelligence signals" className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06101f] via-[#06101f]/88 to-[#06101f]/25" />
        <div className="absolute inset-0 tech-grid opacity-70" />
        <div className="orbital-ring -right-40 top-24 h-[34rem] w-[34rem]" />
        <div className="container relative grid min-h-[calc(100vh-5rem)] items-center py-20">
          <Reveal className="max-w-5xl">
            <span className="eyebrow"><span className="kicker-dot" />Engineering Excellence</span>
            <h1 className="mt-7 max-w-5xl font-heading text-5xl font-extrabold leading-[0.95] tracking-[-0.07em] text-white md:text-7xl lg:text-8xl">Delivering Intelligent Energy and Technology Solutions</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300 md:text-xl">MakZeon integrates engineering expertise, AI adoption, project delivery discipline, and workforce capability to help organisations design, build, operate, and transform with confidence.</p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row"><Link href="/services" className="btn-primary">Explore Services <ArrowRight className="h-4 w-4" /></Link><Link href="/contact" className="btn-secondary">Contact Us</Link></div>
          </Reveal>
        </div>
        <div className="container relative -mt-2 grid gap-0 border-y border-white/10 bg-[#06101f]/80 backdrop-blur md:grid-cols-4">{signals.map((item) => <div key={item.title} className="border-white/10 p-7 md:border-r md:last:border-r-0"><item.icon className="h-7 w-7 text-blue-300" /><h3 className="mt-4 font-heading font-bold text-white">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{item.text}</p></div>)}</div>
      </section>

      <section className="section grid gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
        <Reveal><span className="eyebrow"><span className="kicker-dot" />Who We Are</span><h2 className="mt-5 font-heading text-4xl font-extrabold tracking-[-0.05em] text-white md:text-6xl">An engineering intelligence partner for high-stakes transformation.</h2><p className="mt-6 text-lg leading-8 text-slate-300">MakZeon helps organisations close the gap between strategy and operational reality. We combine technical engineering understanding, AI-enabled thinking, project governance, and practical capability building into one integrated advisory and delivery model.</p><p className="mt-5 leading-8 text-slate-400">The work is designed for leaders who need more than generic consulting: they need clarity, structure, technical credibility, and implementation pathways that can survive real-world complexity.</p></Reveal>
        <Reveal className="card-panel p-3"><div className="card-content"><img src={assets.boardroom} alt="Engineering and technology strategy meeting" className="h-[440px] w-full object-cover" /><div className="grid gap-3 border-t border-white/10 bg-[#06101f]/80 p-5 sm:grid-cols-3">{metrics.slice(0,3).map((m) => <div key={m.label}><p className="font-heading text-3xl font-extrabold text-white">{m.value}</p><p className="text-xs uppercase tracking-[0.18em] text-slate-500">{m.label}</p></div>)}</div></div></Reveal>
      </section>

      <section className="section-tight">
        <Reveal className="max-w-3xl"><span className="eyebrow"><span className="kicker-dot" />Core Capabilities</span><h2 className="mt-5 font-heading text-4xl font-extrabold tracking-[-0.05em] text-white md:text-5xl">Four connected capabilities. One future-ready operating model.</h2></Reveal>
        <Stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{capabilities.map((cap) => { const Icon = iconMap[cap.icon]; return <StaggerItem key={cap.title} className="card-panel p-6"><div className="card-content"><Icon className="h-8 w-8 text-blue-300" /><h3 className="mt-6 font-heading text-xl font-bold text-white">{cap.title}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{cap.text}</p><Link href="/services" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-200">Read More <ArrowRight className="h-4 w-4" /></Link></div></StaggerItem>; })}</Stagger>
      </section>

      <section className="section grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
        <Reveal><span className="eyebrow"><span className="kicker-dot" />How We Work</span><h2 className="mt-5 font-heading text-4xl font-extrabold tracking-[-0.05em] text-white">From diagnostic clarity to scalable capability.</h2><p className="mt-5 leading-8 text-slate-400">MakZeon’s approach is built to reduce ambiguity, convert insight into execution, and transfer capability into the client organisation.</p></Reveal>
        <div className="grid gap-4 md:grid-cols-2">{process.map((item) => <Reveal key={item.step} className="card-panel p-6"><div className="card-content"><span className="font-heading text-5xl font-extrabold text-blue-500/40">{item.step}</span><h3 className="mt-3 font-heading text-2xl font-bold text-white">{item.title}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{item.text}</p></div></Reveal>)}</div>
      </section>

      <section className="section-tight"><Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"><div><span className="eyebrow"><span className="kicker-dot" />Selected Experience</span><h2 className="mt-5 font-heading text-4xl font-extrabold tracking-[-0.05em] text-white md:text-5xl">Proof points across AI, energy, and delivery.</h2></div><Link href="/projects" className="btn-secondary">View All Projects <ArrowRight className="h-4 w-4" /></Link></Reveal><div className="mt-10 grid gap-6 lg:grid-cols-3">{projects.slice(0,3).map((project) => <ProjectCard key={project.title} {...project} />)}</div></section>

      <section className="section-tight"><Reveal className="card-panel p-7 md:p-10"><div className="card-content grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:items-center"><div><span className="eyebrow"><span className="kicker-dot" />Industries We Serve</span><h2 className="mt-4 font-heading text-3xl font-extrabold text-white">Built for asset-heavy and transformation-critical environments.</h2></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{industries.map((industry, i) => { const IndustryIcon = [Zap, Network, Gauge, Building2][i % 4]; return <div key={industry} className="stat-tile"><IndustryIcon className="mb-4 h-6 w-6 text-blue-300" /><p className="font-bold text-white">{industry}</p></div>; })}</div></div></Reveal></section>
      <CTABanner />
    </>
  );
}
