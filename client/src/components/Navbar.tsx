import { useState } from "react";
import { Link, useRoute } from "wouter";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

/** The five primary sections (MakZeon v2 brief). Resources opens a submenu. */
const mainLinks = [
  { label: "Home", href: "/" },
  { label: "Training & Events", href: "/training" },
  { label: "Services & Products", href: "/services" },
];
const aboutLink = { label: "About", href: "/about" };

const resources = [
  { label: "Resources Hub", href: "/resources" },
  { label: "Blog", href: "/resources/blog" },
  { label: "AI Guides", href: "/resources/ai-guides" },
  { label: "Webinar Recordings", href: "/resources/webinars" },
  { label: "Workflows & Templates", href: "/resources/workflows" },
  { label: "Case Studies", href: "/resources/case-studies" },
  { label: "Newsletter", href: "/newsletter" },
];

function NavLink({
  label,
  href,
  mobile = false,
  onClick,
}: {
  label: string;
  href: string;
  mobile?: boolean;
  onClick?: () => void;
}) {
  const [active] = useRoute(href);
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`${mobile ? "block rounded-lg px-3 py-3" : ""} font-semibold transition-colors`}
      style={{
        color: active ? "#9BB63B" : "#f5f5f7",
        background: mobile && active ? "#22222b" : "transparent",
        textDecoration: "none",
      }}
    >
      {label}
    </Link>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const account = isAuthenticated
    ? { label: "My Learning", href: "/dashboard" }
    : { label: "Sign In", href: getLoginUrl() };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#2a2a33] bg-[#0b0b0f]">
      <nav
        className="container flex h-[72px] items-center justify-between"
        aria-label="Main navigation"
      >
        <Logo variant="dark-background" size="lg" />

        <div className="hidden items-center gap-6 xl:flex">
          {mainLinks.map(link => (
            <NavLink key={link.href} {...link} />
          ))}
          <div className="relative">
            <button
              type="button"
              className="flex items-center gap-1 font-semibold text-[#f5f5f7] hover:text-[#9BB63B]"
              aria-expanded={resourcesOpen}
              onClick={() => setResourcesOpen(value => !value)}
            >
              Resources <ChevronDown size={16} />
            </button>
            {resourcesOpen && (
              <div className="absolute left-1/2 top-full mt-4 w-56 -translate-x-1/2 rounded-xl border border-[#2a2a33] bg-[#181822] p-2 shadow-lg">
                {resources.map(link => (
                  <NavLink
                    key={link.href}
                    {...link}
                    mobile
                    onClick={() => setResourcesOpen(false)}
                  />
                ))}
              </div>
            )}
          </div>
          <NavLink {...aboutLink} />
        </div>

        <div className="hidden items-center gap-5 xl:flex">
          <a href={account.href} className="font-semibold text-[#f5f5f7] hover:text-[#9BB63B]">
            {account.label}
          </a>
          <a className="btn-primary px-5 py-2.5 text-sm" href="/consult">
            Book a Consultation
          </a>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-[#f5f5f7] xl:hidden"
          onClick={() => setMenuOpen(value => !value)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-[#2a2a33] bg-[#111118] px-5 py-4 xl:hidden">
          <div className="mx-auto flex max-w-3xl flex-col gap-1">
            {mainLinks.map(link => (
              <NavLink
                key={link.href}
                {...link}
                mobile
                onClick={() => setMenuOpen(false)}
              />
            ))}
            <p className="mb-1 mt-3 px-3 text-sm font-bold text-[#b6b6c2]">
              Resources
            </p>
            {resources.map(link => (
              <NavLink
                key={link.href}
                {...link}
                mobile
                onClick={() => setMenuOpen(false)}
              />
            ))}
            <NavLink {...aboutLink} mobile onClick={() => setMenuOpen(false)} />
            <a className="block rounded-lg px-3 py-3 font-semibold text-[#f5f5f7]" href={account.href}>
              {account.label}
            </a>
            <a className="btn-primary mt-3 justify-center" href="/consult">
              Book a Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
