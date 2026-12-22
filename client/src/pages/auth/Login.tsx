import { useState } from "react";
import { ArrowRight, Loader2, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { safeNext, supabase } from "@/lib/supabase";

export default function Login() {
  const params = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
  const next = safeNext(params.get("next"));
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

  async function sendLink(event: React.FormEvent) {
    event.preventDefault();
    if (!supabase) return;
    setStatus("sending");
    setMessage("");
    const { error } = await supabase.auth.signInWithOtp({ email: email.trim(), options: { emailRedirectTo: redirectTo } });
    if (error) {
      setStatus("error");
      setMessage(error.message);
    } else {
      setStatus("sent");
    }
  }

  async function google() {
    if (!supabase) return;
    const { error } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo } });
    if (error) {
      setStatus("error");
      setMessage(error.message);
    }
  }

  return (
    <div className="premium-dark-page min-h-screen">
      <Navbar />
      <main className="pt-[72px]">
        <section className="surface-dark section-py">
          <div className="container max-w-md">
            <div className="brand-card">
              <span className="section-label">Your MakZeon account</span>
              <h1 className="mt-4 text-3xl">Sign in</h1>
              <p className="mt-3">Access your courses, progress, certificates and webinar sign-ups.</p>

              {!supabase ? (
                <p role="alert" className="mt-6 rounded-lg border border-[#2a2a33] p-4">
                  Sign-in is not available yet. Please contact info@makzeon.com.
                </p>
              ) : status === "sent" ? (
                <div role="status" className="mt-6 rounded-lg border border-[#3D4721] bg-[#202516] p-4">
                  <p className="font-semibold text-white">Check your email</p>
                  <p className="mt-1">We sent a sign-in link to {email}. Open it on this device to continue.</p>
                </div>
              ) : (
                <>
                  <form onSubmit={sendLink} className="mt-6 space-y-3">
                    <label htmlFor="login-email" className="block font-semibold text-white">
                      Email address
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full rounded-lg border border-[#3a3a45] bg-[#111118] px-4 py-3 text-white"
                      placeholder="you@example.com"
                    />
                    <button type="submit" className="btn-primary w-full justify-center" disabled={status === "sending"}>
                      {status === "sending" ? <Loader2 size={18} className="animate-spin" /> : <Mail size={18} />}
                      Email me a sign-in link
                    </button>
                  </form>
                  <div className="my-5 flex items-center gap-3 text-sm text-[#a3a3ad]">
                    <span className="h-px flex-1 bg-[#2a2a33]" /> or <span className="h-px flex-1 bg-[#2a2a33]" />
                  </div>
                  <button type="button" onClick={google} className="btn-outline w-full justify-center">
                    Continue with Google <ArrowRight size={18} />
                  </button>
                  {status === "error" && (
                    <p role="alert" className="mt-4 text-sm text-red-400">
                      {message}
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
