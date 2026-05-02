from pathlib import Path

root = Path('/home/ubuntu/makzeon-website')
client = root / 'client'
src = client / 'src'

files = {}

files[client / 'index.html'] = '''<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1" />
    <title>MakZeon | Intelligent Energy, AI & Project Delivery</title>
    <meta name="description" content="MakZeon delivers integrated engineering, AI, consulting, and project delivery solutions for energy and infrastructure organisations." />
    <meta property="og:title" content="MakZeon | Intelligent Energy, AI & Project Delivery" />
    <meta property="og:description" content="Engineering intelligence, AI-driven solutions, and structured delivery for future-ready energy and infrastructure projects." />
    <meta property="og:image" content="https://d2xsxph8kpxj0f.cloudfront.net/93064684/7wKSAV5akw4MYW3LNE6Na9/makzeon-hero-industrial-ai-mUJum3SKSTuAj3Gfv75ndi.webp" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@600;700;800&family=Source+Sans+3:wght@400;500;600;700&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
    <script defer src="%VITE_ANALYTICS_ENDPOINT%/umami" data-website-id="%VITE_ANALYTICS_WEBSITE_ID%"></script>
  </body>
</html>
'''

files[src / 'App.tsx'] = '''import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Insights from "./pages/Insights";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/services" component={Services} />
        <Route path="/projects" component={Projects} />
        <Route path="/insights" component={Insights} />
        <Route path="/contact" component={Contact} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
'''

files[src / 'lib' / 'data.ts'] = '''export const assets = {
  hero: "https://d2xsxph8kpxj0f.cloudfront.net/93064684/7wKSAV5akw4MYW3LNE6Na9/makzeon-hero-industrial-ai-mUJum3SKSTuAj3Gfv75ndi.webp",
  inspection: "https://d2xsxph8kpxj0f.cloudfront.net/93064684/7wKSAV5akw4MYW3LNE6Na9/makzeon-ai-inspection-robotics-dZYY9QLejjY6jfgedD8tjq.webp",
  command: "https://d2xsxph8kpxj0f.cloudfront.net/93064684/7wKSAV5akw4MYW3LNE6Na9/makzeon-digital-command-center-Ymdgey6sKNcwgNG79FjgmA.webp",
  delivery: "https://d2xsxph8kpxj0f.cloudfront.net/93064684/7wKSAV5akw4MYW3LNE6Na9/makzeon-energy-project-delivery-LJtEnjdgZpfFWSSnQoKPab.webp",
  insights: "https://d2xsxph8kpxj0f.cloudfront.net/93064684/7wKSAV5akw4MYW3LNE6Na9/makzeon-insights-offshore-energy-Xe6fuSy2tfTDSzJSMKgaDr.webp",
  building: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80",
  boardroom: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80",
  training: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=80",
  leader: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
  aiBrain: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
  transmission: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1400&q=80",
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export const capabilities = [
  { title: "Energy Solutions", text: "Technical and project advisory services across oil & gas, renewables, and energy infrastructure.", icon: "Zap" },
  { title: "AI & Consulting", text: "AI integration, automation, and digital transformation advisory for operational excellence.", icon: "BrainCircuit" },
  { title: "Project Delivery", text: "Structured project execution using industry best practices across complex environments.", icon: "Workflow" },
  { title: "Training & Capability", text: "Workforce development and technical skills training to create industry-ready teams.", icon: "GraduationCap" },
];

export const projects = [
  { title: "AI-Powered X-ray Inspection System", category: "AI & Technology", image: assets.inspection, text: "Developed an intelligent inspection system integrating robotics, X-ray imaging, and AI for automated defect detection." },
  { title: "Gas Plant Efficiency Optimisation", category: "Energy", image: assets.hero, text: "Delivered data-driven optimisation to improve operational efficiency and reduce energy consumption." },
  { title: "Digital Transformation for EPC", category: "Infrastructure", image: assets.command, text: "Implemented digital workflows and dashboards improving project visibility, collaboration, and risk management." },
  { title: "Infrastructure Project Support", category: "Infrastructure", image: assets.transmission, text: "Provided end-to-end project management and engineering support for a large-scale infrastructure programme." },
  { title: "AI Strategy & Roadmap", category: "Consulting", image: assets.aiBrain, text: "Developed a comprehensive AI adoption roadmap targeting automation across energy-sector operations." },
  { title: "Training Programme Delivery", category: "Consulting", image: assets.training, text: "Designed and delivered technical capability programmes for engineers across multiple disciplines." },
];

export const services = [
  { title: "Energy Solutions", image: assets.hero, text: "Technical and advisory services across the energy value chain, from upstream operations to infrastructure development and energy transition.", bullets: ["Oil & Gas Operations Support", "Infrastructure & EPC Support", "Energy Transition & Sustainability", "Asset Optimisation"] },
  { title: "AI & Consulting", image: assets.aiBrain, text: "We help organisations harness the power of AI and data to transform operations, automate workflows, and drive innovation.", bullets: ["AI Strategy & Roadmap", "Process Automation", "Data Analytics & AI Solutions", "Digital Transformation"] },
  { title: "Project Delivery", image: assets.delivery, text: "Our project management services support successful delivery of complex programmes on time, within budget, and to high standards.", bullets: ["Project & Programme Management", "Risk & Cost Management", "NEC Contract Management", "Delivery Assurance"] },
  { title: "Training & Capability", image: assets.training, text: "We develop practical skills and organisational capability to help teams adapt, innovate, and thrive in changing technical environments.", bullets: ["AI & Digital Skills Training", "Engineering & Technical Training", "Corporate Workshops", "Knowledge Transfer"] },
];
'''

