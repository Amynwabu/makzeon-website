import { useEffect } from "react";
import { useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/** Scrolls to #section links (e.g. /training#events) after client-side navigation. */
function useHashScroll() {
  const [location] = useLocation();
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const timer = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    return () => window.clearTimeout(timer);
  }, [location]);
}

/** Wraps the MakZeon-specific pages (services, training, workshops, payments) in the site chrome. */
export default function MzLayout({ children }: { children: React.ReactNode }) {
  useHashScroll();
  return (
    <div className="mz-page min-h-screen bg-[#07100B] text-white">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
