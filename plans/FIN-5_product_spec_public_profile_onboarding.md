# FIN-5 Product Spec: MVP Public-Profile Onboarding and Evidence Rubric

Date: 2026-03-15  
Owner: Product (CEO acting)  
Source of truth: FIN-3 revised MVP plan

## 1) Supported Public-Profile Source Rules (MVP)

### In-scope sources
- Public creator profile URLs on supported connectors where posts and visible audience interactions are publicly accessible without account impersonation.
- Public content units:
  - Post body/caption text
  - Visible comment text
  - Public engagement metadata available from connector (counts, timestamps)
  - Public profile metadata (bio, category labels, links when publicly visible)

### Out-of-scope (explicit MVP non-goals)
- Private accounts, private posts, private comments, DMs, paywalled communities.
- Credential-based scraping, account takeover, session replay, or bypass methods.
- Cross-platform identity stitching beyond the submitted source URL.
- Real-time streaming ingestion; MVP is batch ingestion per requested profile.
- Multi-profile blended analysis in one job (single profile per analysis run).
- Non-text-first modalities (deep video/audio understanding) beyond available caption/text metadata.

### URL acceptance rules
- Must be absolute `https://` URL.
- Must match an allow-listed domain pattern from active connectors.
- Reject with actionable error for unsupported domains or malformed URLs.
- If URL resolves to non-profile resource, return `invalid_profile_url`.

## 2) Ingestion Quality Rubric (Measurable)

Quality gate must pass before Opportunity Board generation.

### Rubric dimensions and thresholds
- Extractability pass rate: `>= 90%`
  - Definition: fraction of sampled recent content units fetched and parsed without structural failure.
- Text coverage completeness: `>= 80%`
  - Definition: parsed text-bearing units / expected text-bearing units from connector listing.
- Language confidence: `>= 0.85` on dominant language detection
  - If lower, mark `low_language_confidence` and continue with warning.
- Noise filter precision (manual sample): `>= 0.80`
  - Definition: removed items correctly identified as noise/spam in QA sample.
- Dedup collision rate: `<= 0.10`
  - Definition: duplicate clusters merged without collapsing distinct user intents.
- Freshness window captured: at least `30` most recent days or latest `N=100` content units, whichever comes first based on connector limits.

### Gate outcomes
- `PASS`: all hard thresholds met; generate Top 5 opportunities.
- `PASS_WITH_WARNINGS`: non-critical threshold miss (language/noise) with explicit warnings in UI.
- `FAIL`: extractability or text coverage below threshold; block opportunity generation and show retry guidance.

## 3) Minimum Evidence Requirements Per Opportunity

Each opportunity card must include all required evidence fields.

### Required evidence payload
- Cluster label (human-readable opportunity theme).
- Evidence count (`n`) from source utterances mapped to the cluster.
- 3 to 5 representative quotes/snippets from source text (redacted/safe display rules as applicable).
- Frequency indicator (relative prevalence percentile within profile corpus).
- Pain intensity indicator (model score + explanation token).
- Outcome clarity indicator (model score + rationale).
- Purchase proximity indicator (presence of buying intent language markers).
- Source provenance references:
  - connector id
  - content ids/hashes
  - timestamps for sampled evidence

### Minimum acceptance thresholds per recommended opportunity
- `n >= 8` mapped evidence utterances.
- At least `2` unique posting dates represented.
- At least `2` distinct audience voices (for comment-derived signals).
- Confidence score `>= 0.60` after normalization.

If thresholds are not met, opportunity can appear in backlog list but not Top 5.

## 4) Scoring Transparency Requirements (Opportunity Board)

### Required visible components
- Final composite score and rank position.
- Per-factor contribution bars for:
  - frequency
  - pain intensity
  - outcome clarity
  - purchase proximity
  - packaging ease
  - audience fit
  - expansion potential
- One-line rationale per factor: plain-language explanation.
- "Why this rank" summary with top two positive drivers and one constraint.
- Evidence drawer link from each opportunity to source snippets and provenance.

### Explainability constraints
- No hidden rank-affecting factor in MVP.
- If a factor value is imputed due to sparse data, show `estimated` badge.
- If evidence minimums fail, rank card must show `insufficient_evidence` and be excluded from Top 5.

## 5) Journey States and Evidence Disclosure (Design-Ready)

### Required product states
- URL entry (idle)
- URL validation error
- Source unsupported
- Ingestion in progress (stepper: fetch -> parse -> cluster -> score)
- Ingestion fail with retry CTA
- Analysis ready (Demand Map + Opportunity Board)
- Opportunity details drawer open (evidence visible)
- Insufficient evidence state
- Empty/noisy profile state

### Disclosure requirements
- Always show when recommendations are based on limited sample size.
- Always expose evidence count and freshness stamp per opportunity.
- Always provide path from score -> factor contributions -> snippets.

## 6) Pilot Script (First 3-5 Creator Profiles)

### Profile selection criteria
- 1 educational creator
- 1 B2B operator/influencer
- 1 consumer lifestyle creator
- Optional 4th/5th: niche expert + multilingual profile

### Pilot run procedure
- Step 1: Submit public profile URL.
- Step 2: Confirm ingestion gate status and warnings.
- Step 3: Review Top 5 opportunities and evidence drawer for each.
- Step 4: Select one opportunity and generate Product Brief + Launch Pack.
- Step 5: Complete feedback rubric (below).

### Pilot evaluation rubric (record per participant)
- Relevance of Top 5 vs creator intuition (1-5)
- Trust in evidence transparency (1-5)
- Clarity of scoring rationale (1-5)
- Time to first useful insight (minutes)
- Would act on top recommendation this week? (yes/no + reason)

### MVP success criteria from pilot
- Mean relevance score `>= 4.0/5`
- Mean trust score `>= 4.0/5`
- Median time to first useful insight `<= 10 min`
- At least `60%` of participants indicate intent to act on a recommendation

## 7) Handoff Contract to Engineering

Engineering can implement against this spec when:
- URL validation and connector allow-list logic returns explicit error codes.
- Ingestion pipeline emits quality gate status with threshold fields.
- Opportunity objects enforce minimum evidence fields and thresholds.
- UI API includes score factors, rationale text, and provenance references.
- State machine supports all journey states listed in Section 5.

