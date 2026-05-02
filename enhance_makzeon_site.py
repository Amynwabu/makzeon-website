from pathlib import Path

ROOT = Path('/home/ubuntu/makzeon-website')

def write(rel, content):
    path = ROOT / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content.strip() + '\n', encoding='utf-8')

write('client/index.html', r'''
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1" />
    <title>MakZeon | Engineering Intelligence for Energy, AI and Project Delivery</title>
    <meta name="description" content="MakZeon delivers integrated engineering, AI consulting, energy solutions, project delivery and technical capability programmes for future-ready organisations." />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Sora:wght@500;600;700;800&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
    <script defer src="%VITE_ANALYTICS_ENDPOINT%/umami" data-website-id="%VITE_ANALYTICS_WEBSITE_ID%"></script>
  </body>
</html>
''')

write('client/src/index.css', r'''
/*
MakZeon design directive: Neo-Industrial Futurism. This stylesheet must reinforce a dark command-centre interface with electric-blue intelligence signals, technical grid textures, hard-edged premium panels, and restrained high-confidence motion.
*/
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
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}

:root {
  --radius: 0.15rem;
  --background: oklch(0.145 0.032 260);
  --foreground: oklch(0.94 0.018 250);
  --card: oklch(0.19 0.044 259);
  --card-foreground: oklch(0.94 0.018 250);
  --popover: oklch(0.16 0.038 259);
  --popover-foreground: oklch(0.94 0.018 250);
  --primary: oklch(0.62 0.22 260);
  --primary-foreground: oklch(0.99 0.01 250);
  --secondary: oklch(0.24 0.058 258);
  --secondary-foreground: oklch(0.88 0.025 250);
  --muted: oklch(0.24 0.038 258);
  --muted-foreground: oklch(0.69 0.035 250);
  --accent: oklch(0.66 0.19 229);
  --accent-foreground: oklch(0.985 0.01 235);
  --destructive: oklch(0.62 0.22 25);
  --destructive-foreground: oklch(0.985 0 0);
  --border: oklch(0.42 0.075 253 / 42%);
  --input: oklch(0.32 0.06 253 / 60%);
  --ring: oklch(0.71 0.19 244);
  --chart-1: oklch(0.68 0.19 252);
  --chart-2: oklch(0.73 0.16 205);
  --chart-3: oklch(0.58 0.22 266);
  --chart-4: oklch(0.82 0.14 190);
  --chart-5: oklch(0.52 0.18 245);
  --sidebar: oklch(0.17 0.04 259);
  --sidebar-foreground: oklch(0.92 0.02 250);
  --sidebar-primary: oklch(0.62 0.22 260);
  --sidebar-primary-foreground: oklch(0.98 0.01 250);
  --sidebar-accent: oklch(0.24 0.058 258);
  --sidebar-accent-foreground: oklch(0.92 0.02 250);
  --sidebar-border: oklch(0.42 0.075 253 / 40%);
  --sidebar-ring: oklch(0.71 0.19 244);
}

.dark { color-scheme: dark; }

@layer base {
  * { @apply border-border outline-ring/50; }
  html { scroll-behavior: smooth; }
  body {
    @apply bg-background text-foreground antialiased;
    font-family: "Manrope", system-ui, sans-serif;
    background:
      radial-gradient(circle at 15% 0%, rgba(37, 99, 235, 0.25), transparent 34rem),
      radial-gradient(circle at 85% 5%, rgba(14, 165, 233, 0.14), transparent 32rem),
      linear-gradient(180deg, #06101f 0%, #081326 42%, #06101f 100%);
  }
  h1, h2, h3, h4, .font-heading { font-family: "Sora", "Manrope", system-ui, sans-serif; }
  button:not(:disabled), [role="button"]:not([aria-disabled="true"]), [type="button"]:not(:disabled), [type="submit"]:not(:disabled), [type="reset"]:not(:disabled), a[href], select:not(:disabled), input[type="checkbox"]:not(:disabled), input[type="radio"]:not(:disabled) { @apply cursor-pointer; }
}

@layer components {
  .container { width: 100%; margin-inline: auto; padding-inline: 1rem; }
  .flex { min-height: 0; min-width: 0; }
  @media (min-width: 640px) { .container { padding-inline: 1.5rem; } }
  @media (min-width: 1024px) { .container { max-width: 1240px; padding-inline: 2rem; } }

  .section { @apply container py-20 md:py-28; }
  .section-tight { @apply container py-14 md:py-20; }
  .eyebrow { @apply inline-flex items-center gap-2 border border-blue-300/30 bg-blue-400/10 px-3 py-1.5 text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-blue-200; }
  .kicker-dot { @apply h-1.5 w-1.5 bg-cyan-300 shadow-[0_0_18px_rgba(125,211,252,.9)]; }
  .btn-primary { @apply inline-flex items-center justify-center gap-2 border border-blue-300/30 bg-blue-600 px-6 py-3 text-sm font-extrabold text-white shadow-[0_0_34px_rgba(37,99,235,.38)] transition duration-300 hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-[0_0_46px_rgba(59,130,246,.55)] focus-visible:ring-2 focus-visible:ring-blue-300; }
  .btn-secondary { @apply inline-flex items-center justify-center gap-2 border border-white/15 bg-white/5 px-6 py-3 text-sm font-extrabold text-slate-100 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-blue-300/50 hover:bg-blue-300/10; }
  .card-panel { @apply relative overflow-hidden border border-white/10 bg-slate-950/58 shadow-[0_24px_90px_rgba(0,0,0,.28)] backdrop-blur-xl; }
  .card-panel::before { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(135deg, rgba(96,165,250,.12), transparent 34%, rgba(14,165,233,.07)); opacity: .85; }
  .card-content { @apply relative z-10; }
  .tech-grid { background-image: linear-gradient(rgba(96,165,250,.09) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,.09) 1px, transparent 1px); background-size: 54px 54px; }
  .micro-grid { background-image: linear-gradient(rgba(148,163,184,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.08) 1px, transparent 1px); background-size: 22px 22px; }
  .glow-line { @apply h-px w-full bg-gradient-to-r from-transparent via-blue-300/70 to-transparent; }
  .form-input { @apply w-full border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-blue-300/70 focus:ring-2 focus:ring-blue-400/20; }
  .stat-tile { @apply border border-white/10 bg-white/[0.035] p-5; }
  .orbital-ring { @apply pointer-events-none absolute rounded-full border border-blue-300/15; box-shadow: 0 0 80px rgba(37,99,235,.15) inset; }
}
''')

