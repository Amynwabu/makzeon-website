import { useEffect, useState } from "react";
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
