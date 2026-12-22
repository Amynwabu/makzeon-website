import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/** Wraps the MakZeon-specific pages (services, training, workshops, payments) in the site chrome. */
export default function MzLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mz-page min-h-screen bg-[#050d1a] text-white">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