files[src / 'components' / 'ui' / 'Motion.tsx'] = '''import { motion } from "framer-motion";
import type { PropsWithChildren } from "react";

export function Reveal({ children, className = "", delay = 0 }: PropsWithChildren<{ className?: string; delay?: number }>) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
'''

files[src / 'components' / 'layout' / 'Logo.tsx'] = '''import { Cpu } from "lucide-react";

export default function Logo() {
  return (
    <a href="/" className="group flex items-center gap-3" aria-label="MakZeon home">
      <span className="relative grid h-10 w-10 place-items-center overflow-hidden border border-blue-400/35 bg-blue-500/10 shadow-[0_0_26px_rgba(26,111,255,.24)]">
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,.55),transparent_55%)]" />
        <Cpu className="relative h-5 w-5 text-blue-200" />
      </span>
      <span className="leading-none">
        <span className="block font-heading text-[15px] font-extrabold tracking-[0.22em] text-white">MAKZEON</span>
        <span className="mt-1 block text-[10px] uppercase tracking-[0.18em] text-slate-500">Engineering Intelligence</span>
      </span>
    </a>
  );
}
'''

files[src / 'components' / 'layout' / 'Navbar.tsx'] = '''import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "@/lib/data";
import Logo from "./Logo";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-white/10 bg-[#050d1f]/90 shadow-[0_18px_60px_rgba(0,0,0,.35)] backdrop-blur-xl" : "bg-[#050d1f]/45 backdrop-blur-md"}`}>
      <div className="container flex h-20 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link text-sm font-semibold text-slate-300 hover:text-white">{item.label}</a>
          ))}
        </nav>
        <div className="hidden lg:block">
          <a href="/contact" className="btn-primary text-sm">Book Consultation</a>
        </div>
        <button className="grid h-11 w-11 place-items-center border border-white/10 bg-white/5 text-white lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-[#061329]/95 px-6 py-5 backdrop-blur-xl lg:hidden">
          <nav className="grid gap-4">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="text-base font-semibold text-slate-200">{item.label}</a>
            ))}
            <a href="/contact" className="btn-primary mt-2 text-center">Book Consultation</a>
          </nav>
        </div>
      )}
    </header>
  );
}
'''