write('client/src/lib/data.ts', r'''
export const assets = {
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
  refinery: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1400&q=80",
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export const metrics = [
  { value: "10+", label: "Years of Experience" },
  { value: "50+", label: "Projects Delivered" },
  { value: "20+", label: "Clients Served" },
  { value: "5+", label: "Countries Supported" },
];

export const capabilities = [
  { title: "Energy Solutions", text: "Technical advisory, asset optimisation, energy-transition support, and operating-model improvement across complex energy environments.", icon: "Zap" },
  { title: "AI & Consulting", text: "AI strategy, automation design, data operating models, and transformation roadmaps built for measurable adoption.", icon: "BrainCircuit" },
  { title: "Project Delivery", text: "Structured delivery governance, risk control, project assurance, and execution support for high-value programmes.", icon: "Workflow" },
  { title: "Training & Capability", text: "Practical capability programmes that help technical, operational, and leadership teams work confidently with modern systems.", icon: "GraduationCap" },
];

export const services = [
  {
    title: "Energy Solutions",
    eyebrow: "Energy Intelligence",
    image: assets.hero,
    text: "MakZeon supports energy organisations with technical insight, delivery discipline, and data-enabled improvement. We work across oil and gas, infrastructure, power, renewables, and transition programmes where reliability, safety, cost, and performance matter.",
    bullets: ["Oil & gas operations support", "Energy transition and sustainability advisory", "Asset optimisation and reliability improvement", "Infrastructure and EPC technical support", "Operational readiness and assurance"],
    outcomes: ["Improved asset performance", "Clearer project governance", "Reduced operational uncertainty"],
  },
  {
    title: "AI & Consulting",
    eyebrow: "Applied Intelligence",
    image: assets.aiBrain,
    text: "We help organisations move beyond AI curiosity into practical adoption. Our consulting approach connects executive priorities with operating workflows, automation opportunities, trusted data foundations, and responsible implementation plans.",
    bullets: ["AI strategy and roadmap development", "Process automation and workflow redesign", "Predictive analytics and insight dashboards", "Digital transformation advisory", "AI governance, adoption, and change enablement"],
    outcomes: ["Actionable AI portfolio", "Better decision visibility", "Measurable productivity gains"],
  },
  {
    title: "Project Delivery",
    eyebrow: "Delivery Assurance",
    image: assets.delivery,
    text: "For complex programmes, MakZeon brings structure, transparency, and control. We support teams with delivery models that clarify scope, improve accountability, and create dependable reporting rhythms from initiation through close-out.",
    bullets: ["Project and programme management", "Risk, cost, schedule, and controls support", "NEC contract management and commercial governance", "Stakeholder coordination and reporting", "Delivery assurance and recovery planning"],
    outcomes: ["Stronger control environment", "Faster issue escalation", "More predictable delivery"],
  },
  {
    title: "Training & Capability",
    eyebrow: "Workforce Readiness",
    image: assets.training,
    text: "Technology programmes only succeed when people can use them with confidence. MakZeon designs and delivers practical training that builds digital fluency, engineering capability, and AI-readiness across technical and non-technical teams.",
    bullets: ["AI and digital skills training", "Engineering and technical capability programmes", "Executive briefings and adoption workshops", "Knowledge transfer frameworks", "Custom corporate learning pathways"],
    outcomes: ["Higher team confidence", "Faster adoption cycles", "Repeatable internal capability"],
  },
];

export const projects = [
  { title: "AI-Powered X-ray Inspection System", category: "AI & Technology", image: assets.inspection, text: "Developed an intelligent inspection concept integrating robotics, X-ray imaging, and AI-supported defect recognition for safer, faster, and more repeatable asset inspection.", impact: "Reduced manual inspection exposure and improved defect-screening consistency.", tags: ["Robotics", "Computer Vision", "Inspection"] },
  { title: "Gas Plant Efficiency Optimisation", category: "Energy", image: assets.hero, text: "Delivered an operational improvement framework for gas plant performance, energy consumption visibility, maintenance decision-making, and efficiency opportunity tracking.", impact: "Improved operational transparency and prioritised high-value efficiency interventions.", tags: ["Energy", "Optimisation", "Operations"] },
  { title: "Digital Transformation for EPC", category: "Infrastructure", image: assets.command, text: "Implemented digital workflows and dashboard concepts to improve visibility across engineering, procurement, construction, commercial, and risk workstreams.", impact: "Created stronger collaboration between delivery teams and leadership reporting.", tags: ["EPC", "Dashboards", "Controls"] },
  { title: "Infrastructure Project Support", category: "Infrastructure", image: assets.transmission, text: "Provided end-to-end project support for infrastructure programmes requiring structured governance, stakeholder coordination, and delivery assurance.", impact: "Improved alignment between project controls, technical teams, and executive stakeholders.", tags: ["Infrastructure", "Governance", "Assurance"] },
  { title: "AI Strategy & Roadmap", category: "Consulting", image: assets.aiBrain, text: "Developed a practical AI adoption roadmap focused on business value, operational feasibility, governance, capability building, and staged implementation.", impact: "Converted AI ambition into prioritised initiatives with clear execution pathways.", tags: ["Strategy", "AI Adoption", "Governance"] },
  { title: "Training Programme Delivery", category: "Consulting", image: assets.training, text: "Designed and delivered capability-building programmes for technical teams, combining engineering context, digital tools, and applied AI awareness.", impact: "Raised organisational readiness for modern engineering and AI-enabled delivery.", tags: ["Training", "Capability", "Workshops"] },
];

export const industries = ["Oil & Gas", "Renewables", "Utilities", "Infrastructure", "Manufacturing", "Public Sector", "Education", "Technology" ];

export const process = [
  { step: "01", title: "Diagnose", text: "We map operational realities, stakeholder priorities, data maturity, delivery constraints, and measurable success criteria." },
  { step: "02", title: "Design", text: "We design solutions that combine engineering judgement, digital architecture, governance, capability, and practical adoption planning." },
  { step: "03", title: "Deliver", text: "We execute through structured workstreams, transparent reporting, risk control, and accountable implementation rhythms." },
  { step: "04", title: "Scale", text: "We help teams embed the new operating model, transfer knowledge, and create repeatable internal capability." },
];

export const insightPosts = [
  { title: "The Role of AI in the Future of Energy", category: "AI & Energy", image: assets.insights, excerpt: "How predictive intelligence, digital twins, and automation can transform reliability, efficiency, and project decision-making." },
  { title: "From Dashboards to Decision Systems", category: "Digital Transformation", image: assets.command, excerpt: "Why transformation succeeds when data products are connected to governance, ownership, and action." },
  { title: "Project Assurance in High-Stakes Infrastructure", category: "Project Delivery", image: assets.delivery, excerpt: "A practical perspective on controls, risk escalation, commercial visibility, and delivery confidence." },
  { title: "Building AI Capability in Technical Teams", category: "Training", image: assets.training, excerpt: "How organisations can move from awareness sessions to applied, role-specific AI fluency." },
];

export const faqs = [
  { q: "Does MakZeon only work in the energy sector?", a: "Energy is a core focus, but MakZeon also supports infrastructure, manufacturing, public sector, education, and technology-led transformation programmes." },
  { q: "Can MakZeon help with AI if our data maturity is low?", a: "Yes. The recommended starting point is usually an opportunity and readiness assessment that identifies quick wins, governance gaps, data limitations, and practical adoption steps." },
  { q: "Do you provide delivery support as well as strategy?", a: "Yes. The offer combines advisory, delivery governance, implementation support, training, and capability transfer so plans can move into execution." },
];
''')

