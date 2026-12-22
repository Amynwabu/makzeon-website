export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

export const APP_TITLE = "MakZeon";

/** Sign-in page (Supabase Auth). Returns the visitor to where they were afterwards. */
export const getLoginUrl = (next?: string) => {
  const here =
    next ?? (typeof window !== "undefined" ? `${window.location.pathname}${window.location.search}` : "/dashboard");
  const target = here.startsWith("/login") || here.startsWith("/auth/") ? "/dashboard" : here;
  return `/login?next=${encodeURIComponent(target)}`;
};