files[src / 'components' / 'layout' / 'Footer.tsx'] = '''import { Linkedin, Twitter, Facebook, MapPin, Mail, Phone, Send } from "lucide-react";
import Logo from "./Logo";

const columns = [
  { title: "Company", links: ["About Us", "Services", "Projects", "Insights", "Careers"] },
  { title: "Services", links: ["Energy Solutions", "AI & Consulting", "Project Delivery", "Training & Capability"] },
  { title: "Quick Links", links: ["Case Studies", "Blog", "Contact Us", "Book Consultation"] },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#061329]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(26,111,255,.18),transparent_34%),linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] bg-[length:auto,56px_56px,56px_56px]" />
      <div className="container relative py-14">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">Engineering Intelligence. Powering the Future through integrated energy, AI, and delivery capability.</p>
            <div className="mt-6 flex gap-3 text-slate-400">
              {[Linkedin, Twitter, Facebook, Send].map((Icon, index) => <a key={index} href="#" className="grid h-9 w-9 place-items-center border border-white/10 bg-white/5 transition hover:border-blue-400/60 hover:text-blue-200"><Icon className="h-4 w-4" /></a>)}
            </div>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-white">{column.title}</h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-400">
                {column.links.map((link) => <li key={link}><a href="#" className="transition hover:text-blue-200">{link}</a></li>)}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-white">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-slate-400">
              <li className="flex gap-3"><Mail className="h-4 w-4 text-blue-300" /> info@makzeon.com</li>
              <li className="flex gap-3"><Phone className="h-4 w-4 text-blue-300" /> +44 1234 567890</li>
              <li className="flex gap-3"><MapPin className="h-4 w-4 text-blue-300" /> London, United Kingdom</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-sm text-slate-500">© 2024 MakZeon. All rights reserved.</div>
      </div>
    </footer>
  );
}
'''

files[src / 'components' / 'layout' / 'Layout.tsx'] = '''import type { PropsWithChildren } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-[#050d1f] text-slate-100">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
'''

files[src / 'components' / 'ui' / 'SectionHero.tsx'] = '''import { assets } from "@/lib/data";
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
'''

files[src / 'components' / 'ui' / 'CTABanner.tsx'] = '''import { ArrowRight } from "lucide-react";
import { Reveal } from "./Motion";

export default function CTABanner() {
  return (
    <section className="section-tight">
      <Reveal>
        <div className="relative overflow-hidden border border-blue-400/25 bg-[#071a3b] p-8 shadow-[0_0_60px_rgba(26,111,255,.16)] md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(59,130,246,.32),transparent_35%),linear-gradient(135deg,rgba(26,111,255,.16),transparent_55%)]" />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow">Consultation Ready</p>
              <h2 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold tracking-[-0.03em] text-white md:text-4xl">Partner with MakZeon to deliver intelligent, future-ready solutions.</h2>
              <p className="mt-3 text-slate-300">Speak with us to explore how we can support your organisation.</p>
            </div>
            <a href="/contact" className="btn-primary shrink-0">Book Consultation <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
'''

files[src / 'components' / 'ui' / 'ProjectCard.tsx'] = '''import { ArrowRight } from "lucide-react";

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
'''

files[src / 'components' / 'ui' / 'ServiceSection.tsx'] = '''import { ArrowRight, CheckCircle2 } from "lucide-react";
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
'''

files[src / 'pages' / 'Home.tsx'] = '''import { motion } from "framer-motion";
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
'''