write('client/src/components/ui/Motion.tsx', r'''
/* Neo-Industrial Futurism: motion must feel like calibrated systems coming online, not decorative spectacle. */
import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = { children: ReactNode; className?: string; delay?: number };

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-70px" }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}>
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.62 } } }}>{children}</motion.div>;
}
''')

write('client/src/components/layout/Logo.tsx', r'''
/* Neo-Industrial Futurism: logo mark uses precise geometry and blue signal energy. */
import { Cpu } from "lucide-react";
import { Link } from "wouter";

export default function Logo() {
  return (
    <Link href="/" className="group inline-flex items-center gap-3">
      <span className="relative grid h-11 w-11 place-items-center border border-blue-300/35 bg-blue-500/10 shadow-[0_0_34px_rgba(37,99,235,.24)]">
        <span className="absolute inset-1 border border-white/10" />
        <Cpu className="relative h-5 w-5 text-blue-100 transition group-hover:rotate-12" />
      </span>
      <span className="leading-none">
        <span className="block font-heading text-[1.05rem] font-extrabold tracking-[0.34em] text-white">MAKZEON</span>
        <span className="mt-1 block text-[0.58rem] font-bold uppercase tracking-[0.32em] text-blue-200/70">Engineering Intelligence</span>
      </span>
    </Link>
  );
}
''')

write('client/src/components/layout/Navbar.tsx', r'''
/* Neo-Industrial Futurism: navigation is a fixed command bar with crisp links and a decisive consultation action. */
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { navItems } from "@/lib/data";
import Logo from "./Logo";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#06101f]/82 backdrop-blur-2xl">
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-300/50 to-transparent" />
      <div className="container flex h-20 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = location === item.href;
            return <Link key={item.href} href={item.href} className={`px-4 py-2 text-sm font-bold transition ${active ? "text-blue-200" : "text-slate-300 hover:text-white"}`}>{item.label}</Link>;
          })}
        </nav>
        <div className="hidden lg:block"><Link href="/contact" className="btn-primary">Book Consultation</Link></div>
        <button aria-label="Toggle navigation" onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center border border-white/10 bg-white/5 text-white lg:hidden">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-[#06101f] lg:hidden">
          <div className="container grid gap-2 py-5">
            {navItems.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="border border-white/10 bg-white/[0.03] px-4 py-3 font-bold text-slate-200">{item.label}</Link>)}
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary mt-2">Book Consultation</Link>
          </div>
        </div>
      )}
    </header>
  );
}
''')

