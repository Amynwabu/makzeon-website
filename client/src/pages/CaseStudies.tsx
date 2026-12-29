/**
 * Case Studies Page — MakZeon
 * URL: /resources/case-studies
 *
 * Case studies are only published once the client has approved the write-up.
 * Until the first one is approved this page explains that and points to services.
 */
import { Link } from "wouter";
import { ArrowRight, FileCheck2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CaseStudies() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#07100B" }}>
      <Navbar />
      <main className="flex-1 pt-[72px]">
        <section className="container py-20 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#859D30" }}>Resources</p>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6" style={{ fontFamily: "'Sora', sans-serif", color: "#F3F4F6" }}>
            Case studies
          </h1>
          <div className="rounded-2xl p-8 mb-8" style={{ background: "#0E1A12", border: "1px solid #1F2937" }}>
            <FileCheck2 size={32} style={{ color: "#859D30" }} className="mb-4" aria-hidden />
            <p className="text-lg mb-3" style={{ color: "#E5E7EB" }}>
              We publish case studies only when the organisation or person involved has reviewed and approved the write-up.
            </p>
            <p style={{ color: "#9CA3AF" }}>
              The first approved case studies will appear here. In the meantime, you can see how we work with
              individuals, professionals and small businesses on our services page, or book a consultation to talk about your own situation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/services" className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-lg" style={{ background: "#859D30", color: "#07100B" }}>
              Discover our solutions <ArrowRight size={18} />
            </Link>
            <Link href="/consult" className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-lg border-2" style={{ borderColor: "#859D30", color: "#F3F4F6" }}>
              Book a consultation
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