files[src / 'pages' / 'About.tsx'] = '''import { Award, Crosshair, Diamond, Globe2 } from "lucide-react";
import SectionHero from "@/components/ui/SectionHero";
import { Reveal } from "@/components/ui/Motion";
import { assets } from "@/lib/data";

const values = [[Award,"Excellence","We deliver quality in everything we do"],[Crosshair,"Innovation","We think creatively and create intelligent solutions"],[Diamond,"Integrity","We work with honesty, transparency, and respect"],[Globe2,"Impact","We create work that makes a difference"]];
const stats = [["10+","Years of Experience"],["50+","Projects Delivered"],["20+","Clients Served"],["5+","Countries Supported"]];

export default function About() {
  return <>
    <SectionHero title="About MakZeon" subtitle="Engineering excellence. Intelligent solutions. Measurable impact." image={assets.command} compact />
    <section className="section"><div className="grid items-center gap-12 lg:grid-cols-2"><Reveal><p className="eyebrow">Our Story</p><h2 className="section-title">Built to bridge advanced technology and real engineering challenges.</h2><p className="section-copy">MakZeon was founded with a clear purpose: to help organisations adopt intelligent technology while maintaining the engineering discipline required in high-stakes operational environments.</p><p className="mt-5 text-slate-400 leading-8">Our work combines technical analysis, project delivery, data-enabled transformation, and capability development, giving clients a practical path from strategy to implementation.</p></Reveal><Reveal className="image-panel h-[420px]"><img src={assets.building} alt="Modern MakZeon office building" className="h-full w-full object-cover" /></Reveal></div></section>
    <section className="section bg-[#061329]/55"><div className="grid gap-6 lg:grid-cols-2"><Reveal className="card-panel p-8"><p className="eyebrow">Mission</p><h3 className="mt-3 font-heading text-2xl font-bold text-white">To empower organisations through innovation, expertise, and capability.</h3><p className="mt-4 leading-8 text-slate-400">We deliver solutions that enhance efficiency, enable growth, and support sustainable development.</p></Reveal><Reveal className="card-panel p-8" delay={0.1}><p className="eyebrow">Vision</p><h3 className="mt-3 font-heading text-2xl font-bold text-white">To shape a smarter, more sustainable future.</h3><p className="mt-4 leading-8 text-slate-400">We aim to be a trusted leader in intelligent engineering and technology solutions.</p></Reveal></div></section>
    <section className="section"><Reveal><p className="eyebrow text-center">Our Values</p><h2 className="section-title text-center">Principles that guide delivery.</h2></Reveal><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{values.map(([Icon,title,text]) => <Reveal key={String(title)} className="card-panel p-6 text-center"><Icon className="mx-auto h-7 w-7 text-blue-300" /><h3 className="mt-5 font-heading text-lg font-bold text-white">{title as string}</h3><p className="mt-2 text-sm text-slate-400">{text as string}</p></Reveal>)}</div></section>
    <section className="section bg-[#061329]/55"><div className="grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr]"><Reveal className="image-panel h-[390px]"><img src={assets.leader} alt="Founder and lead consultant" className="h-full w-full object-cover object-top" /></Reveal><Reveal><p className="eyebrow">Leadership</p><h2 className="section-title">Founder & Lead Consultant</h2><p className="section-copy">An engineering professional, AI researcher, and project leader with a strong track record across energy, infrastructure, and technology sectors.</p><p className="mt-5 text-slate-400 leading-8">The leadership approach is grounded in practical problem-solving, disciplined execution, and a commitment to meaningful operational impact.</p><a href="#" className="mt-7 inline-block font-bold text-blue-300 hover:text-white">Connect on LinkedIn →</a></Reveal></div><div className="mt-12 grid gap-4 border border-white/10 bg-[#050d1f]/75 p-6 md:grid-cols-4">{stats.map(([num,label]) => <div key={label} className="p-4 text-center"><div className="font-heading text-4xl font-extrabold text-white">{num}</div><div className="mt-2 text-sm text-slate-400">{label}</div></div>)}</div></section>
  </>;
}
'''