write('client/src/components/layout/Footer.tsx', r'''
/* Neo-Industrial Futurism: footer closes the experience like an operations terminal with clear routes and contact channels. */
import { Mail, MapPin, Phone, Linkedin, Twitter, Github } from "lucide-react";
import { Link } from "wouter";
import Logo from "./Logo";

const columns = [
  { title: "Company", links: [["About Us", "/about"], ["Services", "/services"], ["Projects", "/projects"], ["Insights", "/insights"], ["Careers", "/contact"]] },
  { title: "Services", links: [["Energy Solutions", "/services"], ["AI & Consulting", "/services"], ["Project Delivery", "/services"], ["Training & Capability", "/services"]] },
  { title: "Quick Links", links: [["Case Studies", "/projects"], ["Blog", "/insights"], ["Contact Us", "/contact"], ["Book Consultation", "/contact"]] },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050d1b]">
      <div className="absolute inset-0 tech-grid opacity-40" />
      <div className="container relative grid gap-12 py-14 lg:grid-cols-[1.2fr_2fr_1.1fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">Engineering intelligence for energy, infrastructure, AI transformation, delivery assurance, and future-ready capability development.</p>
          <div className="mt-6 flex gap-3 text-blue-200"><Linkedin className="h-5 w-5" /><Twitter className="h-5 w-5" /><Github className="h-5 w-5" /></div>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {columns.map((column) => <div key={column.title}><h3 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-white">{column.title}</h3><div className="mt-5 grid gap-3">{column.links.map(([label, href]) => <Link key={label} href={href} className="text-sm text-slate-400 transition hover:text-blue-200">{label}</Link>)}</div></div>)}
        </div>
        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-white">Contact</h3>
          <div className="mt-5 grid gap-4 text-sm text-slate-400">
            <span className="flex gap-3"><Mail className="h-4 w-4 text-blue-300" /> info@makzeon.com</span>
            <span className="flex gap-3"><Phone className="h-4 w-4 text-blue-300" /> +44 1234 567890</span>
            <span className="flex gap-3"><MapPin className="h-4 w-4 text-blue-300" /> London, United Kingdom</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5"><div className="container flex flex-col gap-2 text-xs text-slate-500 md:flex-row md:items-center md:justify-between"><span>© {new Date().getFullYear()} MakZeon. All rights reserved.</span><span>Designed for intelligent energy, AI, and project delivery.</span></div></div>
    </footer>
  );
}
''')

write('client/src/components/layout/Layout.tsx', r'''
/* Neo-Industrial Futurism: every route sits inside a coherent command-centre shell. */
import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen overflow-hidden bg-background text-foreground"><Navbar /><main className="pt-20">{children}</main><Footer /></div>;
}
''')

write('client/src/components/ui/SectionHero.tsx', r'''
/* Neo-Industrial Futurism: internal hero sections use dark image systems, grid texture, and concise executive messaging. */
import { assets } from "@/lib/data";
import { Reveal } from "./Motion";

type Props = { title: string; subtitle: string; image?: string; compact?: boolean; label?: string };
export default function SectionHero({ title, subtitle, image = assets.hero, compact = false, label = "MakZeon Command Brief" }: Props) {
  return (
    <section className={`relative overflow-hidden ${compact ? "py-24 md:py-28" : "py-28 md:py-36"}`}>
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-38" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#06101f] via-[#06101f]/82 to-[#06101f]/42" />
      <div className="absolute inset-0 tech-grid opacity-55" />
      <div className="orbital-ring -right-24 top-8 h-80 w-80" />
      <Reveal className="container relative">
        <span className="eyebrow"><span className="kicker-dot" />{label}</span>
        <h1 className="mt-5 max-w-4xl font-heading text-4xl font-extrabold tracking-[-0.05em] text-white md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{subtitle}</p>
      </Reveal>
    </section>
  );
}
''')

write('client/src/components/ui/CTABanner.tsx', r'''
/* Neo-Industrial Futurism: CTA should feel like a decisive activation panel for enterprise engagement. */
import { ArrowRight, CalendarClock } from "lucide-react";
import { Link } from "wouter";
import { Reveal } from "./Motion";

export default function CTABanner() {
  return (
    <section className="section-tight">
      <Reveal className="card-panel p-8 md:p-11">
        <div className="card-content grid gap-8 lg:grid-cols-[1.4fr_.6fr] lg:items-center">
          <div>
            <span className="eyebrow"><span className="kicker-dot" />Engage MakZeon</span>
            <h2 className="mt-4 max-w-4xl font-heading text-3xl font-extrabold tracking-[-0.04em] text-white md:text-5xl">Turn operational complexity into intelligent, future-ready execution.</h2>
            <p className="mt-5 max-w-3xl text-slate-300">Whether you need energy expertise, AI adoption planning, project delivery assurance, or capability building, MakZeon can help shape a practical route from ambition to measurable progress.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1"><Link href="/contact" className="btn-primary"><CalendarClock className="h-4 w-4" />Book Consultation</Link><Link href="/services" className="btn-secondary">Explore Services <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </Reveal>
    </section>
  );
}
''')

write('client/src/components/ui/ProjectCard.tsx', r'''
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
''')

write('client/src/components/ui/ServiceSection.tsx', r'''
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
''')

