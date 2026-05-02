/* Neo-Industrial Futurism: 404 page should preserve brand confidence and provide a clean recovery route. */
import { ArrowLeft, Radar } from "lucide-react";
import { Link } from "wouter";
import { assets } from "@/lib/data";

export default function NotFound() {
  return <section className="relative grid min-h-[calc(100vh-5rem)] place-items-center overflow-hidden py-24"><img src={assets.command} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" /><div className="absolute inset-0 bg-[#06101f]/86 tech-grid" /><div className="container relative text-center"><div className="mx-auto grid h-20 w-20 place-items-center border border-blue-300/35 bg-blue-500/10"><Radar className="h-9 w-9 text-blue-200" /></div><h1 className="mt-8 font-heading text-8xl font-extrabold tracking-[-0.08em] text-white md:text-9xl">404</h1><h2 className="mt-4 font-heading text-3xl font-bold text-white">Signal Not Found</h2><p className="mx-auto mt-4 max-w-xl leading-8 text-slate-400">The page you are looking for may have moved, been renamed, or does not exist in the current MakZeon command map.</p><Link href="/" className="btn-primary mt-8"><ArrowLeft className="h-4 w-4" />Back to Home</Link></div></section>;
}