files[src / 'pages' / 'Services.tsx'] = '''import SectionHero from "@/components/ui/SectionHero";
import ServiceSection from "@/components/ui/ServiceSection";
import CTABanner from "@/components/ui/CTABanner";
import { services, assets } from "@/lib/data";

export default function Services() {
  return <>
    <SectionHero title="Our Services" subtitle="Integrated solutions across energy, AI, and project delivery." image={assets.hero} compact />
    <section className="section space-y-14">{services.map((service, index) => <ServiceSection key={service.title} {...service} reverse={index % 2 === 1} />)}</section>
    <CTABanner />
  </>;
}
'''

files[src / 'pages' / 'Projects.tsx'] = '''import { useState } from "react";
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
'''

files[src / 'pages' / 'Insights.tsx'] = '''import { ArrowRight } from "lucide-react";
import SectionHero from "@/components/ui/SectionHero";
import { Reveal } from "@/components/ui/Motion";
import { assets } from "@/lib/data";

const recent = ["Project Transformation in the Era of AI", "Risk Practices for Successful Energy Delivery", "Smarter Systems for Sustainable Assets", "From Data Dashboards to Better Decisions"];

export default function Insights() {
  return <>
    <SectionHero title="Insights" subtitle="Thought leadership and perspectives on engineering, AI, and the future." image={assets.insights} compact />
    <section className="section"><div className="grid gap-8 lg:grid-cols-[2fr_1fr]"><div className="space-y-7"><Reveal className="overflow-hidden border border-white/10 bg-[#07172f]"><img src={assets.insights} alt="Future energy insight" className="h-80 w-full object-cover" /><div className="p-7"><p className="eyebrow">AI & Technology</p><h2 className="mt-3 font-heading text-3xl font-extrabold text-white">The Role of AI in the Future of Energy</h2><p className="mt-2 text-sm text-slate-500">May 15, 2024 | By MakZeon Team</p><p className="mt-5 leading-8 text-slate-300">Artificial intelligence is rapidly transforming the energy sector by enabling smarter decision-making, predictive maintenance, and operational automation.</p><h3 className="mt-6 font-heading text-xl font-bold text-white">Key Applications</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-slate-400"><li>Predictive maintenance and asset-health monitoring</li><li>Operational optimisation and energy management</li><li>Data-enabled project and risk governance</li></ul><a href="#" className="mt-6 inline-flex items-center gap-2 font-bold text-blue-300">Read More <ArrowRight className="h-4 w-4" /></a></div></Reveal><Reveal className="card-panel p-7"><p className="eyebrow">Project Management</p><h2 className="mt-3 font-heading text-2xl font-bold text-white">Best Practices in EPC Project Delivery</h2><p className="mt-4 text-slate-400">Structured governance, risk transparency, and collaborative delivery models remain central to complex infrastructure success.</p><a href="#" className="mt-5 inline-flex items-center gap-2 font-bold text-blue-300">Read More <ArrowRight className="h-4 w-4" /></a></Reveal></div><aside className="space-y-6"><Reveal className="card-panel p-6"><h3 className="font-heading text-xl font-bold text-white">Recent Posts</h3><div className="mt-5 space-y-5">{recent.map((post, i) => <div key={post} className="flex gap-4 border-b border-white/10 pb-4 last:border-0"><img src={[assets.command, assets.delivery, assets.hero, assets.inspection][i]} alt="" className="h-16 w-20 object-cover" /><div><p className="text-sm font-semibold leading-5 text-slate-200">{post}</p><p className="mt-1 text-xs text-slate-500">May {12-i}, 2024</p></div></div>)}</div></Reveal><Reveal className="card-panel p-6"><h3 className="font-heading text-xl font-bold text-white">Categories</h3><div className="mt-5 flex flex-wrap gap-2">{["Energy","AI","Infrastructure","Consulting","Training"].map((cat) => <span key={cat} className="border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300">{cat}</span>)}</div></Reveal></aside></div></section>
  </>;
}
'''