write('client/src/App.tsx', r'''
import { Toaster } from "@/components/ui/sonner";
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
  return <ErrorBoundary><ThemeProvider defaultTheme="dark"><TooltipProvider><Toaster /><Router /></TooltipProvider></ThemeProvider></ErrorBoundary>;
}
export default App;
''')

write('client/src/pages/Home.tsx', r'''
/* Neo-Industrial Futurism: homepage must establish MakZeon as a credible command-centre partner for energy, AI, and delivery transformation. */
import { ArrowRight, BrainCircuit, Factory, GraduationCap, ShieldCheck, Workflow, Zap, Network, Cpu, Gauge, Building2 } from "lucide-react";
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

      <section className="section-tight"><Reveal className="card-panel p-7 md:p-10"><div className="card-content grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:items-center"><div><span className="eyebrow"><span className="kicker-dot" />Industries We Serve</span><h2 className="mt-4 font-heading text-3xl font-extrabold text-white">Built for asset-heavy and transformation-critical environments.</h2></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{industries.map((industry, i) => <div key={industry} className="stat-tile"><div className="flex items-center gap-3"><{[Zap, Network, Gauge, Building2][i % 4].name} /></div><p className="font-bold text-white">{industry}</p></div>)}</div></div></Reveal></section>
      <CTABanner />
    </>
  );
}
''')

# Fix invalid JSX generated by icon array in Home by writing an explicit version for industries.
home = (ROOT / 'client/src/pages/Home.tsx').read_text(encoding='utf-8')
home = home.replace('import { ArrowRight, BrainCircuit, Factory, GraduationCap, ShieldCheck, Workflow, Zap, Network, Cpu, Gauge, Building2 } from "lucide-react";', 'import { ArrowRight, BrainCircuit, Factory, GraduationCap, ShieldCheck, Workflow, Zap, Network, Gauge, Building2 } from "lucide-react";')
home = home.replace('<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{industries.map((industry, i) => <div key={industry} className="stat-tile"><div className="flex items-center gap-3"><{[Zap, Network, Gauge, Building2][i % 4].name} /></div><p className="font-bold text-white">{industry}</p></div>)}</div>', '<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{industries.map((industry, i) => { const IndustryIcon = [Zap, Network, Gauge, Building2][i % 4]; return <div key={industry} className="stat-tile"><IndustryIcon className="mb-4 h-6 w-6 text-blue-300" /><p className="font-bold text-white">{industry}</p></div>; })}</div>')
(ROOT / 'client/src/pages/Home.tsx').write_text(home, encoding='utf-8')

