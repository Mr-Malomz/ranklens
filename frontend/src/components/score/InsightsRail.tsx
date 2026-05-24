import type {
  MissingSection,
  ReadabilityDetail,
  ReadabilityMetric,
  Suggestion,
} from "../../lib/types";

interface Props {
  missingSections: MissingSection[];
  suggestions: Suggestion[];
  readability: ReadabilityDetail;
}

/**
 * Right-hand rail on the score page. Sections list (matched / weak / missing)
 * → suggestions → readability breakdown → debug trace.
 */
export function InsightsRail({ missingSections, suggestions, readability }: Props) {
  return (
    <aside className="bg-surface flex flex-col overflow-y-auto min-h-0 rl-scroll">
      <RailSection title="Sections" count={missingSections.length}>
        <div className="flex flex-col gap-px">
          {missingSections.map((s, i) => (
            <SectionRow key={i} section={s} />
          ))}
        </div>
      </RailSection>

      <RailSection title="Suggestions" count={suggestions.length}>
        <div className="flex flex-col gap-2">
          {suggestions.map((s, i) => (
            <SuggestionCard key={i} suggestion={s} />
          ))}
        </div>
      </RailSection>

      <RailSection title="Readability" count="3 metrics">
        <div className="flex flex-col gap-4">
          <MetricRow m={readability.paragraphLength} />
          <MetricRow m={readability.sentenceLength} />
          <MetricRow m={readability.headingRhythm} />
        </div>
      </RailSection>

      <RailSection title="Trace" count="debug" last>
        <pre className="m-0 font-mono text-[11px] text-muted leading-relaxed
                        p-2.5 bg-surface-2 border border-line rounded
                        overflow-auto">
{`coverage: 16/22 terms (.73)
structure: 5/8 sections (.62)
balance: in-range for 18/20
readability: 16.4 wpm`}
        </pre>
      </RailSection>
    </aside>
  );
}

/* ─── Helpers ────────────────────────────────────────────────────────── */

interface RailSectionProps {
  title: string;
  count: number | string;
  children: React.ReactNode;
  last?: boolean;
}

function RailSection({ title, count, children, last }: RailSectionProps) {
  return (
    <div className={`px-5.5 py-4.5 ${last ? "" : "border-b border-line"}`}>
      <h4 className="m-0 mb-3 font-mono text-[10px] uppercase tracking-widest
                     text-muted font-semibold flex items-center justify-between">
        {title}
        <span className="text-[11px] text-ink-2 bg-surface-2 px-1.5 py-0.5 rounded">
          {count}
        </span>
      </h4>
      {children}
    </div>
  );
}

function SectionRow({ section }: { section: MissingSection }) {
  const tone =
    section.kind === "miss" ? "bg-accent-tint text-accent" :
    section.kind === "weak" ? "bg-warn-tint text-warn" :
                              "bg-good-tint text-good";
  const nameTone =
    section.kind === "miss" ? "text-muted" : "text-ink-2";
  const glyph =
    section.kind === "miss" ? "+" :
    section.kind === "weak" ? "~" : "✓";

  return (
    <div className="grid items-center gap-2.5 py-1.5 px-2 rounded hover:bg-surface-2"
         style={{ gridTemplateColumns: "16px 1fr auto" }}>
      <span className={`w-3.5 h-3.5 rounded text-[10px] font-mono font-semibold
                       inline-flex items-center justify-center ${tone}`}>
        {glyph}
      </span>
      <span className={`text-[12.5px] ${nameTone}`}>{section.name}</span>
      <span className="font-mono text-[10.5px] text-muted-2">
        {section.freq.replace(" results", "")}
      </span>
    </div>
  );
}

function SuggestionCard({ suggestion: s }: { suggestion: Suggestion }) {
  const tone =
    s.kind === "add"  ? "bg-accent" :
    s.kind === "trim" ? "bg-warn"  :
                        "bg-good";
  const glyph = s.kind === "add" ? "+" : s.kind === "trim" ? "−" : "✓";

  return (
    <div className="grid gap-2.5 p-2.5 bg-surface-2 border border-line rounded"
         style={{ gridTemplateColumns: "18px 1fr" }}>
      <span className={`w-4.5 h-4.5 rounded text-white font-mono text-[11px] font-semibold
                        inline-flex items-center justify-center ${tone}`}>
        {glyph}
      </span>
      <div>
        <h5 className="m-0 mb-0.5 text-[12.5px] font-medium text-ink tracking-tight">
          {s.title}
        </h5>
        <p className="m-0 text-[12px] text-muted leading-relaxed">{s.body}</p>
        <div className="mt-1 font-mono text-[10.5px] text-muted-2">{s.why}</div>
      </div>
    </div>
  );
}

/**
 * One readability metric — name + value, then a mini observed-range bar
 * with the user's mark, and a footer line for median + status note. Uses
 * the same rl-score-track visual as the ScoreStrip so the language matches.
 */
function MetricRow({ m }: { m: ReadabilityMetric }) {
  const [oMin, oMax] = m.observed;
  // Pad the visual scale so the observed range doesn't kiss the edges.
  const range = Math.max(oMax - oMin, 1);
  const padding = range * 0.4;
  const scaleMin = oMin - padding;
  const scaleMax = oMax + padding;
  const span = scaleMax - scaleMin;
  const pct = (v: number) =>
    Math.max(0, Math.min(100, ((v - scaleMin) / span) * 100));

  const noteTone =
    m.status === "good"
      ? "text-good"
      : m.status === "under"
      ? "text-warn"
      : "text-accent";

  return (
    <div className="flex flex-col">
      <div className="flex items-baseline justify-between mb-1.5">
        <span className="text-[12.5px] text-ink-2">{m.label}</span>
        <span className="font-mono text-[11.5px] text-ink tabular-nums">
          {m.value}{" "}
          <span className="text-muted-2">{m.unit}</span>
        </span>
      </div>
      <div className="rl-score-track h-[14px]" data-status={m.status}>
        <div
          className="observed"
          style={{
            left: `${pct(oMin)}%`,
            width: `${pct(oMax) - pct(oMin)}%`,
          }}
        />
        <div className="median" style={{ left: `${pct(m.median)}%` }} />
        <div className="you" style={{ left: `${pct(m.value)}%` }} />
      </div>
      <div className="flex justify-between mt-1.5 font-mono text-[10.5px]">
        <span className="text-muted-2">median {m.medianLabel}</span>
        <span className={noteTone}>{m.note}</span>
      </div>
    </div>
  );
}
