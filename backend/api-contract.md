# Ranklens API Contract

This is the agreed shape of the HTTP API. The frontend's `RanklensData` type
splits cleanly into the two responses below — each endpoint returns one half
of it.

Treat this file as the source of truth. When the Pydantic models or frontend
types drift from it, update the file first and reconcile both sides to match.

---

## 1. Conventions

### Base path
All routes live under `/api`. The frontend's Vite proxy already forwards
`/api/*` to `http://localhost:8000`, so paths are relative.

### Field naming
camelCase on the wire — matches the frontend types verbatim. Pydantic models
stay snake_case internally and use `Field(..., alias="camelCaseName")` plus
`model_config = ConfigDict(populate_by_name=True)` so both sides serialize
without a mapper layer.

### Region representation
- **Request:** send the ISO 3166-1 alpha-2 code only (e.g. `"US"`). The
  backend resolves it to the full object using `lib/regions.ts`'s equivalent.
  Keeps requests small and avoids the client lying about the flag/label.
- **Response:** return the full object `{ code, flag, label }` so the UI
  doesn't need to look it up.

### Timestamps & durations
- Durations in seconds, as a float (e.g. `fetchedSeconds: 2.4`).
- Any timestamps (none in MVP) would be ISO 8601 UTC strings.

### Error shape
All non-2xx responses use a consistent body:

```json
{
  "error": {
    "code": "serp_provider_failed",
    "message": "Upstream SERP API returned 503 after 3 retries.",
    "details": { "provider": "serpapi", "status": 503 }
  }
}
```

- `code` — stable machine-readable identifier (snake_case enum-like string).
- `message` — short human-readable explanation.
- `details` — optional object with context; shape varies by `code`.

Status codes:

| Status | When |
|---|---|
| `400` | Validation failure (missing keyword, unknown region, draft too long). |
| `429` | SERP quota exhausted. |
| `502` | SERP provider unreachable or returned malformed data. |
| `504` | Scrape phase timed out beyond the per-request budget. |
| `500` | Unhandled — log and surface a generic `internal_error`. |

---

## 2. `POST /api/keyword/analyze`

Fetch the SERP for `keyword` in `region`, scrape the top organic results, and
return the cross-page analysis the keyword page renders.

### Request

```json
{
  "keyword": "how to optimize postgres queries",
  "region": "US"
}
```

| Field | Type | Required | Notes |
|---|---|---|---|
| `keyword` | string | yes | 1–200 chars after trim. Reject if empty/whitespace. |
| `region` | string | yes | ISO 3166-1 alpha-2. Must exist in the regions list. |

### Response — `200 OK`

```json
{
  "keyword": "how to optimize postgres queries",
  "region": { "code": "US", "flag": "🇺🇸", "label": "United States" },
  "fetchedSeconds": 2.4,
  "resultsAnalyzed": 10,
  "cache": { "hit": false, "ageSeconds": 0 },
  "serpResults": [
    { "domain": "crunchydata.com", "title": "5 Ways to Make Your Postgres Queries Faster", "words": 2840 }
  ],
  "intent": {
    "primary": "Informational",
    "secondary": "How-to",
    "explanation": "Searchers want step-by-step techniques and tooling…",
    "tags": ["how-to", "tutorial", "code-examples", "deep-dive"]
  },
  "wordCount": { "min": 1980, "max": 4220, "median": 2900 },
  "outline": [
    { "level": "H2", "text": "Why Postgres queries get slow", "coverage": 1.0, "freq": "10 of 10" }
  ],
  "terms": [
    { "word": "EXPLAIN ANALYZE", "cat": 1, "freq": 18, "observed": [12, 26] }
  ],
  "questions": [
    { "q": "What does EXPLAIN ANALYZE actually tell me?", "src": "8 of 10" }
  ]
}
```

| Field | Type | Notes |
|---|---|---|
| `keyword`, `region` | echo of inputs | `region` is the full object, not just the code |
| `fetchedSeconds` | float | Wall-clock for the whole analyze pipeline |
| `resultsAnalyzed` | int | How many SERP entries actually contributed (≤ 10) |
| `cache.hit` | bool | `true` if served from the in-process cache |
| `cache.ageSeconds` | int | Seconds since the cached entry was produced (0 on miss) |
| `serpResults[]` | `{ domain, title, words }` | Ordered by SERP rank |
| `intent` | object | Primary/secondary classification + tags |
| `wordCount` | `{ min, max, median }` | Across the analyzed pages |
| `outline[]` | `{ level, text, coverage, freq }` | `coverage` is 0..1; `freq` is human-readable |
| `terms[]` | `{ word, cat, freq, observed }` | `cat` ∈ {1,2,3} (core/supporting/sparingly); `observed` is `[min, max]` across SERP |
| `questions[]` | `{ q, src }` | `src` is human-readable like `"8 of 10"` |

### Caching behavior
On request, the backend checks the in-memory cache keyed by
`(normalized_keyword, region_code)`.