write('client/src/pages/About.tsx', r'''
/* Neo-Industrial Futurism: about page must convert brand trust into evidence, principles, and leadership confidence. */
import { ArrowRight, Award, Compass, Eye, Gem, Handshake, Lightbulb, ShieldCheck, Target } from "lucide-react";
import { Link } from "wouter";
import SectionHero from "@/components/ui/SectionHero";
import { Reveal } from "@/components/ui/Motion";
import CTABanner from "@/components/ui/CTABanner";
import { assets, metrics, process } from "@/lib/data";

const values = [{ icon: Award, title: "Excellence", text: "We deliver with precision, high standards, and practical engineering judgement." }, { icon: Lightbulb, title: "Innovation", text: "We combine proven methods with emerging technologies where they create measurable value." }, { icon: ShieldCheck, title: "Integrity", text: "We act with transparency, accountability, and respect for client trust." }, { icon: Gem, title: "Impact", text: "We focus on outcomes that improve performance, resilience, and capability." }];

export default function About() {
  return <><SectionHero title="About MakZeon" subtitle="A specialist engineering intelligence company connecting energy expertise, AI adoption, project delivery, and workforce capability into measurable transformation." image={assets.command} label="Company Profile" />
  <section className="section grid gap-10 lg:grid-cols-[1fr_.9fr] lg:items-center"><Reveal><span className="eyebrow"><span className="kicker-dot" />Our Story</span><h2 className="mt-5 font-heading text-4xl font-extrabold tracking-[-0.05em] text-white md:text-5xl">Built for the intersection of infrastructure complexity and intelligent systems.</h2><p className="mt-6 text-lg leading-8 text-slate-300">MakZeon was shaped around a clear market need: organisations operating critical assets and complex projects need advisors who understand both the physical realities of engineering and the digital systems now transforming decision-making.</p><p className="mt-5 leading-8 text-slate-400">The company brings together project discipline, technical problem-solving, AI adoption, training, and transformation support so clients can modernise without losing operational control.</p></Reveal><Reveal className="card-panel p-3"><div className="card-content"><img src={assets.building} alt="Modern corporate engineering environment" className="h-[430px] w-full object-cover" /></div></Reveal></section>
  <section className="section-tight grid gap-6 md:grid-cols-2"><Reveal className="card-panel p-8"><div className="card-content"><Target className="h-8 w-8 text-blue-300" /><h2 className="mt-5 font-heading text-3xl font-bold text-white">Our Mission</h2><p className="mt-4 leading-8 text-slate-300">To empower organisations through innovative engineering, AI-enabled decision systems, project delivery excellence, and practical capability development that improve efficiency, resilience, and long-term value.</p></div></Reveal><Reveal className="card-panel p-8"><div className="card-content"><Eye className="h-8 w-8 text-blue-300" /><h2 className="mt-5 font-heading text-3xl font-bold text-white">Our Vision</h2><p className="mt-4 leading-8 text-slate-300">To become a trusted partner for organisations seeking to build future-ready energy, infrastructure, and technology systems that are intelligent, sustainable, and operationally reliable.</p></div></Reveal></section>
  <section className="section-tight"><Reveal className="text-center"><span className="eyebrow"><span className="kicker-dot" />Our Values</span><h2 className="mt-5 font-heading text-4xl font-extrabold text-white">Principles that guide every engagement.</h2></Reveal><div className="mt-10 grid gap-5 md:grid-cols-4">{values.map((value) => <Reveal key={value.title} className="card-panel p-6 text-center"><div className="card-content"><value.icon className="mx-auto h-8 w-8 text-blue-300" /><h3 className="mt-5 font-heading text-xl font-bold text-white">{value.title}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{value.text}</p></div></Reveal>)}</div></section>
  <section className="section grid gap-8 lg:grid-cols-[.8fr_1.2fr]"><Reveal className="card-panel p-3"><div className="card-content"><img src={assets.leader} alt="MakZeon leadership portrait" className="h-[480px] w-full object-cover object-top" /></div></Reveal><Reveal className="card-panel p-8 md:p-10"><div className="card-content"><span className="eyebrow"><span className="kicker-dot" />Leadership</span><h2 className="mt-5 font-heading text-4xl font-extrabold text-white">Led by practical engineering and transformation experience.</h2><p className="mt-5 leading-8 text-slate-300">MakZeon’s leadership approach is grounded in professional engineering, project delivery, research-informed thinking, and a strong focus on measurable implementation. The operating style is collaborative, analytical, and outcome-driven.</p><div className="mt-8 grid gap-4 sm:grid-cols-3">{metrics.map((metric) => <div key={metric.label} className="stat-tile"><p className="font-heading text-3xl font-extrabold text-white">{metric.value}</p><p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500">{metric.label}</p></div>)}</div><Link href="/contact" className="mt-8 inline-flex items-center gap-2 font-extrabold text-blue-200">Connect with Leadership <ArrowRight className="h-4 w-4" /></Link></div></Reveal></section>
  <section className="section-tight"><Reveal className="max-w-3xl"><span className="eyebrow"><span className="kicker-dot" />Operating Model</span><h2 className="mt-5 font-heading text-4xl font-extrabold text-white">A disciplined pathway from assessment to adoption.</h2></Reveal><div className="mt-10 grid gap-4 md:grid-cols-4">{process.map((item) => <Reveal key={item.step} className="card-panel p-6"><div className="card-content"><Compass className="h-6 w-6 text-blue-300" /><p className="mt-5 font-heading text-4xl font-extrabold text-blue-500/50">{item.step}</p><h3 className="mt-2 font-heading text-xl font-bold text-white">{item.title}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{item.text}</p></div></Reveal>)}</div></section>
  <section className="section-tight"><Reveal className="card-panel p-8"><div className="card-content flex flex-col gap-5 md:flex-row md:items-center md:justify-between"><div><Handshake className="h-8 w-8 text-blue-300" /><h2 className="mt-4 font-heading text-3xl font-bold text-white">Partnership mindset, not transactional consulting.</h2><p className="mt-3 max-w-3xl text-slate-400">MakZeon is designed to work with leadership teams, technical specialists, delivery teams, and operational stakeholders to create practical progress that can be sustained internally.</p></div><Link href="/projects" className="btn-secondary">View Experience</Link></div></Reveal></section><CTABanner /></>;
}
''')

write('client/src/pages/Services.tsx', r'''
/* Neo-Industrial Futurism: services page must read like an integrated capability architecture, not isolated offerings. */
import { ArrowRight, CheckCircle2, Layers3, Radar, Sparkles } from "lucide-react";
import { Link } from "wouter";
import SectionHero from "@/components/ui/SectionHero";
import ServiceSection from "@/components/ui/ServiceSection";
import CTABanner from "@/components/ui/CTABanner";
import { Reveal } from "@/components/ui/Motion";
import { assets, faqs, services } from "@/lib/data";

export default function Services() {
  return <><SectionHero title="Our Services" subtitle="Integrated solutions across energy, artificial intelligence, project delivery, and organisational capability — designed for measurable operational progress." image={assets.hero} label="Capability Architecture" />
  <section className="section-tight"><Reveal className="card-panel p-8 md:p-10"><div className="card-content grid gap-8 lg:grid-cols-[.8fr_1.2fr]"><div><span className="eyebrow"><span className="kicker-dot" />Service Philosophy</span><h2 className="mt-5 font-heading text-4xl font-extrabold text-white">One integrated model for technical transformation.</h2></div><div className="grid gap-5 md:grid-cols-3"><div><Radar className="h-7 w-7 text-blue-300" /><h3 className="mt-4 font-heading font-bold text-white">Diagnose Reality</h3><p className="mt-2 text-sm leading-7 text-slate-400">We clarify business priorities, operational constraints, delivery risks, and capability gaps.</p></div><div><Layers3 className="h-7 w-7 text-blue-300" /><h3 className="mt-4 font-heading font-bold text-white">Design Systems</h3><p className="mt-2 text-sm leading-7 text-slate-400">We build solutions around people, process, technology, governance, and measurable outcomes.</p></div><div><Sparkles className="h-7 w-7 text-blue-300" /><h3 className="mt-4 font-heading font-bold text-white">Enable Adoption</h3><p className="mt-2 text-sm leading-7 text-slate-400">We help organisations embed new ways of working through training, assurance, and delivery support.</p></div></div></div></Reveal></section>
  <section className="section grid gap-12">{services.map((service, index) => <ServiceSection key={service.title} {...service} reverse={index % 2 === 1} />)}</section>
  <section className="section-tight"><Reveal className="max-w-3xl"><span className="eyebrow"><span className="kicker-dot" />Engagement Models</span><h2 className="mt-5 font-heading text-4xl font-extrabold text-white">Flexible support for advisory, implementation, and capability transfer.</h2></Reveal><div className="mt-10 grid gap-5 lg:grid-cols-3">{["Strategic Diagnostic", "Delivery Partnership", "Capability Programme"].map((model, i) => <Reveal key={model} className="card-panel p-7"><div className="card-content"><p className="font-heading text-5xl font-extrabold text-blue-500/40">0{i+1}</p><h3 className="mt-4 font-heading text-2xl font-bold text-white">{model}</h3><p className="mt-4 leading-7 text-slate-400">{i === 0 ? "A focused assessment to identify opportunities, risks, readiness gaps, and a practical transformation roadmap." : i === 1 ? "Embedded support for project governance, technical delivery, digital workflows, and stakeholder reporting." : "Training and adoption programmes that build confidence, technical fluency, and repeatable internal capability."}</p><Link href="/contact" className="mt-6 inline-flex items-center gap-2 font-extrabold text-blue-200">Start Discussion <ArrowRight className="h-4 w-4" /></Link></div></Reveal>)}</div></section>
  <section className="section-tight"><Reveal className="max-w-3xl"><span className="eyebrow"><span className="kicker-dot" />FAQs</span><h2 className="mt-5 font-heading text-4xl font-extrabold text-white">Questions clients often ask.</h2></Reveal><div className="mt-8 grid gap-4">{faqs.map((faq) => <Reveal key={faq.q} className="card-panel p-6"><div className="card-content"><h3 className="flex gap-3 font-heading text-xl font-bold text-white"><CheckCircle2 className="h-6 w-6 text-blue-300" />{faq.q}</h3><p className="mt-3 leading-7 text-slate-400">{faq.a}</p></div></Reveal>)}</div></section><CTABanner /></>;
}
''')

