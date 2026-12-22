import { motion } from "framer-motion";

export default function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative pt-32 pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(133, 157, 48,0.18),transparent_55%)]" />
      <div className="absolute inset-0 hero-grid-bg" />
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#859D30] to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-4xl">
          <div className="font-command text-[#859D30] text-xs font-semibold uppercase tracking-[0.24em] mb-4">{eyebrow}</div>
          <h1 className="text-4xl lg:text-6xl font-extrabold text-white mb-6 tracking-[-0.04em] leading-tight">{title}</h1>
          <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">{intro}</p>
          {children}
        </motion.div>
      </div>
    </section>
  );
}
