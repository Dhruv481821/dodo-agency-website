import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/Icon";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  /** Opens in a new tab with safe rel attributes (use for WhatsApp, mailto is fine without). */
  external?: boolean;
  /** Leading icon. */
  icon?: IconName;
  /** Show the trailing arrow (default true). */
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
}

/** One link-styled-as-button used for every call-to-action, so styling stays consistent. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  icon,
  arrow = true,
  className = "",
  onClick,
}: ButtonLinkProps) {
  const classes = `btn ${variant === "primary" ? "btn-primary" : "btn-ghost"} ${className}`.trim();
  const content = (
    <>
      {icon ? <Icon name={icon} className="h-[1.15rem] w-[1.15rem]" /> : null}
      {children}
      {arrow ? <Icon name="arrow" className="h-4 w-4" /> : null}
    </>
  );
  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} onClick={onClick}>
      {content}
    </Link>
  );
}