files[src / 'pages' / 'Contact.tsx'] = '''import { Clock, Mail, MapPin, Phone } from "lucide-react";
import SectionHero from "@/components/ui/SectionHero";
import { Reveal } from "@/components/ui/Motion";
import { assets } from "@/lib/data";

export default function Contact() {
  return <>
    <SectionHero title="Contact Us" subtitle="We'd love to hear from you. Let's start a conversation." image={assets.hero} compact />
    <section className="section"><div className="grid gap-8 lg:grid-cols-[1.25fr_.75fr]"><Reveal className="card-panel p-7 md:p-9"><p className="eyebrow">Get In Touch</p><h2 className="mt-3 font-heading text-3xl font-extrabold text-white">Tell us about your project.</h2><form className="mt-8 grid gap-4"><div className="grid gap-4 md:grid-cols-2"><input placeholder="Full Name" className="form-input" /><input placeholder="Email Address" className="form-input" /></div><div className="grid gap-4 md:grid-cols-2"><input placeholder="Company" className="form-input" /><input placeholder="Phone (optional)" className="form-input" /></div><textarea placeholder="Your Message" rows={7} className="form-input resize-none" /><button type="button" className="btn-primary w-fit">Send Message</button></form></Reveal><aside className="space-y-6"><Reveal className="card-panel p-7"><h3 className="font-heading text-2xl font-bold text-white">Contact Information</h3><ul className="mt-6 space-y-5 text-slate-300"><li className="flex gap-4"><Mail className="h-5 w-5 text-blue-300" /> info@makzeon.com</li><li className="flex gap-4"><Phone className="h-5 w-5 text-blue-300" /> +44 1234 567890</li><li className="flex gap-4"><MapPin className="h-5 w-5 text-blue-300" /> London, United Kingdom</li><li className="flex gap-4"><Clock className="h-5 w-5 text-blue-300" /> Monday–Friday, 9:00AM–6:00PM</li></ul></Reveal><Reveal className="relative overflow-hidden border border-blue-400/25 bg-[#0d2150] p-7"><div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(59,130,246,.35),transparent_40%)]" /><div className="relative"><p className="eyebrow">Book a Consultation</p><h3 className="mt-3 font-heading text-2xl font-bold text-white">Schedule a call with our team.</h3><p className="mt-3 text-slate-300">Discuss how MakZeon can support your goals.</p><a href="mailto:info@makzeon.com" className="btn-primary mt-6">Book Now</a></div></Reveal></aside></div></section>
  </>;
}
'''

files[src / 'pages' / 'NotFound.tsx'] = '''import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return <section className="relative grid min-h-screen place-items-center overflow-hidden bg-[#050d1f] px-6 pt-24 text-center"><div className="absolute inset-0 technical-grid opacity-70" /><div className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-3xl" /><div className="relative"><p className="font-heading text-[9rem] font-extrabold leading-none tracking-[-.08em] text-white drop-shadow-[0_0_34px_rgba(59,130,246,.6)] md:text-[14rem]">404</p><h1 className="mt-4 font-heading text-4xl font-extrabold text-white">Page Not Found</h1><p className="mx-auto mt-4 max-w-md text-slate-400">The page you're looking for doesn't exist or has been moved.</p><a href="/" className="btn-primary mx-auto mt-8 w-fit"><ArrowLeft className="h-4 w-4" /> Back to Home</a></div></section>;
}
'''

