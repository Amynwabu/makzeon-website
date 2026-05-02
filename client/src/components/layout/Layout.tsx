/* Neo-Industrial Futurism: every route sits inside a coherent command-centre shell. */
import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen overflow-hidden bg-background text-foreground"><Navbar /><main className="pt-20">{children}</main><Footer /></div>;
}
