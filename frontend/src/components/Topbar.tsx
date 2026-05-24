import { Link, useLocation } from "@tanstack/react-router";
import { type ReactNode } from "react";

interface TopbarProps {
  /** Optional crumb text rendered after the step pills. */
  crumbs?: ReactNode;
  /** Pills/buttons rendered flush-right. */
  right?: ReactNode;
}

/**
 * Sticky top bar with the lens brand mark, a two-step pipeline indicator,
 * optional breadcrumbs, and a flush-right slot. The step pills double as
 * router links — pass the route paths via tanstack-router's <Link>.
 */
export function Topbar({ crumbs, right }: TopbarProps) {
  const { pathname } = useLocation();
  const step: 1 | 2 = pathname.startsWith("/score") ? 2 : 1;

  return (
    <div
      className="
        sticky top-0 z-20 flex items-center gap-3.5
        px-7 py-3 border-b border-line
        backdrop-blur
      "
      style={{ background: "color-mix(in oklab, var(--bg) 92%, transparent)" }}
    >
      <Link
        to="/"
        className="inline-flex items-center gap-2.5 font-semibold text-[15px]
                   tracking-tightish text-ink whitespace-nowrap no-underline"
      >
        <span className="rl-brand-mark" aria-hidden="true" />
        Ranklens
        <small
          className="font-mono text-[10px] font-medium text-muted ml-0.5
                     px-1.5 py-0.5 rounded bg-surface-2 border border-line
                     uppercase tracking-wider"
        >
          beta
        </small>
      </Link>

      <div className="inline-flex items-center gap-1.5 pl-4 ml-2 border-l border-line">
        <StepPill to="/" n={step > 1 ? "✓" : "1"} label="Analyze keyword"
                  state={step === 1 ? "on" : "done"} />
        <span className="w-3.5 h-px bg-line-strong mx-0.5" />
        <StepPill
          to="/score"
          n="2"
          label="Score draft"
          state={step === 2 ? "on" : "off"}
          disabled={step === 1}
        />
      </div>

      {crumbs ? (
        <div
          className="ml-4 flex items-center gap-2 font-mono text-[11.5px] text-muted-2
                     min-w-0 overflow-hidden whitespace-nowrap"
        >
          <span className="opacity-60">·</span>
          {crumbs}
        </div>
      ) : null}

      <div className="flex-1" />

      {right}
    </div>
  );
}

type PillState = "on" | "off" | "done";
interface StepPillProps {
  to: string;
  n: string;
  label: string;
  state: PillState;
  disabled?: boolean;
}

function StepPill({ to, n, label, state, disabled }: StepPillProps) {
  const base =
    "inline-flex items-center gap-2 px-2.5 py-1 rounded-md " +
    "text-[12.5px] whitespace-nowrap transition-colors";
  const cls =
    state === "on"
      ? `${base} bg-surface-3 text-ink`
      : state === "done"
      ? `${base} text-ink-2 hover:bg-surface-2`
      : `${base} text-muted hover:bg-surface-2 hover:text-ink-2`;

  const nBg =
    state === "on"     ? "bg-ink text-bg border-ink" :
    state === "done"   ? "bg-accent text-white border-accent" :
                         "bg-surface-2 text-muted-2 border-line";

  const inner = (
    <>
      <span
        className={`font-mono text-[10px] font-medium w-[17px] h-[17px] rounded
                    inline-flex items-center justify-center border ${nBg}`}
      >
        {n}
      </span>
      {label}
    </>
  );

  if (disabled) {
    return (
      <span className={`${cls} opacity-55 cursor-default`} aria-disabled="true">
        {inner}
      </span>
    );
  }
  return <Link to={to} className={cls}>{inner}</Link>;
}
