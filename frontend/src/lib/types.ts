export interface Region {
  code: string;
  flag: string;
  label: string;
}

export interface SerpResult {
  domain: string;
  title: string;
  /** Word count of the page's main content. */
  words: number;
}

export interface Intent {
  primary: string;
  secondary: string;
  explanation: string;
  tags: string[];
}

export interface WordCountRange {
  min: number;
  max: number;
  median: number;
}

export interface OutlineItem {
  level: "H1" | "H2" | "H3";
  text: string;
  /** 0..1 — fraction of SERP results that include this heading. */
  coverage: number;
  /** Human-readable frequency, e.g. "9 of 10". */
  freq: string;
}

/**
 * Term category drives the highlight color in the editor.
 *   1 = core technical term (accent)
 *   2 = supporting concept   (good)
 *   3 = use sparingly        (warn)
 */
export type TermCategory = 1 | 2 | 3;

export interface Term {
  word: string;
  cat: TermCategory;
  freq: number;
  observed: [number, number];
}

export interface ReaderQuestion {
  q: string;
  src: string;
}

export interface DraftSection {
  h2: string;
  match: boolean;
  body: string[];
}

export interface Draft {
  title: string;
  wordCount: number;
  sections: DraftSection[];
}

export type ScoreStatus = "good" | "under" | "over";

export interface ScoreBar {
  key: string;
  name: string;
  help: string;
  value: number;
  observed: [number, number];
  median: number;
  status: ScoreStatus;
  valueLabel: string;
}

export interface Scores {
  overall: number;
  grade: string;
  bars: ScoreBar[];
}

export type SectionKind = "miss" | "weak" | "ok";

export interface MissingSection {
  kind: SectionKind;
  name: string;
  freq: string;
}

export type SuggestionKind = "add" | "trim" | "good";

export interface Suggestion {
  kind: SuggestionKind;
  title: string;
  body: string;
  why: string;
}

export interface KeywordAnalysis {
  keyword: string;
  region: Region;
  fetchedSeconds: number;
  resultsAnalyzed: number;
  serpResults: SerpResult[];
  intent: Intent;
  wordCount: WordCountRange;
  outline: OutlineItem[];
  terms: Term[];
  questions: ReaderQuestion[];
}

/**
 * Per-metric breakdown that backs the rolled-up Readability score.
 * Values are in whatever unit the metric uses; `observed` / `median` are in
 * the same unit and drive the rl-score-track visualization in the rail.
 */
export interface ReadabilityMetric {
  label: string;
  value: number;
  unit: string;
  medianLabel: string;
  observed: [number, number];
  median: number;
  status: ScoreStatus;
  note: string;
}

export interface ReadabilityDetail {
  paragraphLength: ReadabilityMetric;
  sentenceLength: ReadabilityMetric;
  headingRhythm: ReadabilityMetric;
}

export interface DraftScore {
  draft: Draft;
  scores: Scores;
  missingSections: MissingSection[];
  suggestions: Suggestion[];
  readabilityDetail: ReadabilityDetail;
}

export interface RanklensData extends KeywordAnalysis, DraftScore {}
