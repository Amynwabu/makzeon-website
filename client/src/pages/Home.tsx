import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, Clock3, Bot, Boxes, CalendarCheck, GraduationCap, Lightbulb, Mail, Wrench } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Honeypot from "@/components/Honeypot";
import { ProductsGrid, UpcomingEvents, VerifiedTestimonials } from "@/components/makzeon/SiteSections";
import { masterclasses, formatGbp, formatNgn, formatSessionDates, formatSessionTime, featuredMasterclass } from "@/lib/makzeon/masterclasses";
import { trpc } from "@/lib/trpc";

const helps = [
  { icon: GraduationCap, title: "Learn AI", copy: "Practical programmes, workshops and masterclasses for people without a technical background.", href: "/training" },
  { icon: Lightbulb, title: "Adopt AI", copy: "Find where AI genuinely helps your work or business, and bring it in responsibly.", href: "/services#adoption" },
  { icon: Wrench, title: "Build with AI", copy: "Turn ideas into assistants, automated workflows, prototypes and products.", href: "/services#build" },
];

const solutions = [
  { icon: Lightbulb, title: "AI Adoption & Consulting", copy: "Opportunity mapping, tool selection and responsible-use guidance.", href: "/services#adoption" },
  { icon: Bot, title: "AI Automation & Solutions", copy: "Assistants, AI agents and workflows that take on repetitive work.", href: "/services#automation" },
  { icon: Wrench, title: "Build with AI", copy: "Prototypes, applications and intelligent systems shaped around your idea.", href: "/services#build" },
];

const founderCredentials = [
  "PhD in Robotics and Deep Learning, Cranfield University",
  "Lecturer in AI and Robotics; Fellow of the Higher Education Academy (FHEA)",
  "Member of the IET (MIET); reviewer for Springer and Nature publications",
  "Co-author of a #1 Amazon new release on education after AI",
];

function SectionHeading({ eyebrow, title, intro, id }: { eyebrow: string; title: string; intro?: string; id?: string }) {
  return (
    <div className="mb-10 max-w-3xl">
      <div className="font-command text-[#859D30] text-xs font-semibold uppercase tracking-[0.24em] mb-3">{eyebrow}</div>
      <h2 id={id} className="text-3xl lg:text-4xl font-extrabold text-white">{title}</h2>
      {intro && <p className="mt-4 text-slate-400 leading-relaxed">{intro}</p>}
    </div>
  );
}

