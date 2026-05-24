interface Props {
  /** 0..3 — which scoring step is currently running. */
  step: number;
}

const STEPS = [
  { label: "parse markdown · headings + paragraphs", detail: "remark" },
  { label: "extract terms (tf-idf, n=1..3)", detail: "scikit-learn" },
  { label: "diff against SERP outline", detail: "alignment" },
  { label: "compute scores + suggestions", detail: "done" },
] as const;

/** Loading state shown while a draft is being scored. */
export function ScoreLoading({ step }: Props) {
  return (
    <div
      className="max-w-[720px] mx-auto mt-8 bg-surface border border-line
                 rounded-[10px] px-6 py-5 flex flex-col gap-2.5"
    >
      {STEPS.map((s, i) => {
        const state = i < step ? "done" : i === step ? "active" : "pending";
        return (
          <div
            key={s.label}
            className={`grid items-center gap-2.5 font-mono text-[12.5px] text-ink-2
                        ${state === "pending" ? "opacity-35" : ""}`}
            style={{ gridTemplateColumns: "18px 1fr auto" }}
          >
            {state === "done" ? (
              <span className="rl-spinner-done" />
            ) : state === "active" ? (
              <span className="rl-spinner" />
            ) : (
              <span className="w-3 h-3 rounded-full border-2 border-line" />
            )}
            <span>{s.label}</span>
            <span className="text-muted">{s.detail}</span>
          </div>
        );
      })}
    </div>
  );
}