- **Hit:** return immediately with `cache.hit = true` and `cache.ageSeconds`.
- **Miss:** fetch SERP → scrape → analyze → store → return with `cache.hit = false`.

TTL: **24 hours**.

### Error cases

| Status | `code` | Cause |
|---|---|---|
| `400` | `invalid_keyword` | Empty / >200 chars / non-string |
| `400` | `invalid_region` | Code not in the regions list |
| `429` | `serp_quota_exhausted` | Provider rejected for quota |
| `502` | `serp_provider_failed` | Upstream non-200 after retries |
| `504` | `scrape_timeout` | Scrape phase exceeded budget |

---

## 3. `POST /api/content/analyze`

Score a draft against the SERP for `(keyword, region)`. Reads the cached
analysis if present; otherwise runs `/keyword/analyze`'s pipeline internally
first (no extra client round-trip).

### Request

```json
{
  "keyword": "how to optimize postgres queries",
  "region": "US",
  "draft": "# Speeding up slow Postgres queries\n\n## Why your Postgres queries are slow\n..."
}
```

| Field | Type | Required | Notes |
|---|---|---|---|
| `keyword` | string | yes | Same constraints as `/keyword/analyze` |
| `region` | string | yes | Same |
| `draft` | string | yes | 1–100,000 chars. Plain text or markdown. |

### Response — `200 OK`

```json
{
  "keyword": "how to optimize postgres queries",
  "region": { "code": "US", "flag": "🇺🇸", "label": "United States" },
  "cache": { "hit": true, "ageSeconds": 142 },
  "draft": {
    "title": "Speeding up slow Postgres queries",
    "wordCount": 1420,
    "sections": [
      {
        "h2": "Why your Postgres queries are slow",
        "match": true,
        "body": [
          "Most slow queries have a small handful of causes. Either Postgres is doing a {{sequential scan}} on a big table…"
        ]
      }
    ]
  },
  "scores": {
    "overall": 71,
    "grade": "Solid foundation, two clear gaps",
    "bars": [
      { "key": "coverage", "name": "Coverage", "help": "important terms included", "value": 73, "observed": [78, 96], "median": 88, "status": "under", "valueLabel": "16 of 22 terms" }
    ]
  },
  "missingSections": [
    { "kind": "miss", "name": "Tune the planner: statistics & VACUUM", "freq": "6 of 10 results" }
  ],
  "suggestions": [
    {
      "kind": "add",
      "title": "Add a section on pg_stat_statements",
      "body": "6 of 10 ranking pages walk through finding the slowest queries…",
      "why": "structure · high impact"
    }
  ],
  "readabilityDetail": {
    "paragraphLength": { "label": "Paragraph length", "value": 3.2, "unit": "sentences", "medianLabel": "3–5 sentences", "observed": [2.5, 5.2], "median": 3.8, "status": "good", "note": "in range" },
    "sentenceLength": { "label": "Sentence length", "value": 16.4, "unit": "words", "medianLabel": "14–18 words", "observed": [12, 19], "median": 16, "status": "good", "note": "in range" },
    "headingRhythm": { "label": "Heading rhythm", "value": 305, "unit": "words / H2", "medianLabel": "~250 words/H2", "observed": [180, 320], "median": 245, "status": "under", "note": "a touch sparse" }
  }
}
```

| Field | Type | Notes |
|---|---|---|
| `keyword`, `region` | echo | Same as `/keyword/analyze` |
| `cache.hit` / `cache.ageSeconds` | bool / int | Reflects whether the **keyword analysis** was served from cache; the score itself is always freshly computed |
| `draft` | object | Parsed view of the submitted draft — `body[]` entries embed `{{term}}` markup the editor highlights |
| `scores.overall` | int 0..100 | Combined score |
| `scores.grade` | string | Short qualitative summary |
| `scores.bars[]` | per-category bar | `key` ∈ `{coverage, structure, balance, readability}`; `status` ∈ `{good, under, over}` |
| `missingSections[]` | `{ kind, name, freq }` | `kind` ∈ `{miss, weak, ok}` |
| `suggestions[]` | `{ kind, title, body, why }` | `kind` ∈ `{add, trim, good}` |
| `readabilityDetail` | three named metrics | Each shares the score-bar shape (`observed`, `median`, `status`) so the UI can reuse the same component |

### Error cases

Inherits all of `/keyword/analyze`'s errors (since it may need to run the
keyword analysis internally on cache miss), plus:

| Status | `code` | Cause |
|---|---|---|
| `400` | `invalid_draft` | Empty / >100k chars |
| `422` | `draft_unparseable` | Markdown parser couldn't produce any sections (e.g. binary input) |

---

## 4. What this does *not* cover

Out of scope for MVP, kept here as a reminder so we don't add them by reflex:

- Auth (no users, no tokens).
- Saved analyses / history endpoints.
- Async job + polling pattern (everything is synchronous in MVP).
- Streaming responses (SSE / WebSocket).
- Multi-tenant cache namespacing.
