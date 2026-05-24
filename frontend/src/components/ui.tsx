import type { ReactNode } from "react";

interface PillProps {
  children: ReactNode;
  /** Hide the leading dot — use this for "neutral" pills like quota. */
  noDot?: boolean;
  /** Color of the leading dot. Defaults to good (green). */
  dotColor?: "good" | "accent";
  /** Render with no background / border (used as plain metadata). */
  ghost?: boolean;
  className?: string;
}

/**
 * Small status pill seen in the topbar and result headers.
 * Uses the same shape across the app for visual consistency.
 */
export function Pill({ children, noDot, dotColor = "good", ghost, className = "" }: PillProps) {
  const bg = ghost
    ? "bg-transparent border-transparent text-muted-2"
    : "bg-surface-2 border-line text-ink-2";
  const dot = dotColor === "accent" ? "bg-accent" : "bg-good";
  return (
    <span
      className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full
                  border font-mono text-[11px] whitespace-nowrap
                  max-w-[360px] overflow-hidden text-ellipsis
                  ${bg} ${className}`}
    >
      {!noDot ? <span className={`w-1.5 h-1.5 rounded-full ${dot} shrink-0`} /> : null}
      {children}
    </span>
  );
}

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "default" | "primary";
  className?: string;
  type?: "button" | "submit";
}

export function Button({ children, onClick, variant = "default", className = "", type = "button" }: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-accent text-white border-accent hover:brightness-110"
      : "bg-surface text-ink-2 border-line hover:border-line-strong hover:text-ink";
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 text-[12.5px]
                  px-3 py-1.5 rounded-md border cursor-pointer
                  transition-colors ${styles} ${className}`}
    >
      {children}
    </button>
  );
}
