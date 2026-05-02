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
