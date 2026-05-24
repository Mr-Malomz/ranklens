import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { MOCK, SAMPLE_DRAFT_TEXT } from "../lib/mock";
import { Topbar } from "../components/Topbar";
import { Pill, Button } from "../components/ui";
import { Icon } from "../components/Icon";
import { ScoreStrip } from "../components/score/ScoreStrip";
import { Editor, type EditorView } from "../components/score/Editor";
import { InsightsRail } from "../components/score/InsightsRail";
import { PasteArea } from "../components/score/PasteArea";
import { ScoreLoading } from "../components/score/ScoreLoading";
import type { TermCategory } from "../lib/types";

export const Route = createFileRoute("/score")({
  component: ScorePage,
});

type Phase = "empty" | "scoring" | "done";

/**
 * Step 02 — content scoring.
 *
 * Three phases:
 *   empty   → paste area, no score yet
 *   scoring → fake-timed pipeline indicator
 *   done    → score strip + editor + insights rail
 *
 * When the API lands the "scoring" phase will be driven by a real request
 * instead of a step counter, and `MOCK` here becomes the parsed response.
 */
function ScorePage() {
  const m = MOCK;
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>("empty");
  const [draftText, setDraftText] = useState("");
  const [stepN, setStepN] = useState(0);
  const [view, setView] = useState<EditorView>("terms");

  // Memo because Editor re-renders every keystroke during real editing.
  const termsMap = useMemo(() => {
    const map = new Map<string, TermCategory>();
    m.terms.forEach((t) => map.set(t.word.toLowerCase(), t.cat));
    return map;
  }, [m.terms]);

  const startScoring = () => {
    if (!draftText.trim()) return;
    setPhase("scoring");
    setStepN(0);
  };

  useEffect(() => {
    if (phase !== "scoring") return;
    if (stepN >= 4) {
      const t = setTimeout(() => setPhase("done"), 300);
      return () => clearTimeout(t);
    }
    const delays = [500, 650, 600, 500];
    const t = setTimeout(() => setStepN((s) => s + 1), delays[stepN] ?? 550);
    return () => clearTimeout(t);
  }, [phase, stepN]);

  if (phase === "empty") {
    return (
      <>
        <Topbar
          crumbs={
            <>
              <span>draft</span>
              <span className="opacity-60">/</span>
              <span className="text-muted">not scored yet</span>
            </>
          }
          right={
            <>
              <Pill ghost noDot>vs "{m.keyword}"</Pill>
              <Button onClick={() => navigate({ to: "/keyword" })}>
                <Icon name="arrow-left" size={12} /> Keyword
              </Button>
            </>
          }
        />
        <PasteArea
          draftText={draftText}
          setDraftText={setDraftText}
          keyword={m.keyword}
          onScore={startScoring}
          onLoadSample={() => setDraftText(SAMPLE_DRAFT_TEXT)}
        />
      </>
    );
  }

  if (phase === "scoring") {
    return (
      <>
        <Topbar
          crumbs={
            <>
              scoring against <span className="text-ink">"{m.keyword}"</span>
            </>
          }
          right={<Pill dotColor="accent">running</Pill>}
        />
        <ScoreLoading step={stepN} />
      </>
    );
  }

  return (
    <>
      <Topbar
        crumbs={
          <>
            <span>draft</span>
            <span className="opacity-60">/</span>
            <span className="text-ink truncate">{m.draft.title.toLowerCase()}</span>
          </>
        }
        right={
          <>
            <Pill>scored · vs "{m.keyword}"</Pill>
            <Button onClick={() => navigate({ to: "/keyword" })}>
              <Icon name="arrow-left" size={12} /> Keyword
            </Button>
            <Button
              onClick={() => {
                setPhase("empty");
                setDraftText("");
              }}
            >
              <Icon name="refresh" size={12} /> Re-analyze
            </Button>
          </>
        }
      />

      <ScoreStrip scores={m.scores} />

      <div className="grid min-h-0" style={{ gridTemplateColumns: "1fr 380px" }}>
        <Editor
          draft={m.draft}
          view={view}
          setView={setView}
          termsMap={termsMap}
        />
        <InsightsRail
          missingSections={m.missingSections}
          suggestions={m.suggestions}
          readability={m.readabilityDetail}
        />
      </div>
    </>
  );
}