write('client/src/pages/Projects.tsx', r'''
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
''')

write('client/src/pages/Insights.tsx', r'''
/* Neo-Industrial Futurism: insights page positions MakZeon as a thought leader on AI, energy, transformation, and delivery. */
import { ArrowRight, BookOpen, Cpu, Gauge, LineChart, RadioTower } from "lucide-react";
import SectionHero from "@/components/ui/SectionHero";
import CTABanner from "@/components/ui/CTABanner";
import { Reveal } from "@/components/ui/Motion";
import { assets, insightPosts } from "@/lib/data";

export default function Insights() {
  const recent = ["Digital transformation beyond dashboards", "How AI changes asset inspection", "Building project controls that leaders trust", "Capability building for AI-enabled teams"];
  return <><SectionHero title="Insights" subtitle="Thought leadership on AI, energy, project delivery, digital transformation, and the future of technical capability." image={assets.insights} label="Knowledge Hub" />
  <section className="section grid gap-8 lg:grid-cols-[1.25fr_.75fr]"><main className="space-y-7"><Reveal className="card-panel overflow-hidden"><div className="card-content"><img src={assets.insights} alt="Offshore energy transition" className="h-80 w-full object-cover" /><div className="p-8"><span className="eyebrow"><span className="kicker-dot" />Featured Insight</span><h2 className="mt-5 font-heading text-4xl font-extrabold tracking-[-0.04em] text-white">The Role of AI in the Future of Energy</h2><p className="mt-5 text-lg leading-8 text-slate-300">AI is becoming a practical operating layer for energy organisations. The most valuable applications are not isolated experiments; they are decision systems connected to asset performance, maintenance planning, project controls, risk governance, and workforce capability.</p><div className="mt-7 grid gap-4 md:grid-cols-2">{["Predictive maintenance and asset-health monitoring", "Operational optimisation and energy management", "Digital twins and scenario modelling", "Data-enabled project and risk governance"].map((item) => <div key={item} className="flex gap-3 text-sm text-slate-300"><Cpu className="h-5 w-5 text-blue-300" />{item}</div>)}</div><a href="#" className="mt-7 inline-flex items-center gap-2 font-extrabold text-blue-200">Read Full Perspective <ArrowRight className="h-4 w-4" /></a></div></div></Reveal><div className="grid gap-6 md:grid-cols-2">{insightPosts.slice(1).map((post, i) => <Reveal key={post.title} className="card-panel p-6"><div className="card-content"><img src={post.image} alt={post.title} className="h-44 w-full object-cover" /><p className="mt-5 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-200">{post.category}</p><h3 className="mt-3 font-heading text-2xl font-bold text-white">{post.title}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{post.excerpt}</p><a href="#" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-blue-200">Read More <ArrowRight className="h-4 w-4" /></a></div></Reveal>)}</div></main><aside className="space-y-6"><Reveal className="card-panel p-6"><div className="card-content"><h3 className="font-heading text-xl font-bold text-white">Recent Posts</h3><div className="mt-5 space-y-5">{recent.map((post, i) => <div key={post} className="flex gap-4 border-b border-white/10 pb-4 last:border-0"><img src={[assets.command, assets.inspection, assets.delivery, assets.training][i]} alt="" className="h-16 w-20 object-cover" /><div><p className="text-sm font-semibold leading-5 text-slate-200">{post}</p><p className="mt-1 text-xs text-slate-500">May {12-i}, 2026</p></div></div>)}</div></div></Reveal><Reveal className="card-panel p-6"><div className="card-content"><h3 className="font-heading text-xl font-bold text-white">Content Themes</h3><div className="mt-5 grid gap-3">{[{icon: Gauge, text:"Asset optimisation"}, {icon: LineChart, text:"Project intelligence"}, {icon: RadioTower, text:"Energy transition"}, {icon: BookOpen, text:"Technical capability"}].map((item) => <span key={item.text} className="flex items-center gap-3 border border-white/10 bg-white/[0.035] p-3 text-sm text-slate-300"><item.icon className="h-4 w-4 text-blue-300" />{item.text}</span>)}</div></div></Reveal></aside></section><CTABanner /></>;
}
''')

