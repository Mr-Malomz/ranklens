import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { MOCK } from "../lib/mock";
import { DEFAULT_REGION } from "../lib/regions";
import { KeywordHero } from "../components/keyword/KeywordHero";
import { KeywordLoading } from "../components/keyword/KeywordLoading";
import { KeywordResults } from "../components/keyword/KeywordResults";

export const Route = createFileRoute("/keyword")({
  component: KeywordPage,
});

type Phase = "idle" | "loading" | "done";

/**
 * Step 01 — keyword & SERP analysis.
 *
 * Owns the keyword input state and the three phases (idle → loading → results).
 * In production the "loading" phase will be driven by an async API call; here
 * it's faked with a step counter so the UX still feels right.
 */
function KeywordPage() {
  const [keyword, setKeyword] = useState("");
  const [region, setRegion] = useState(DEFAULT_REGION);
  const [phase, setPhase] = useState<Phase>("idle");
  const [stepN, setStepN] = useState(0);
  const navigate = useNavigate();

  const examples = [
    "how to optimize postgres queries",
    "best static site generators 2026",
    "rust async runtime explained",
    "self-hosting analytics",
  ];

  const startAnalysis = (kw: string) => {
    if (!kw.trim()) return;
    setKeyword(kw);
    setPhase("loading");
    setStepN(0);
  };

  useEffect(() => {
    if (phase !== "loading") return;
    if (stepN >= 4) {
      const t = setTimeout(() => setPhase("done"), 320);
      return () => clearTimeout(t);
    }
    const delays = [550, 700, 650, 500];
    const t = setTimeout(() => setStepN((s) => s + 1), delays[stepN] ?? 600);
    return () => clearTimeout(t);
  }, [phase, stepN]);

  const goToScore = () => navigate({ to: "/score" });
  const restart = () => {
    setPhase("idle");
    setKeyword("");
  };

  if (phase === "idle") {
    return (
      <KeywordHero
        keyword={keyword}
        setKeyword={setKeyword}
        region={region}
        setRegion={setRegion}
        examples={examples}
        onAnalyze={() => startAnalysis(keyword || examples[0])}
        onPick={startAnalysis}
      />
    );
  }
  if (phase === "loading") {
    return <KeywordLoading keyword={keyword} step={stepN} />;
  }
  return (
    <KeywordResults
      data={{ ...MOCK, region }}
      keyword={keyword || MOCK.keyword}
      onContinue={goToScore}
      onRestart={restart}
    />
  );
}
