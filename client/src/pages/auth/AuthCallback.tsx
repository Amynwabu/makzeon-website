import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { exchangeSupabaseSession, safeNext, supabase } from "@/lib/supabase";

/** Lands here from the email link or Google, finishes sign-in, then returns the visitor. */
export default function AuthCallback() {
  const [error, setError] = useState("");

  useEffect(() => {
    const next = safeNext(new URLSearchParams(window.location.search).get("next"));
    let done = false;

    async function finish(accessToken: string) {
      if (done) return;
      done = true;
      try {
        await exchangeSupabaseSession(accessToken);
        window.location.replace(next);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Sign-in failed. Please try again.");
      }
    }

    if (!supabase) {
      setError("Sign-in is not available yet.");
      return;
    }
    const urlError = new URLSearchParams(window.location.search).get("error_description");
    if (urlError) {
      setError(urlError);
      return;
    }
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.access_token) finish(session.access_token);
    });
    supabase.auth.getSession().then(({ data: s }) => {
      if (s.session?.access_token) finish(s.session.access_token);
    });
    const timer = window.setTimeout(() => {
      if (!done) setError("This sign-in link has expired or was already used. Please request a new one.");
    }, 15000);
    return () => {
      data.subscription.unsubscribe();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="premium-dark-page min-h-screen">
      <Navbar />
      <main className="pt-[72px]">
        <section className="surface-dark section-py">
          <div className="container max-w-md text-center">
            {error ? (
              <div className="brand-card" role="alert">
                <h1 className="text-2xl">We couldn't sign you in</h1>
                <p className="mt-3">{error}</p>
                <a className="btn-primary mt-6 justify-center" href="/login">
                  Try again
                </a>
              </div>
            ) : (
              <div role="status" className="flex flex-col items-center gap-3 text-white">
                <Loader2 className="animate-spin" size={28} />
                Signing you in…
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
