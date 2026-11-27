import Link from "next/link";
import type { ButtonLinkProps, ButtonVariant } from "@/types/ui";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-primary text-bg-main font-medium hover:bg-accent-primary/90 border border-accent-primary",
  secondary:
    "bg-bg-secondary text-text-main font-medium border border-border-subtle hover:border-accent-primary/60 hover:text-accent-primary",
  ghost:
    "bg-transparent text-text-muted font-medium border border-transparent hover:text-text-main hover:border-border-subtle",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
  download = false,
}: ButtonLinkProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary";

  const combined = `${baseClasses} ${variantClasses[variant]} ${className}`.trim();

  if (external || download) {
    return (
      <a
        href={href}
        className={combined}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        download={download || undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={combined}>
      {children}
    </Link>
  );
}
