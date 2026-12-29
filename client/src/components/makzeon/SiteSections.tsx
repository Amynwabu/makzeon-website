import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, CalendarDays, ExternalLink, Quote } from "lucide-react";
import { trpc } from "@/lib/trpc";
import Honeypot from "@/components/Honeypot";

/**
 * Database-backed website sections shared by the homepage and hub pages.
 * Each section shows only published content and hides itself (or shows an honest
 * empty state) when there is nothing to show — nothing here is placeholder copy.
 */

export const AVAILABILITY_LABEL = {
  available: "Available",
  pilot: "Pilot",
  in_development: "In development",
} as const;

const AVAILABILITY_STYLE: Record<keyof typeof AVAILABILITY_LABEL, string> = {
  available: "bg-[#859D30] text-[#07100B]",
  pilot: "bg-[#859D30]/20 text-[#C8DA7A] border border-[#859D30]/50",
  in_development: "bg-white/5 text-slate-300 border border-white/15",
};

const dateTime = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZoneName: "short" });

function WaitlistForm({ productId, productName }: { productId: number; productName: string }) {
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");
  const [, navigate] = useLocation();
  const join = trpc.site.joinWaitlist.useMutation({ onSuccess: () => navigate("/thank-you?type=waitlist") });
  if (join.isSuccess) return <p className="mt-4 text-sm text-[#C8DA7A]" role="status">Thanks — we'll email you when {productName} opens up.</p>;
  return (
    <form
      className="relative mt-4 flex gap-2"
      onSubmit={e => {
        e.preventDefault();
        join.mutate({ productId, email, website: hp || undefined });
      }}
    >
      <label className="sr-only" htmlFor={`waitlist-${productId}`}>Email for {productName} updates</label>
      <input
        id={`waitlist-${productId}`}
        type="email"
        required
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Your email"
        className="min-w-0 flex-1 rounded-md border border-white/15 bg-[#07100B] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#859D30] focus:outline-none"
      />
      <button type="submit" disabled={join.isPending} className="rounded-md bg-[#859D30] px-3 py-2 text-sm font-semibold text-[#07100B] hover:bg-[#9BB63B] disabled:opacity-60">
        {join.isPending ? "…" : "Join waitlist"}
      </button>
      <Honeypot value={hp} onChange={setHp} />
      {join.error && <p className="absolute -bottom-6 left-0 text-xs text-red-300">{join.error.message}</p>}
    </form>
  );
}

export function ProductsGrid() {
  const { data, isLoading } = trpc.site.products.useQuery();
  if (isLoading) return <p className="text-slate-400">Loading products…</p>;
  if (!data || data.length === 0) {
    return <p className="text-slate-400">Our products will be listed here as they open to users.</p>;
  }
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {data.map(product => (
        <article key={product.id} id={`product-${product.slug}`} className="flex scroll-mt-28 flex-col rounded-xl border border-[#859D30]/20 bg-[#111118] p-6">
          <div className="mb-4 flex items-start justify-between gap-3">
            <h3 className="text-xl font-extrabold text-white">{product.name}</h3>
            <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${AVAILABILITY_STYLE[product.availability]}`}>
              {AVAILABILITY_LABEL[product.availability]}
            </span>
          </div>
          <p className="flex-1 text-sm leading-relaxed text-slate-400">{product.summary}</p>
          {product.url && (
            <a href={product.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#9BB63B] hover:text-[#C8DA7A]">
              {product.availability === "available" ? "Open" : "Learn more about"} {product.name} <ExternalLink size={14} aria-hidden />
            </a>
          )}
          {product.availability !== "available" && product.waitlistEnabled && <WaitlistForm productId={product.id} productName={product.name} />}
        </article>
      ))}
    </div>
  );
}

export function VerifiedTestimonials({ heading = "What participants say" }: { heading?: string }) {
  const { data } = trpc.site.testimonials.useQuery();
  if (!data || data.length === 0) return null;
  return (
    <section className="py-20 bg-[#0B140E]" aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="font-command text-[#859D30] text-xs font-semibold uppercase tracking-[0.24em] mb-3">Testimonials</div>
        <h2 id="testimonials-heading" className="text-3xl lg:text-4xl font-extrabold text-white mb-10">{heading}</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.map(t => (
            <figure key={t.id} className="rounded-xl border border-[#859D30]/20 bg-[#111118] p-6">
              <Quote className="mb-4 text-[#859D30]" size={24} aria-hidden />
              <blockquote className="text-slate-200 leading-relaxed">{t.quote}</blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="font-semibold text-white">{t.name}</span>
                {(t.role || t.organisation) && <span className="block text-slate-400">{[t.role, t.organisation].filter(Boolean).join(", ")}</span>}
                {t.context && <span className="block text-xs text-slate-500 mt-1">{t.context}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function UpcomingEvents({ emptyText = "New dates are announced here and in the newsletter." }: { emptyText?: string }) {
  const { data, isLoading } = trpc.site.home.useQuery();
  const events = data?.webinars ?? [];
  if (isLoading) return <p className="text-slate-400">Loading events…</p>;
  if (events.length === 0) return <p className="text-slate-400">{emptyText}</p>;
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {events.map(ev => (
        <li key={ev.slug}>
          <Link href={`/webinars/${ev.slug}`} className="block h-full rounded-xl border border-[#859D30]/20 bg-[#111118] p-5 transition-colors hover:border-[#859D30]">
            <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#9BB63B]">
              <CalendarDays size={14} aria-hidden /> {ev.eventStartAt ? dateTime.format(new Date(ev.eventStartAt)) : "Date to be confirmed"}
            </p>
            <h3 className="font-bold text-white">{ev.title}</h3>
            {ev.subtitle && <p className="mt-2 text-sm text-slate-400">{ev.subtitle}</p>}
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#9BB63B]">Register <ArrowRight size={14} /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