write('client/src/pages/Contact.tsx', r'''
/* Neo-Industrial Futurism: contact page must feel like a clear project intake console for serious enterprise conversations. */
import { CalendarClock, Clock, Mail, MapPin, Phone, Send, ShieldCheck } from "lucide-react";
import SectionHero from "@/components/ui/SectionHero";
import { Reveal } from "@/components/ui/Motion";
import { assets } from "@/lib/data";

export default function Contact() {
  return <><SectionHero title="Contact Us" subtitle="Tell us about your project, transformation goal, energy challenge, or AI opportunity. We will help shape the next practical step." image={assets.hero} compact label="Project Intake" />
  <section className="section grid gap-8 lg:grid-cols-[1.2fr_.8fr]"><Reveal className="card-panel p-7 md:p-9"><div className="card-content"><span className="eyebrow"><span className="kicker-dot" />Get In Touch</span><h2 className="mt-4 font-heading text-3xl font-extrabold text-white md:text-4xl">Start a focused conversation with MakZeon.</h2><p className="mt-4 leading-8 text-slate-400">Share the context, challenge, or opportunity. The form is currently prepared as a frontend intake interface and can be connected to email, CRM, or backend workflow as a next step.</p><form className="mt-8 grid gap-4"><div className="grid gap-4 md:grid-cols-2"><input placeholder="Full Name" className="form-input" /><input placeholder="Email Address" className="form-input" /></div><div className="grid gap-4 md:grid-cols-2"><input placeholder="Company / Organisation" className="form-input" /><input placeholder="Phone (optional)" className="form-input" /></div><select className="form-input"><option>What do you need support with?</option><option>Energy Solutions</option><option>AI & Consulting</option><option>Project Delivery</option><option>Training & Capability</option><option>General Enquiry</option></select><textarea placeholder="Describe your challenge, goals, timeline, and expected outcomes" rows={7} className="form-input resize-none" /><button type="button" className="btn-primary w-fit"><Send className="h-4 w-4" />Send Message</button></form></div></Reveal><aside className="space-y-6"><Reveal className="card-panel p-7"><div className="card-content"><h3 className="font-heading text-2xl font-bold text-white">Contact Information</h3><ul className="mt-6 space-y-5 text-slate-300"><li className="flex gap-4"><Mail className="h-5 w-5 text-blue-300" /> info@makzeon.com</li><li className="flex gap-4"><Phone className="h-5 w-5 text-blue-300" /> +44 1234 567890</li><li className="flex gap-4"><MapPin className="h-5 w-5 text-blue-300" /> London, United Kingdom</li><li className="flex gap-4"><Clock className="h-5 w-5 text-blue-300" /> Monday–Friday, 9:00AM–6:00PM</li></ul></div></Reveal><Reveal className="card-panel p-7"><div className="card-content"><CalendarClock className="h-8 w-8 text-blue-300" /><h3 className="mt-4 font-heading text-2xl font-bold text-white">Book a Consultation</h3><p className="mt-3 text-slate-400">Discuss how MakZeon can support your goals, map the opportunity, and recommend the right first engagement.</p><a href="mailto:info@makzeon.com" className="btn-primary mt-6">Book Now</a></div></Reveal><Reveal className="card-panel p-7"><div className="card-content"><ShieldCheck className="h-8 w-8 text-blue-300" /><h3 className="mt-4 font-heading text-xl font-bold text-white">What to include</h3><p className="mt-3 text-sm leading-7 text-slate-400">For faster triage, include your organisation type, project stage, operational challenge, desired outcome, preferred timeline, and whether the need is advisory, delivery, training, or implementation support.</p></div></Reveal></aside></section></>;
}
''')

write('client/src/pages/NotFound.tsx', r'''
/* Neo-Industrial Futurism: 404 page should preserve brand confidence and provide a clean recovery route. */
import { ArrowLeft, Radar } from "lucide-react";
import { Link } from "wouter";
import { assets } from "@/lib/data";

export default function NotFound() {
  return <section className="relative grid min-h-[calc(100vh-5rem)] place-items-center overflow-hidden py-24"><img src={assets.command} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" /><div className="absolute inset-0 bg-[#06101f]/86 tech-grid" /><div className="container relative text-center"><div className="mx-auto grid h-20 w-20 place-items-center border border-blue-300/35 bg-blue-500/10"><Radar className="h-9 w-9 text-blue-200" /></div><h1 className="mt-8 font-heading text-8xl font-extrabold tracking-[-0.08em] text-white md:text-9xl">404</h1><h2 className="mt-4 font-heading text-3xl font-bold text-white">Signal Not Found</h2><p className="mx-auto mt-4 max-w-xl leading-8 text-slate-400">The page you are looking for may have moved, been renamed, or does not exist in the current MakZeon command map.</p><Link href="/" className="btn-primary mt-8"><ArrowLeft className="h-4 w-4" />Back to Home</Link></div></section>;
}
''')

print('Enhanced MakZeon website files written successfully.')
