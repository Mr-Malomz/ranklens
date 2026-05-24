import { Topbar } from "../Topbar";
import { Pill } from "../ui";

interface Props {
  keyword: string;
  /** 0..4 — which loading step is currently running. */
  step: number;
}

const STEPS = [
  { label: "GET serpapi.com/search",              detail: "200ms" },
  { label: "scrape main content × 10",            detail: "readability-lxml" },
  { label: "extract terms (tf-idf, n=1..3)",      detail: "scikit-learn" },
  { label: "cluster headings",                    detail: "agglomerative" },
  { label: "build outline + intent",              detail: "done" },
] as const;

/** Loading state shown while the SERP analysis runs. */
export function KeywordLoading({ keyword, step }: Props) {
  return (
    <>
      <Topbar
        crumbs={<>analyzing <span className="text-ink">"{keyword}"</span></>}
        right={<Pill dotColor="accent">running</Pill>}
      />

      <div className="max-w-[720px] mx-auto mt-8 bg-surface border border-line
                      rounded-[10px] px-6 py-5 flex flex-col gap-2.5">
        {STEPS.map((s, i) => {
          const state = i < step ? "done" : i === step ? "active" : "pending";
          return (
            <div
              key={s.label}
              className={`grid items-center gap-2.5 font-mono text-[12.5px] text-ink-2
                          ${state === "pending" ? "opacity-35" : ""}`}
              style={{ gridTemplateColumns: "18px 1fr auto" }}
            >
              {state === "done"
                ? <span className="rl-spinner-done" />
                : state === "active"
                ? <span className="rl-spinner" />
                : <span className="w-3 h-3 rounded-full border-2 border-line" />}
              <span>{s.label}</span>
              <span className="text-muted">{s.detail}</span>
            </div>
          );
        })}
      </div>
    </>
  );
}
