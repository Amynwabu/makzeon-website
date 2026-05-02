import type { PropsWithChildren } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-[#050d1f] text-slate-100">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
