import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";

type GoogleSignInButtonProps = {
  className?: string;
  label?: string;
  onClick?: () => void;
  size?: "default" | "sm" | "lg";
  variant?: "default" | "outline" | "secondary" | "ghost";
};

export default function GoogleSignInButton({
  className,
  label = "Sign in",
  onClick,
  size = "default",
  variant = "outline",
}: GoogleSignInButtonProps) {
  const handleClick = () => {
    onClick?.();
    window.location.href = getLoginUrl();
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={handleClick}
    >
      {label}
    </Button>
  );
}
