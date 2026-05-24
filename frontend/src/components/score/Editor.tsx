import { Fragment, type ReactNode } from "react";
import { Icon } from "../Icon";
import type { Draft, TermCategory } from "../../lib/types";

/** Which highlight overlay is shown over the draft. */
export type EditorView = "terms" | "sections" | "suggestions" | "off";

interface Props {
  draft: Draft;
  view: EditorView;
  setView: (v: EditorView) => void;
  termsMap: Map<string, TermCategory>;
}

/**
 * Draft editor pane. The draft body is a static read-only render of the
 * Draft model — paragraph strings carry {{term}} markup that's transformed
 * into <mark> spans colored by category.
 *
 * Promote this to a real editor (TipTap, ProseMirror, contenteditable…)
 * when you need editing — the view toggle and missing-section callouts
 * can stay as overlays.
 */
export function Editor({ draft, view, setView, termsMap }: Props) {
  return (
    <div className="border-r border-line flex flex-col min-w-0">
      <div className="flex items-center justify-between px-6 py-3
                      border-b border-line bg-surface">
        <div className="font-mono text-[11.5px] text-muted flex items-center gap-2">
          <Icon name="doc" size={12} />
          <b className="text-ink-2 font-medium">draft.md</b>
          <span className="text-muted-2">·</span>
          <span>{draft.wordCount.toLocaleString()} words</span>
          <span className="text-muted-2">·</span>
          <span>{draft.lastEdited}</span>
        </div>
        <ViewToggle view={view} setView={setView} />
      </div>

      <div className="px-14 py-7 pb-14 text-[15px] leading-[1.7] text-ink-2 overflow-y-auto rl-scroll">
        <h1 className="m-0 mb-1.5 text-[28px] font-semibold leading-tight
                       tracking-tight2 text-ink">
          {draft.title}
        </h1>
        <div className="text-muted font-mono text-[12.5px] mb-6.5"># a practical guide · target ~2,400 words</div>

        {draft.sections.map((s, i) => (
          <Fragment key={i}>
            {(view === "sections" || view === "suggestions") && i === 4 && (
              <>
                <Missing
                  freq="6 of 10 results"
                  title="Tune the planner: statistics & VACUUM"
                  body="Stale planner statistics cause bad query plans."
                />
                <Missing
                  freq="6 of 10 results"
                  title="Find slow queries with pg_stat_statements"
                  body="Readers want a concrete way to find slow queries in production."
                />
              </>
            )}

            <h2 className="mt-8 mb-2 text-[17px] font-semibold tracking-tightish text-ink">
              {s.h2}
              {view === "sections" && (
                <span
                  className={`inline-block font-mono text-[10px] font-medium align-middle
                              px-1.5 py-0.5 rounded ml-2.5 -translate-y-px
                              ${s.match
                                ? "bg-good-tint text-good"
                                : "bg-surface-2 text-muted border border-line"}`}
                >
                  {s.match ? "in serp" : "not in serp"}
                </span>
              )}
            </h2>
            {s.body.map((p, j) => (
              <p key={j} className="my-0 mb-3">{renderParagraph(p, termsMap, view)}</p>
            ))}
          </Fragment>
        ))}

        <h2 className="mt-8 mb-2 text-[17px] font-semibold tracking-tightish text-ink">
          Wrapping up
        </h2>
        <p className="my-0 mb-3">
          Most Postgres performance problems boil down to{" "}
          {view !== "off" ? <mark className="rl-mark" data-cat="1">EXPLAIN ANALYZE</mark> : "EXPLAIN ANALYZE"},
          a missing {view !== "off" ? <mark className="rl-mark" data-cat="1">index</mark> : "index"},
          or a poorly shaped query. Nail those three and 80% of slow queries fall away.
        </p>
      </div>
    </div>
  );
}

/* ─── Subcomponents ──────────────────────────────────────────────────── */

function ViewToggle({ view, setView }: { view: EditorView; setView: (v: EditorView) => void }) {
  const VIEWS: EditorView[] = ["terms", "sections", "suggestions", "off"];
  return (
    <div className="inline-flex gap-px bg-surface-2 border border-line rounded-md p-0.5">
      {VIEWS.map((v) => (
        <button
          key={v}
          onClick={() => setView(v)}
          className={`bg-transparent border-0 font-sans text-[11.5px] px-2.5 py-1
                      rounded cursor-pointer transition-colors
                      ${view === v ? "bg-surface-3 text-ink" : "text-muted hover:text-ink-2"}`}
        >
          {v}
        </button>
      ))}
    </div>
  );
}

function Missing({ freq, title, body }: { freq: string; title: string; body: string }) {
  return (
    <div className="rl-missing">
      <div className="rl-missing-label">missing · in {freq}</div>
      <div className="font-sans text-ink font-medium mb-0.5">{title}</div>
      {body}
    </div>
  );
}

/** Transform a paragraph string with {{term}} markup into JSX nodes. */
function renderParagraph(
  text: string,
  termsMap: Map<string, TermCategory>,
  view: EditorView,
): ReactNode[] {
  if (view === "off") {
    return [text.replace(/\{\{(.+?)\}\}/g, "$1")];
  }
  const parts: ReactNode[] = [];
  const re = /\{\{(.+?)\}\}/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const word = match[1];
    const cat = termsMap.get(word.toLowerCase()) ?? 1;
    parts.push(<mark key={key++} className="rl-mark" data-cat={cat}>{word}</mark>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
