// Mock data for the Ranklens UI.
// Modeled after a realistic SERP analysis for the keyword
// "how to optimize postgres queries".
//
// Swap this for a real API call once you have one — the export type is
// `RanklensData` from `./types`, so the components stay unchanged.

import type { RanklensData } from "./types";

export const MOCK: RanklensData = {
  keyword: "how to optimize postgres queries",
  region: { code: "US", flag: "🇺🇸", label: "United States" },
  fetchedSeconds: 2.4,
  resultsAnalyzed: 10,
  serpResults: [
    { domain: "crunchydata.com", title: "5 Ways to Make Your Postgres Queries Faster", words: 2840 },
    { domain: "postgresql.org", title: "Query Performance — Documentation", words: 3120 },
    { domain: "supabase.com", title: "Optimizing slow queries in Postgres", words: 2210 },
    { domain: "timescale.com", title: "A guide to PostgreSQL query optimization", words: 3680 },
    { domain: "pganalyze.com", title: "Postgres EXPLAIN demystified", words: 2960 },
    { domain: "percona.com", title: "Common Postgres query bottlenecks", words: 2410 },
    { domain: "neon.tech", title: "Indexes, plans, and N+1 queries", words: 1980 },
    { domain: "enterprisedb.com", title: "Tuning Postgres for production", words: 4220 },
    { domain: "digitalocean.com", title: "How to analyze slow Postgres queries", words: 2050 },
    { domain: "aws.amazon.com", title: "RDS Postgres performance best practices", words: 3340 },
  ],

  intent: {
    primary: "Informational",
    secondary: "How-to",
    explanation:
      "Searchers want step-by-step techniques and tooling. Top results are deep tutorials with code examples, not product pages or comparisons.",
    tags: ["how-to", "tutorial", "code-examples", "deep-dive"],
  },

  wordCount: { min: 1980, max: 4220, median: 2900 },

  outline: [
    { level: "H2", text: "Why Postgres queries get slow", coverage: 1.0, freq: "10 of 10" },
    { level: "H2", text: "Read query plans with EXPLAIN / EXPLAIN ANALYZE", coverage: 0.9, freq: "9 of 10" },
    { level: "H2", text: "Add the right indexes (B-tree, GIN, BRIN)", coverage: 0.9, freq: "9 of 10" },
    { level: "H2", text: "Rewrite slow joins and subqueries", coverage: 0.7, freq: "7 of 10" },
    { level: "H2", text: "Tune the planner: statistics & VACUUM", coverage: 0.6, freq: "6 of 10" },
    { level: "H2", text: "Find slow queries with pg_stat_statements", coverage: 0.6, freq: "6 of 10" },
    { level: "H2", text: "Avoid N+1 in your application code", coverage: 0.5, freq: "5 of 10" },
    { level: "H2", text: "Common mistakes and anti-patterns", coverage: 0.4, freq: "4 of 10" },
  ],

  terms: [
    { word: "EXPLAIN ANALYZE", cat: 1, freq: 18, observed: [12, 26] },
    { word: "index", cat: 1, freq: 24, observed: [16, 32] },
    { word: "query plan", cat: 1, freq: 11, observed: [6, 18] },
    { word: "sequential scan", cat: 1, freq: 8, observed: [4, 12] },
    { word: "B-tree", cat: 1, freq: 6, observed: [3, 10] },
    { word: "pg_stat_statements", cat: 1, freq: 5, observed: [2, 8] },
    { word: "VACUUM", cat: 1, freq: 5, observed: [2, 9] },
    { word: "statistics", cat: 2, freq: 7, observed: [4, 12] },
    { word: "partial index", cat: 2, freq: 4, observed: [2, 7] },
    { word: "join order", cat: 2, freq: 4, observed: [2, 6] },
    { word: "N+1", cat: 2, freq: 3, observed: [1, 6] },
    { word: "cardinality", cat: 2, freq: 3, observed: [1, 5] },
    { word: "buffer cache", cat: 2, freq: 3, observed: [1, 5] },
    { word: "work_mem", cat: 2, freq: 3, observed: [1, 6] },
    { word: "ANALYZE", cat: 1, freq: 6, observed: [3, 10] },
    { word: "CTE", cat: 2, freq: 3, observed: [1, 5] },
    { word: "GIN index", cat: 2, freq: 2, observed: [1, 4] },
    { word: "covering index", cat: 2, freq: 2, observed: [1, 4] },
    { word: "autovacuum", cat: 3, freq: 4, observed: [1, 5] },
    { word: "connection pool", cat: 3, freq: 3, observed: [1, 5] },
    { word: "JSONB", cat: 3, freq: 2, observed: [0, 4] },
  ],

  questions: [
    { q: "What does EXPLAIN ANALYZE actually tell me?", src: "8 of 10" },
    { q: "When should I add an index vs. rewrite the query?", src: "7 of 10" },
    { q: "How do I find which queries are slowest in production?", src: "7 of 10" },
    { q: "Why is my query slow even with an index?", src: "6 of 10" },
    { q: "What's the difference between EXPLAIN and EXPLAIN ANALYZE?", src: "5 of 10" },
    { q: "How does the Postgres planner decide between index scan and seq scan?", src: "5 of 10" },
  ],

  draft: {
    title: "Speeding up slow Postgres queries",
    wordCount: 1420,
    lastEdited: "edited 4 min ago",
    sections: [
      {
        h2: "Why your Postgres queries are slow",
        match: true,
        body: [
          "Most slow queries have a small handful of causes. Either Postgres is doing a {{sequential scan}} on a big table, the {{query plan}} it picked isn't great, or your application is firing dozens of queries when one would do.",
          "Before you change anything, run {{EXPLAIN ANALYZE}}. The output is dense, but it tells you exactly where time is going. Look at the topmost node — that's where most of the wall-clock time usually lives.",
        ],
      },
      {
        h2: "Reading a query plan",
        match: true,
        body: [
          "An {{EXPLAIN ANALYZE}} output has two important numbers: the planner's row estimate and the actual rows it saw. A big gap between those means the {{statistics}} are stale and the planner is picking a bad strategy.",
          "When the estimate is way off, run {{ANALYZE}} on the table. If the estimate is right but it still picks a {{sequential scan}}, the issue is either missing indexes or {{cardinality}} that genuinely doesn't justify an index scan.",
        ],
      },
      {
        h2: "Adding the right indexes",
        match: true,
        body: [
          "Most app-side performance work ends up being about indexes. A simple {{B-tree}} {{index}} on a column you filter or join on is the right starting point, but the wrong index hurts writes without helping reads.",
          "For very large tables with skewed access patterns, look into {{partial index}}es — they cover only the rows you actually query. They're often 10–100× smaller than a full index.",
        ],
      },
      {
        h2: "Rewriting joins and subqueries",
        match: true,
        body: [
          "Sometimes the problem isn't an {{index}} — it's the shape of the query. A subquery that pulls a million rows just to count them is going to be slow no matter how many indexes you add.",
          "Convert correlated subqueries into joins when you can. The planner is usually smarter about {{join order}} than it is about subquery flattening.",
        ],
      },
      {
        h2: "A note on connection pooling",
        match: false,
        body: [
          "If you're seeing latency spikes that don't correlate with query complexity, your {{connection pool}} might be the bottleneck rather than the queries themselves. PgBouncer in transaction mode is the usual fix.",
          "Pooling won't make a slow query faster, but it stops a thousand healthy queries from starving each other under load.",
        ],
      },
    ],
  },

  scores: {
    overall: 71,
    grade: "Solid foundation, two clear gaps",
    bars: [
      { key: "coverage",    name: "Coverage",    help: "important terms included",       value: 73, observed: [78, 96], median: 88, status: "under", valueLabel: "16 of 22 terms" },
      { key: "structure",   name: "Structure",   help: "alignment with common sections", value: 62, observed: [70, 95], median: 84, status: "under", valueLabel: "5 of 8 sections" },
      { key: "balance",     name: "Balance",     help: "term usage within observed range", value: 84, observed: [60, 90], median: 75, status: "good", valueLabel: "in range" },
      { key: "readability", name: "Readability", help: "paragraph + sentence length",    value: 78, observed: [65, 88], median: 76, status: "good", valueLabel: "16 wpm avg" },
    ],
  },

  missingSections: [
    { kind: "miss", name: "Tune the planner: statistics & VACUUM",   freq: "6 of 10 results" },
    { kind: "miss", name: "Find slow queries with pg_stat_statements", freq: "6 of 10 results" },
    { kind: "weak", name: "Avoid N+1 in your application code",       freq: "5 of 10 results" },
    { kind: "ok",   name: "Why Postgres queries get slow",            freq: "10 of 10 results" },
    { kind: "ok",   name: "Read query plans with EXPLAIN",            freq: "9 of 10 results" },
    { kind: "ok",   name: "Add the right indexes",                    freq: "9 of 10 results" },
  ],

  readabilityDetail: {
    paragraphLength: {
      label: "Paragraph length",
      value: 3.2,
      unit: "sentences",
      medianLabel: "3–5 sentences",
      observed: [2.5, 5.2],
      median: 3.8,
      status: "good",
      note: "in range",
    },
    sentenceLength: {
      label: "Sentence length",
      value: 16.4,
      unit: "words",
      medianLabel: "14–18 words",
      observed: [12, 19],
      median: 16,
      status: "good",
      note: "in range",
    },
    headingRhythm: {
      label: "Heading rhythm",
      value: 305,
      unit: "words / H2",
      medianLabel: "~250 words/H2",
      observed: [180, 320],
      median: 245,
      status: "under",
      note: "a touch sparse",
    },
  },

  suggestions: [
    {
      kind: "add",
      title: "Add a section on pg_stat_statements",
      body: "6 of 10 ranking pages walk through finding the slowest queries with pg_stat_statements. Your draft mentions slow queries abstractly but never shows readers how to identify them.",
      why: "structure · high impact",
    },
    {
      kind: "add",
      title: "Cover VACUUM and table statistics",
      body: "Stale statistics are a frequent cause of bad query plans, and 6 of 10 top results dedicate a section to it. You mention ANALYZE once — consider expanding.",
      why: "structure · high impact",
    },
    {
      kind: "trim",
      title: "Connection pooling sits outside SERP intent",
      body: "Only 1 of 10 top results discusses pooling, and only briefly. Consider moving this to a separate post or trimming to a one-line aside.",
      why: "balance · medium impact",
    },
    {
      kind: "add",
      title: "Reference pg_stat_statements, work_mem, autovacuum",
      body: "These appear in most ranking pages but not in your draft. They cue the reader (and Postgres) that you've covered the production-ops side of the topic.",
      why: "coverage · medium impact",
    },
    {
      kind: "good",
      title: "EXPLAIN ANALYZE coverage is right on average",
      body: "You reference it 4 times — the observed range is 3 to 8. No need to add more.",
      why: "balance · noted",
    },
  ],
};

/**
 * Plain markdown rendering of `MOCK.draft` — used by the score page's paste
 * area as a one-click sample so users can try the flow without bringing their
 * own draft. Strips the {{term}} highlight markup so it reads as real prose.
 */
export const SAMPLE_DRAFT_TEXT: string = (() => {
  const lines: string[] = [`# ${MOCK.draft.title}`];
  for (const s of MOCK.draft.sections) {
    lines.push("", `## ${s.h2}`);
    for (const p of s.body) {
      lines.push("", p.replace(/\{\{(.+?)\}\}/g, "$1"));
    }
  }
  return lines.join("\n");
})();
