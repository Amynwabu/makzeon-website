import { Cpu } from "lucide-react";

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
