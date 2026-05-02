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
