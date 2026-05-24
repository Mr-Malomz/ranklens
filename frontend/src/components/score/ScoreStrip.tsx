import type { Scores, ScoreBar as ScoreBarType } from "../../lib/types";

/**
 * Wide score strip across the top of the score page: overall on the left,
 * a 4-up grid of category bars on the right. Each bar shows the observed
 * SERP range, the median, and the user's score as a vertical tick.
 */
export function ScoreStrip({ scores }: { scores: Scores }) {
  return (
    <div className="grid border-b border-line"
         style={{ gridTemplateColumns: "280px 1fr" }}>
      <div className="px-7 py-5.5 border-r border-line bg-surface
                      flex flex-col justify-center">
        <div className="font-mono text-[10px] uppercase tracking-widest text-muted mb-1.5">
          overall score
        </div>
        <div className="flex items-baseline gap-2 tabular-nums">
          <span className="text-[58px] font-semibold tracking-tight3 leading-none text-ink">
            {scores.overall}
          </span>
          <small className="font-mono text-[13px] text-muted font-normal">/100</small>
        </div>
        <div className="mt-1.5 text-[13px] text-accent flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          {scores.grade}
        </div>
      </div>
      <div className="px-6 py-4.5 grid grid-cols-4 gap-5.5">
        {scores.bars.map((b) => <ScoreBar key={b.key} b={b} />)}
      </div>
    </div>
  );
}

function ScoreBar({ b }: { b: ScoreBarType }) {
  const [oMin, oMax] = b.observed;
  return (
    <div className="flex flex-col">
      <div className="text-[12.5px] font-medium text-ink mb-0.5">{b.name}</div>
      <div className="font-mono text-[10.5px] text-muted mb-2.5">{b.help}</div>

      <div className="rl-score-track" data-status={b.status}>
        <div className="observed" style={{ left: `${oMin}%`, width: `${oMax - oMin}%` }} />
        <div className="median"   style={{ left: `${b.median}%` }} />
        <div className="you"      style={{ left: `${b.value}%` }} />
      </div>

      <div className="flex justify-between mt-2 gap-2 font-mono text-[10.5px] text-muted-2 whitespace-nowrap">
        <span>0</span>
        <span><b className="text-ink-2 font-medium">{b.value}</b> · {b.valueLabel}</span>
        <span>100</span>
      </div>
    </div>
  );
}
