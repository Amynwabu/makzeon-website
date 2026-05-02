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