function HomeNewsletter() {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [phone, setPhone] = useState("");
  const [hp, setHp] = useState("");
  const [, navigate] = useLocation();
  const subscribe = trpc.newsletter.subscribe.useMutation({ onSuccess: () => navigate("/thank-you?type=newsletter") });
  return (
    <section className="py-20 bg-[#111118]" aria-labelledby="newsletter-heading">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Mail className="mx-auto mb-4 text-[#859D30]" size={32} aria-hidden />
        <h2 id="newsletter-heading" className="text-3xl font-extrabold text-white">Practical AI, in your inbox</h2>
        <p className="mt-3 text-slate-400">Short, useful guidance on learning, adopting and building with AI. No spam; unsubscribe any time.</p>
        {subscribe.isSuccess ? (
          <p className="mt-8 text-[#C8DA7A]" role="status">Thank you for subscribing. Please check your inbox.</p>
        ) : (
          <form
            id="home-newsletter-form"
            className="relative mt-8 flex flex-col gap-3 sm:flex-row"
            onSubmit={e => {
              e.preventDefault();
              subscribe.mutate({ email, firstName: firstName || undefined, phone: phone.trim() || undefined, website: hp || undefined });
            }}
          >
            <label className="sr-only" htmlFor="home-first-name">First name</label>
            <input id="home-first-name" value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="First name (optional)" className="flex-1 rounded-md border border-white/15 bg-[#07100B] px-4 py-3 text-white placeholder:text-slate-500 focus:border-[#859D30] focus:outline-none" />
            <label className="sr-only" htmlFor="home-email">Email address</label>
            <input id="home-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" className="flex-1 rounded-md border border-white/15 bg-[#07100B] px-4 py-3 text-white placeholder:text-slate-500 focus:border-[#859D30] focus:outline-none" />
            <button type="submit" disabled={subscribe.isPending} className="rounded-md bg-[#859D30] px-6 py-3 font-bold text-[#07100B] hover:bg-[#9BB63B] disabled:opacity-60">
              {subscribe.isPending ? "Subscribing…" : "Subscribe"}
            </button>
            <Honeypot value={hp} onChange={setHp} />
          </form>
        )}
        {!subscribe.isSuccess && (
          <div className="mx-auto mt-3 max-w-md text-left">
            <label className="block text-sm text-slate-400" htmlFor="home-whatsapp">WhatsApp number (optional) — for event reminders and updates on WhatsApp</label>
            <input id="home-whatsapp" type="tel" form="home-newsletter-form" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+44 7700 900123" className="mt-1 w-full rounded-md border border-white/15 bg-[#07100B] px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-[#859D30] focus:outline-none" />
          </div>
        )}
        {subscribe.error && <p className="mt-3 text-sm text-red-300">{subscribe.error.message}</p>}
      </div>
    </section>
  );
}

export default function Home() {
  const { data } = trpc.site.home.useQuery();
  const courses = data?.courses ?? [];
  const articles = data?.articles ?? [];
  const featured = featuredMasterclass();

  return (
    <div className="mz-page min-h-screen bg-[#07100B] text-white">
      <Navbar />
      <main>
        {/* 1. Hero */}
        <section className="relative overflow-hidden pt-36 pb-24">
          <div className="absolute inset-0 hero-grid-bg" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(133,157,48,0.22),transparent_55%)]" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="font-command text-sm font-bold uppercase tracking-[0.32em] text-[#9BB63B]">MAKZEON</p>
              <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
                Transforming intelligence into practical impact.
              </h1>
              <p className="mt-6 text-xl font-semibold text-[#C8DA7A]">Learn AI. Adopt AI. Build with AI.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/training" data-track="hero-programmes" className="inline-flex items-center justify-center gap-2 bg-[#859D30] px-7 py-3.5 font-bold text-[#07100B] transition-colors hover:bg-[#9BB63B]">
                  Explore our programmes <ArrowRight size={18} />
                </Link>
                <Link href="/services" data-track="hero-solutions" className="inline-flex items-center justify-center gap-2 border border-[#859D30]/50 px-7 py-3.5 font-semibold text-white transition-colors hover:border-[#859D30] hover:text-[#C8DA7A]">
                  Discover our solutions
                </Link>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#859D30]/20">
              <img
                src="/images/african-professional-practical-ai.webp"
                alt="A professional using AI tools to plan practical business work"
                width={720}
                height={520}
                loading="eager"
                className="h-[320px] w-full object-cover sm:h-[440px]"
              />
            </div>
          </div>
        </section>

        {/* Featured masterclass promotion (from the masterclass marked featured) */}
        {featured && (
          <section className="border-y border-[#D4AF37]/30 bg-[linear-gradient(100deg,rgba(133,157,48,0.22),rgba(7,16,11,0.7)_60%)]" aria-labelledby="featured-masterclass">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-10 lg:grid-cols-[1.5fr_0.9fr] lg:items-center">
              <div>
                <span className="inline-block rounded-full bg-[#D4AF37] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#07100B]">{featured.title} · Booking open</span>
                <h2 id="featured-masterclass" className="mt-4 text-3xl font-extrabold text-white lg:text-4xl">{featured.headline ?? featured.title}</h2>
                <p className="mt-3 max-w-2xl text-slate-300">{featured.summary}</p>
                <ul className="mt-5 flex flex-col gap-2 text-sm text-slate-200 sm:flex-row sm:flex-wrap sm:gap-6">
                  <li className="inline-flex items-center gap-2"><CalendarDays size={16} className="text-[#E5C76B]" aria-hidden />{formatSessionDates(featured)}</li>
                  <li className="inline-flex items-center gap-2"><Clock3 size={16} className="text-[#E5C76B]" aria-hidden />{formatSessionTime(featured)}</li>
                  <li className="inline-flex items-center gap-2"><GraduationCap size={16} className="text-[#E5C76B]" aria-hidden />{featured.duration} · {featured.format}</li>
                </ul>
                {featured.outcomes && (
                  <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                    {featured.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2 text-sm text-slate-300">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#D4AF37]" aria-hidden />{o}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link href={`/pay?masterclass=${featured.id}`} data-track="home-featured-masterclass" className="inline-flex items-center justify-center gap-2 bg-[#D4AF37] px-7 py-3.5 font-extrabold text-[#07100B] hover:bg-[#E5C76B]">
                    Register now · {formatGbp(featured.priceGbp)} / {formatNgn(featured.priceNgn)} <ArrowRight size={16} />
                  </Link>
                  {featured.pageHref && (
                    <Link href={featured.pageHref} className="inline-flex items-center justify-center border border-[#D4AF37]/50 px-6 py-3.5 font-semibold text-white hover:border-[#D4AF37]">
                      See full details
                    </Link>
                  )}
                </div>
              </div>
              {featured.id === "ai-masterclass-2027" && (
                <Link href={featured.pageHref ?? "/masterclass"} className="block" aria-label={`${featured.title} details`}>
                  <img src="/masterclass-2027-flyer-sm.webp" alt={`${featured.title} flyer`} width={560} height={700} loading="lazy" className="mx-auto w-full max-w-xs rounded-lg border border-[#D4AF37]/30 shadow-2xl" />
                </Link>
              )}
            </div>
          </section>
        )}

        {/* 2. How MakZeon helps */}
        <section className="py-20 bg-[#0B140E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="How MakZeon helps" title="From first steps to working solutions" intro="We work with individuals, professionals and small businesses at whatever stage they're at with AI." />
            <div className="grid gap-6 md:grid-cols-3">
              {helps.map(({ icon: Icon, title, copy }) => (
                <div key={title} className="rounded-xl border border-[#859D30]/20 bg-[#111118] p-7">
                  <Icon className="mb-5 text-[#9BB63B]" size={28} aria-hidden />
                  <h3 className="text-xl font-extrabold text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Featured training and upcoming events */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Training & Events" title="Featured training and upcoming events" />
            <h3 className="mb-4 text-lg font-bold text-white">Masterclasses</h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-12">
              {masterclasses.map(m => (
                <article key={m.id} className="flex flex-col rounded-xl border border-[#859D30]/20 bg-[#111118] p-6">
                  <h4 className="font-bold text-white">{m.title}</h4>
                  <p className="mt-2 flex-1 text-sm text-slate-400">{m.summary}</p>
                  <p className="mt-4 text-xs text-slate-400">{formatSessionDates(m)}{m.sessions.length > 0 ? ` · ${formatSessionTime(m)}` : ""}</p>
                  <p className="mt-1 text-xs text-slate-500">{m.duration} · {formatGbp(m.priceGbp)} or {formatNgn(m.priceNgn)}</p>
                  <Link href={`/pay?masterclass=${m.id}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#9BB63B]">Book a place <ArrowRight size={14} /></Link>
                </article>
              ))}
            </div>
            {courses.length > 0 && (
              <>
                <h3 className="mb-4 text-lg font-bold text-white">Online courses</h3>
                <div className="grid gap-4 md:grid-cols-3 mb-12">
                  {courses.map(c => (
                    <Link key={c.id} href={`/courses/${c.id}`} className="rounded-xl border border-[#859D30]/20 bg-[#111118] p-6 hover:border-[#859D30] transition-colors">
                      <BookOpen className="mb-3 text-[#9BB63B]" size={20} aria-hidden />
                      <h4 className="font-bold text-white">{c.title}</h4>
                      {c.description && <p className="mt-2 text-sm text-slate-400 line-clamp-3">{c.description}</p>}
                      <p className="mt-3 text-xs capitalize text-slate-500">{c.level}{c.estimatedHours ? ` · ${c.estimatedHours} hours` : ""}</p>
                    </Link>
                  ))}
                </div>
              </>
            )}
            <h3 className="mb-4 text-lg font-bold text-white">Upcoming webinars</h3>
            <UpcomingEvents />
            <Link href="/training" className="mt-10 inline-flex items-center gap-2 font-semibold text-[#9BB63B]">See all training and events <ArrowRight size={16} /></Link>
          </div>
        </section>

        {/* 4. AI services and solutions */}
        <section className="py-20 bg-[#0B140E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Services" title="AI services and solutions" intro="Advice and hands-on build support for individuals and small businesses." />
            <div className="grid gap-6 md:grid-cols-3">
              {solutions.map(({ icon: Icon, title, copy, href }) => (
                <Link key={title} href={href} className="rounded-xl border border-[#859D30]/20 bg-[#111118] p-7 hover:border-[#859D30] transition-colors">
                  <Icon className="mb-4 text-[#9BB63B]" size={24} aria-hidden />
                  <h3 className="font-extrabold text-white">{title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{copy}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Products and innovation */}
        <section className="py-20" id="products">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Products & Innovation" title="Products we're building" intro="Each product shows whether it's available now, in pilot, or still in development." />
            <ProductsGrid />
          </div>
        </section>

        {/* 6. Resources and insights */}
        <section className="py-20 bg-[#0B140E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Resources" title="Resources and insights" />
            {articles.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-3">
                {articles.map(a => (
                  <Link key={a.slug} href={`/blog/${a.slug}`} className="rounded-xl border border-[#859D30]/20 bg-[#111118] p-6 hover:border-[#859D30] transition-colors">
                    <h3 className="font-bold text-white">{a.title}</h3>
                    {a.excerpt && <p className="mt-2 text-sm text-slate-400 line-clamp-3">{a.excerpt}</p>}
                    {a.readTime && <p className="mt-3 text-xs text-slate-500">{a.readTime} min read</p>}
                  </Link>
                ))}
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: "AI guides", href: "/resources/ai-guides" },
                  { label: "Workflows & templates", href: "/resources/workflows" },
                  { label: "Webinar recordings", href: "/resources/webinars" },
                ].map(r => (
                  <Link key={r.href} href={r.href} className="flex items-center justify-between rounded-xl border border-[#859D30]/20 bg-[#111118] p-6 font-semibold text-white hover:border-[#859D30]">
                    {r.label} <ArrowRight size={16} className="text-[#9BB63B]" />
                  </Link>
                ))}
              </div>
            )}
            <Link href="/resources" className="mt-8 inline-flex items-center gap-2 font-semibold text-[#9BB63B]">Visit the resources hub <ArrowRight size={16} /></Link>
          </div>
        </section>

        {/* 7. Meet the founder */}
        <section className="py-20" aria-labelledby="founder-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="overflow-hidden rounded-2xl border border-[#859D30]/20 bg-[radial-gradient(ellipse_at_top,rgba(133,157,48,0.25),#111118_70%)]">
              <img src="/founder-amaka-adiuku-portrait.webp" alt="Dr Amaka Adiuku, founder of MakZeon" width={941} height={1232} loading="lazy" className="mx-auto h-[440px] w-auto object-contain object-bottom" />
            </div>
            <div>
              <div className="font-command text-[#859D30] text-xs font-semibold uppercase tracking-[0.24em] mb-3">Meet the founder</div>
              <h2 id="founder-heading" className="text-3xl lg:text-4xl font-extrabold text-white">Dr Amaka Adiuku</h2>
              <p className="mt-2 font-semibold text-[#C8DA7A]">Founder, MakZeon · Lecturer in AI and Robotics</p>
              <p className="mt-5 text-slate-300 leading-relaxed">
                Amaka's work brings together artificial intelligence, robotics and education. She founded MakZeon to make AI practical for
                people and small businesses who want results, not jargon.
              </p>
              <ul className="mt-6 space-y-2">
                {founderCredentials.map(c => (
                  <li key={c} className="flex gap-3 text-sm text-slate-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#859D30]" aria-hidden /> {c}
                  </li>
                ))}
              </ul>
              <Link href="/about" className="mt-8 inline-flex items-center gap-2 font-semibold text-[#9BB63B]">More about MakZeon <ArrowRight size={16} /></Link>
            </div>
          </div>
        </section>

        {/* 8. Verified testimonials (hidden until at least one is approved and published) */}
        <VerifiedTestimonials />

        {/* 9. Newsletter */}
        <HomeNewsletter />

        {/* 10. Consultation booking / contact */}
        <section className="py-20" aria-labelledby="consult-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="command-panel p-8 md:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div className="max-w-2xl">
                <CalendarCheck className="mb-4 text-[#9BB63B]" size={28} aria-hidden />
                <h2 id="consult-heading" className="text-3xl font-extrabold text-white">Talk to us about what you want AI to do</h2>
                <p className="mt-3 text-slate-400">Book a consultation and we'll reply within two working days, or send a general question through the contact page.</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4 lg:mt-0 lg:shrink-0">
                <Link href="/consult" data-track="home-book-consultation" className="inline-flex items-center gap-2 bg-[#859D30] px-7 py-3.5 font-bold text-[#07100B] hover:bg-[#9BB63B]">
                  Book a Consultation <ArrowRight size={16} />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 border border-[#859D30]/40 px-7 py-3.5 font-semibold text-white hover:border-[#859D30]">
                  <Boxes size={16} aria-hidden /> Contact us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
