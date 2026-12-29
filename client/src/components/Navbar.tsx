import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { navSections, type NavSection } from "@/lib/makzeon/data";

/** Event other components can listen to when a #section link is followed on the same page. */
export const HASH_EVENT = "mz:hash";

function scrollToHash(hash: string, attempts = 12) {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id) return;
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  // Content loaded from the database may not be on the page yet; try again shortly.
  if (attempts > 0) window.setTimeout(() => scrollToHash(hash, attempts - 1), 150);
}

/**
 * Follows a menu link. Same-page #section links scroll without reloading; other links use the
 * router, and the effect in Navbar scrolls to the section once the new page has rendered.
 */
function useNavigateTo() {
  const [, navigate] = useLocation();
  return (href: string) => {
    const [path, hash] = href.split("#");
    if (path === window.location.pathname && hash) {
      window.history.pushState(null, "", href);
      window.dispatchEvent(new CustomEvent(HASH_EVENT, { detail: hash }));
      scrollToHash(hash);
      return;
    }
    navigate(href);
    if (!hash) window.scrollTo({ top: 0 });
  };
}

function isActive(section: NavSection, location: string) {
  return section.href === "/" ? location === "/" : location === section.href || location.startsWith(`${section.href}/`);
}

function MenuLink({ href, label, onFollow, className }: { href: string; label: string; onFollow: (href: string) => void; className: string }) {
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        onFollow(href);
      }}
    >
      {label}
    </a>
  );
}

function DesktopSection({ section, open, onOpen, onClose, onFollow, location }: {
  section: NavSection;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  onFollow: (href: string) => void;
  location: string;
}) {
  const active = isActive(section, location);
  const color = active ? "text-[#9BB63B]" : "text-[#f5f5f7] hover:text-[#9BB63B]";
  if (section.groups.length === 0) {
    return (
      <Link href={section.href} className={`font-semibold transition-colors ${color}`} aria-current={active ? "page" : undefined}>
        {section.label}
      </Link>
    );
  }
  const wide = section.groups.reduce((n, g) => n + g.links.length, 0) > 10;
  return (
    <div className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <div className="flex items-center gap-1">
        <MenuLink href={section.href} label={section.label} onFollow={onFollow} className={`font-semibold transition-colors ${color}`} />
        <button
          type="button"
          className={`rounded p-0.5 transition-colors ${color}`}
          aria-expanded={open}
          aria-label={`${section.label} menu`}
          onClick={() => (open ? onClose() : onOpen())}
        >
          <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
      {open && (
        <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4">
          <div className={`grid gap-6 rounded-xl border border-[#2a2a33] bg-[#14141b] p-6 shadow-2xl ${wide ? "w-[620px] grid-cols-2" : "w-[460px] grid-cols-2"}`}>
            {section.groups.map((group) => (
              <div key={group.heading}>
                <p className="mb-2 font-command text-[11px] font-semibold uppercase tracking-[0.2em] text-[#859D30]">{group.heading}</p>
                <ul className="space-y-0.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <MenuLink
                        href={link.href}
                        label={link.label}
                        onFollow={(href) => {
                          onClose();
                          onFollow(href);
                        }}
                        className="block rounded-md px-2 py-1.5 text-sm text-slate-300 transition-colors hover:bg-[#859D30]/10 hover:text-white"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 border-t border-[#2a2a33] pt-3">
              <MenuLink
                href={section.href}
                label={`All of ${section.label} →`}
                onFollow={(href) => {
                  onClose();
                  onFollow(href);
                }}
                className="text-sm font-semibold text-[#9BB63B] hover:text-[#C8DA7A]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const follow = useNavigateTo();
  const { isAuthenticated } = useAuth();
  const account = isAuthenticated ? { label: "My Learning", href: "/dashboard" } : { label: "Sign In", href: getLoginUrl() };

  // After moving to another page, scroll to its #section if the link had one.
  useEffect(() => {
    setOpenSection(null);
    if (window.location.hash) scrollToHash(window.location.hash);
  }, [location]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenSection(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const open = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setOpenSection(label);
  };
  const close = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenSection(null), 150);
  };
  const followMobile = (href: string) => {
    setMenuOpen(false);
    setMobileSection(null);
    follow(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#2a2a33] bg-[#0b0b0f]">
      <nav className="container flex h-[72px] items-center justify-between" aria-label="Main navigation">
        <Logo variant="dark-background" size="lg" />

        <div className="hidden items-center gap-6 xl:flex">
          {navSections.map((section) => (
            <DesktopSection
              key={section.label}
              section={section}
              open={openSection === section.label}
              onOpen={() => open(section.label)}
              onClose={close}
              onFollow={follow}
              location={location}
            />
          ))}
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
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {menuOpen && (
        <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-[#2a2a33] bg-[#111118] px-5 py-4 xl:hidden">
          <div className="mx-auto flex max-w-3xl flex-col gap-1">
            {navSections.map((section) =>
              section.groups.length === 0 ? (
                <MenuLink
                  key={section.label}
                  href={section.href}
                  label={section.label}
                  onFollow={followMobile}
                  className={`block rounded-lg px-3 py-3 font-semibold ${isActive(section, location) ? "bg-[#22222b] text-[#9BB63B]" : "text-[#f5f5f7]"}`}
                />
              ) : (
                <div key={section.label}>
                  <button
                    type="button"
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left font-semibold ${isActive(section, location) ? "text-[#9BB63B]" : "text-[#f5f5f7]"}`}
                    aria-expanded={mobileSection === section.label}
                    onClick={() => setMobileSection((current) => (current === section.label ? null : section.label))}
                  >
                    {section.label}
                    <ChevronDown size={18} className={`transition-transform ${mobileSection === section.label ? "rotate-180" : ""}`} />
                  </button>
                  {mobileSection === section.label && (
                    <div className="mb-2 ml-3 border-l border-[#2a2a33] pl-3">
                      <MenuLink href={section.href} label={`All of ${section.label}`} onFollow={followMobile} className="block px-2 py-2 text-sm font-semibold text-[#9BB63B]" />
                      {section.groups.map((group) => (
                        <div key={group.heading} className="mt-2">
                          <p className="px-2 pb-1 font-command text-[11px] uppercase tracking-[0.2em] text-[#859D30]">{group.heading}</p>
                          {group.links.map((link) => (
                            <MenuLink key={link.label} href={link.href} label={link.label} onFollow={followMobile} className="block rounded-md px-2 py-2 text-sm text-slate-300 hover:text-white" />
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ),
            )}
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
