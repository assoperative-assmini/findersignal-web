# FIN-23 Product Acceptance Checklist and Evidence QA Report

Date: 2026-03-16
Owner: Product Owner
Scope: FIN-5 + FIN-6 acceptance gating for current FinderSignal web implementation.

## Verdict

FAIL for release against FIN-5/FIN-6.

The implementation passes core URL validation and baseline score/evidence traceability, but does not meet required MVP acceptance for ingestion warning/fail recoverability, full explainability visibility, and complete output traceability requirements.

## Evidence Sources

- Spec: `plans/FIN-5_product_spec_public_profile_onboarding.md`
- Spec: `plans/FIN-6_design_spec_mvp_ux_flows.md`
- Runtime check: `/api/analyze` responses on 2026-03-16
- Tests: `npm test` (7/7 passing)

## Binary Acceptance Checklist

| Area | Requirement | Result | Evidence |
|---|---|---|---|
| URL onboarding | Invalid format + unsupported source + non-profile URL return actionable errors/codes | PASS | `src/web/urlUtils.ts`, runtime `/api/analyze` returned `invalid_url_format`, `unsupported_source_domain`, `invalid_profile_url` |
| Ingestion timeline states | Timeline supports fetch/parse/cluster/score with statuses | PASS | `src/ingestionPipeline.ts` and UI render in `public/app.js` |
| Ingestion `warning` state (user-visible) | Warning path available and testable in UI flow | FAIL | Threshold drivers are hardcoded above warning cutoffs (`languageConfidence=0.92`, `noiseFilterPrecision=0.82`) and API input does not expose a way to trigger warning path |
| Ingestion `failed` state + retry recovery | FAIL path and retry CTA must be reachable and disclosed | FAIL | API only returns `422` on quality FAIL; UI treats non-200 as generic error text and does not render ingestion failure state or Retry Ingestion CTA (`public/app.js`) |
| Quality gate threshold compliance | Freshness window >=30 days or N=100 required | FAIL | Runtime sample reported `freshnessWindowDays: 25` but gate status still `PASS`; freshness not included in PASS/FAIL logic (`src/ingestionPipeline.ts`) |
| Opportunity thresholding | Top opportunities require n>=8, 2 dates, 2 voices, confidence>=0.60; insufficient evidence excluded from top | PASS | `src/engines/opportunityScoring.ts`, `test/pipeline.test.ts` |
| Explainability visibility | Opportunity card shows score + all factor contributions + rationale + evidence path | FAIL | UI card renders only 3 factors (Frequency/Pain/Outcome), not all required factors (`public/app.js`) |
| Evidence/provenance disclosure | Evidence snippets + source refs + hashes + timestamps available from ranked item | PASS | `public/app.js` `renderEvidence`, `src/engines/opportunityScoring.ts` |
| Empty/noisy profile state | Explicit empty/noisy states on Demand Map and Analysis | FAIL | No explicit Demand Map empty/noisy/error render branch in UI; only board-level insufficient state text |
| Output traceability | Product Brief and Launch Pack sections include explicit reference to originating opportunity/rank | FAIL | Output detail views do not include per-section `Based on Opportunity #X` references (`public/app.js`, generators) |
| Opportunity -> Outputs continuity | User can select opportunity and view Product Brief + Launch Pack for that item | PASS | Selection model + tabbed detail implemented in `public/app.js` |
| Mobile/desktop behavior | Desktop two-column analysis and mobile stacked behavior | PASS | CSS breakpoints in `public/styles.css` align with required layout shift |

## Required Fixes Before Product Acceptance

1. Make warning/fail states reachable and explicit in UI state machine.
2. Add ingestion failure surface with step-level reason plus `Retry Ingestion` CTA.
3. Enforce freshness threshold in quality gate logic (or explicitly document revised threshold and update FIN-5).
4. Show all required factor contributions on Opportunity Board (not only 3).
5. Add explicit empty/noisy state handling for Demand Map/Analysis.
6. Add explicit traceability labels (`Based on Opportunity #X`) in Product Brief and Launch Pack sections.

## Residual Risks

- Current PASS gate can misrepresent stale evidence as acceptable.
- Users cannot distinguish transient ingest errors from invalid input due generic error handling.
- Explainability is partial; trust target in pilot rubric is at risk.

## Validation Notes

- `npm test` passed (7 tests), but tests do not assert UI-level recovery/empty-state behavior.
- Runtime API checks executed on 2026-03-16 confirmed URL error handling and baseline successful analysis payload shape.
