import { Icon } from "../Icon";

interface Props {
  draftText: string;
  setDraftText: (v: string) => void;
  keyword: string;
  onScore: () => void;
  onLoadSample: () => void;
}

/**
 * Empty state of the score page — a paste area with sample-draft shortcut.
 * Mirrors KeywordHero's hero / featurettes layout so the two steps feel
 * like one product, not two.
 */
export function PasteArea({
  draftText,
  setDraftText,
  keyword,
  onScore,
  onLoadSample,
}: Props) {
  const wordCount = draftText.trim()
    ? draftText.trim().split(/\s+/).length
    : 0;

  return (
    <div className="px-8 pt-14 pb-10 flex flex-col items-center text-center">
      <div
        className="inline-flex items-center gap-2 font-mono text-[11px] text-muted
                   uppercase tracking-wider whitespace-nowrap mb-5.5
                   before:content-[''] before:w-5 before:h-px before:bg-line-strong
                   after:content-[''] after:w-5 after:h-px after:bg-line-strong"
      >
        step 02 — score your draft
      </div>

      <h1
        className="m-0 mb-3.5 max-w-[720px] text-ink text-balance
                   text-[clamp(36px,4.4vw,52px)] font-semibold tracking-tight3
                   leading-[1.04]"
      >
        Paste your draft
      </h1>
      <p className="m-0 mb-8 max-w-[560px] text-base text-muted leading-relaxed">
        Plain text or markdown. Ranklens compares it against the SERP for{" "}
        <span className="text-ink">"{keyword}"</span> and shows what's missing,
        what's strong, and what to trim.
      </p>

      <div
        className="w-full max-w-[820px] bg-surface-2 border border-line rounded-[10px]
                   transition-colors text-left
                   focus-within:border-accent
                   focus-within:[box-shadow:0_0_0_4px_color-mix(in_oklab,var(--accent)_18%,transparent)]"
      >
        <textarea
          value={draftText}
          onChange={(e) => setDraftText(e.target.value)}
          placeholder={"# Your title\n\n## Why X matters\n\nDrop your draft here…"}
          spellCheck={false}
          autoFocus
          className="rl-scroll block w-full h-[380px] px-5 py-4 bg-transparent border-0 outline-none
                     font-mono text-[13.5px] text-ink-2 placeholder:text-muted-2 resize-none leading-[1.55]"
        />
        <div
          className="grid items-center gap-2.5 border-t border-line px-3 py-2
                     font-mono text-[11.5px]"
          style={{ gridTemplateColumns: "1fr auto" }}
        >
          <div className="flex items-center gap-3 text-muted min-w-0">
            <button
              type="button"
              onClick={onLoadSample}
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded
                         bg-transparent border-0 cursor-pointer text-accent
                         hover:bg-accent-tint/40"
            >
              <Icon name="doc" size={11} />
              Use sample draft
            </button>
            <span className="text-muted-2">·</span>
            <span className="tabular-nums">
              {wordCount.toLocaleString()} words
            </span>
            <span className="text-muted-2">·</span>
            <span className="tabular-nums">
              {draftText.length.toLocaleString()} chars
            </span>
          </div>
          <button
            type="button"
            onClick={onScore}
            disabled={!draftText.trim()}
            className="inline-flex items-center gap-2 px-4 h-9 rounded-md
                       bg-accent text-white text-[12.5px] font-medium border-0
                       cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed
                       hover:brightness-110 transition"
          >
            Score draft
            <Icon name="arrow-right" size={12} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 w-full max-w-[920px] mt-14 border-t border-line">
        <Hint
          n="01 / Compare"
          t="Scored against the SERP"
          b="Coverage, structure, balance, readability — all relative to the top 10."
        />
        <Hint
          n="02 / Surface gaps"
          t="See what's missing"
          b="Sections common in ranking pages but absent from your draft."
        />
        <Hint
          n="03 / Stay in control"
          t="No rewrites, just signal"
          b="Highlights and suggestions only — you decide what changes."
          last
        />
      </div>
    </div>
  );
}

function Hint({
  n,
  t,
  b,
  last,
}: {
  n: string;
  t: string;
  b: string;
  last?: boolean;
}) {
  return (
    <div className={`py-5.5 px-7 text-left ${last ? "" : "border-r border-line"}`}>
      <div className="font-mono text-[11px] text-accent tracking-wider mb-2.5">
        {n}
      </div>
      <div className="text-[14px] font-medium text-ink mb-1 tracking-tight">
        {t}
      </div>
      <div className="text-[12.5px] text-muted leading-relaxed">{b}</div>
    </div>
  );
}
