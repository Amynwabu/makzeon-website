import { Link } from "wouter";

export type LogoVariant = "dark-background" | "light-background";

export default function Logo({
  variant,
  href = "/",
  size = "md",
  className = "",
}: {
  variant: LogoVariant;
  href?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const content = (
    <span
      className={`brand-logo brand-logo--${variant} brand-logo--${size} ${className}`.trim()}
    >
      {/* The "M" icon is used only as the favicon; the site shows the wordmark. */}
      <span className="brand-logo__wordmark">MAKZEON</span>
    </span>
  );

  return href ? (
    <Link
      href={href}
      className="brand-logo__link"
      aria-label="MAKZEON home"
    >
      {content}
    </Link>
  ) : (
    content
  );
}
