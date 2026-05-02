import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return <section className="relative grid min-h-screen place-items-center overflow-hidden bg-[#050d1f] px-6 pt-24 text-center"><div className="absolute inset-0 technical-grid opacity-70" /><div className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-3xl" /><div className="relative"><p className="font-heading text-[9rem] font-extrabold leading-none tracking-[-.08em] text-white drop-shadow-[0_0_34px_rgba(59,130,246,.6)] md:text-[14rem]">404</p><h1 className="mt-4 font-heading text-4xl font-extrabold text-white">Page Not Found</h1><p className="mx-auto mt-4 max-w-md text-slate-400">The page you're looking for doesn't exist or has been moved.</p><a href="/" className="btn-primary mx-auto mt-8 w-fit"><ArrowLeft className="h-4 w-4" /> Back to Home</a></div></section>;
}