files[src / 'index.css'] = '''/* Neo-Industrial Futurism — dark navy command-center surfaces, electric blue intelligence signals, crisp technical borders, asymmetric engineered layouts, restrained glow, and calibrated motion. */
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --font-heading: "Manrope", sans-serif;
  --font-sans: "Source Sans 3", sans-serif;
}

:root {
  --radius: 0.15rem;
  --background: oklch(0.145 0.035 260);
  --foreground: oklch(0.95 0.006 250);
  --card: oklch(0.205 0.045 259);
  --card-foreground: oklch(0.95 0.006 250);
  --popover: oklch(0.18 0.04 259);
  --popover-foreground: oklch(0.95 0.006 250);
  --primary: oklch(0.58 0.23 260);
  --primary-foreground: oklch(1 0 0);
  --secondary: oklch(0.25 0.05 259);
  --secondary-foreground: oklch(0.90 0.02 250);
  --muted: oklch(0.24 0.035 259);
  --muted-foreground: oklch(0.68 0.03 250);
  --accent: oklch(0.52 0.22 260);
  --accent-foreground: oklch(0.98 0 0);
  --destructive: oklch(0.60 0.23 29);
  --destructive-foreground: oklch(0.985 0 0);
  --border: oklch(1 0 0 / 11%);
  --input: oklch(1 0 0 / 13%);
  --ring: oklch(0.65 0.21 260);
}

.dark { color-scheme: dark; }

@layer base {
  * { @apply border-border outline-ring/50; }
  html { scroll-behavior: smooth; }
  body { @apply bg-background text-foreground font-sans antialiased; }
  button:not(:disabled), a[href], [role="button"]:not([aria-disabled="true"]), input, textarea { @apply cursor-pointer; }
  input, textarea { cursor: text; }
}

@layer components {
  .container { width: 100%; margin-left: auto; margin-right: auto; padding-left: 1rem; padding-right: 1rem; }
  .flex { min-height: 0; min-width: 0; }
  @media (min-width: 640px) { .container { padding-left: 1.5rem; padding-right: 1.5rem; } }
  @media (min-width: 1024px) { .container { padding-left: 2rem; padding-right: 2rem; max-width: 1280px; } }
  .section { @apply container py-20 md:py-28; }
  .section-tight { @apply container py-16 md:py-20; }
  .section-title { @apply mt-3 max-w-4xl font-heading text-3xl font-extrabold tracking-[-0.04em] text-white md:text-5xl; }
  .section-copy { @apply mt-5 max-w-2xl text-lg leading-8 text-slate-300; }
  .eyebrow { @apply text-xs font-bold uppercase tracking-[0.22em] text-blue-300; }
  .btn-primary { @apply inline-flex items-center justify-center gap-2 bg-blue-600 px-6 py-3 font-bold text-white shadow-[0_0_28px_rgba(26,111,255,.28)] transition duration-300 hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-[0_0_42px_rgba(59,130,246,.42)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300; }
  .btn-outline { @apply inline-flex items-center justify-center border border-blue-400/55 px-6 py-3 font-bold text-blue-100 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-500/10 hover:text-white hover:shadow-[0_0_30px_rgba(26,111,255,.16)]; }
  .card-panel { @apply relative overflow-hidden border border-white/10 bg-[#07172f]/90 shadow-[0_16px_60px_rgba(0,0,0,.18)] transition duration-300 hover:border-blue-400/55; }
  .card-panel::before { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(135deg, rgba(59,130,246,.13), transparent 35%); opacity: .75; }
  .card-panel > * { position: relative; }
  .image-panel { @apply relative overflow-hidden border border-white/10 bg-[#07172f] shadow-[0_18px_80px_rgba(0,0,0,.25)]; }
  .image-panel::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, transparent, rgba(5,13,31,.28)), linear-gradient(90deg, rgba(59,130,246,.18), transparent 45%); }
  .technical-grid { background-image: linear-gradient(rgba(59,130,246,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,.12) 1px, transparent 1px), radial-gradient(circle at 20% 20%, rgba(59,130,246,.22), transparent 30%); background-size: 54px 54px, 54px 54px, auto; }
  .nav-link { position: relative; }
  .nav-link::after { content: ""; position: absolute; left: 0; bottom: -8px; height: 2px; width: 0; background: #3b82f6; box-shadow: 0 0 16px rgba(59,130,246,.8); transition: width .25s ease; }
  .nav-link:hover::after { width: 100%; }
  .form-input { @apply w-full border border-white/10 bg-[#050d1f]/70 px-4 py-3 text-slate-100 placeholder:text-slate-500 transition focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/25; }
}
'''

for path, content in files.items():
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding='utf-8')

print(f"Wrote {len(files)} files for MakZeon website.")
