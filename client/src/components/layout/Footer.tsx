import { Linkedin, Twitter, Facebook, MapPin, Mail, Phone, Send } from "lucide-react";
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
