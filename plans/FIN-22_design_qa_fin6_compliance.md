# FIN-22 Design QA: FIN-6 Compliance Deltas and Handoff

Date: 2026-03-16
Owner: Design Owner
Scope: QA pass of current FinderSignal web implementation against FIN-6

## Delta Checklist (Mapped to FIN-6)

### Section 2: Information Architecture and Navigation

- [ ] Delta: Required IA split (`Onboarding`, `Analysis`, `Outputs`) is not represented as distinct navigation surfaces.
  - Current state: single-page flow with stacked sections and no primary nav (`public/index.html`).
- [ ] Delta: Mobile bottom-tab nav for the 3 required areas is missing.

### Section 3: Visual Semantics (Raw Signals vs Ranked Opportunities vs Recommendations)

- [ ] Delta: Ranked opportunities exist, but explicit semantic layer labels are missing (`Raw Signal`, `Ranked Opportunity`, `Recommendation`).
- [ ] Delta: Raw-signal surface is not present as a distinct visual treatment.
- [ ] Delta: Recommendations surface (Outputs) is not green-toned or action-labeled as a distinct recommendation layer.

### Section 4A: Public Profile URL Onboarding

- [x] Met: URL validation includes invalid format, unsupported domain, and non-profile URL (`src/web/urlUtils.ts`).
- [ ] Delta: On valid URL, spec requires profile preview before `Start Analysis`; current UI has no preview state.
- [ ] Delta: CTA behavior does not match spec wording (`Analyze` button is always enabled rather than disabled until valid local checks pass).

### Section 4B: Ingestion Progress and Recovery

- [x] Met: Timeline uses fixed step order (`fetch`, `parse`, `cluster`, `score`) with step statuses.
- [x] Met: Warning state banner exists and completion can proceed with warnings.
- [ ] Delta: Failed-step recovery CTA `Retry Ingestion` is missing in failed-path UI.
- [ ] Delta: Warning disclosure requirement in final Analysis screen is partially met (banner shown only in quality panel, not persisted as required analysis disclosure artifact).

### Section 4C: Analysis Surfaces and Evidence Drawer

- [ ] Delta: Demand Map cluster selection does not filter Opportunity Board; map is currently non-interactive metric bars.
- [x] Met: Opportunity cards show rank, score, factors, rationale, and evidence count/freshness metadata.
- [ ] Delta: `View Evidence` opens inline detail content, not a dedicated evidence drawer interaction model.
- [ ] Delta: Evidence drawer behavior requirement is unmet:
  - Desktop side panel: missing.
  - Mobile full-screen sheet: missing.
- [x] Met: Evidence content includes snippets, provenance metadata, and threshold compliance summary.

### Section 4D: Output Surfaces (Product Brief and Launch Pack)

- [x] Met: Product Brief and Launch Pack are generated from selected opportunity.
- [ ] Delta: Traceability copy `Based on Opportunity #X` is not explicit per output section.
- [ ] Delta: Output IA is not separated into required `Outputs` surface (currently tabs inside detail panel).

### Section 5: Screen-Level State Specs

- [ ] Delta: Onboarding states are incomplete (no explicit idle/valid preview state separation and no CTA enable/disable behavior).
- [ ] Delta: Demand Map missing required empty/noisy profile and error+retry states.
- [ ] Delta: Opportunity Board missing explicit loading skeleton and error+retry UI treatment.
- [ ] Delta: Product Brief and Launch Pack missing explicit loading and regenerate error states.

### Section 7: Responsive Behavior

- [x] Met: Desktop two-column analysis and mobile stacked layout are implemented.
- [ ] Delta: Mobile evidence must open as full-screen sheet with sticky close/action bar; missing.

### Section 8: Accessibility Requirements

- [x] Met: Base focus style exists for input controls.
- [ ] Delta: Keyboard and visible focus coverage is incomplete for all controls and state transitions.
- [ ] Delta: No explicit screen-reader labels for rank, score, and evidence count.
- [ ] Delta: Meaning still relies on color+visual chips without guaranteed redundant icon/text semantics in all states.

## Engineering Acceptance Criteria (Sign-off Contract)

Implementation is design-complete for FIN-6 when all are true:

1. IA includes explicit desktop nav and mobile bottom tabs for `Onboarding`, `Analysis`, `Outputs`.
2. Onboarding includes validated state machine with:
   - disabled primary CTA until valid URL,
   - valid-profile preview state,
   - explicit unsupported/non-profile error messaging.
3. Ingestion supports warning and failed states with persistent warning disclosure in Analysis and visible `Retry Ingestion` CTA.
4. Demand Map supports selectable clusters that filter Opportunity Board.
5. Evidence interaction is implemented as:
   - desktop right-side drawer panel,
   - mobile full-screen sheet with sticky close/action controls.
6. Visual semantics are explicit and consistent:
   - Raw Signal layer, Ranked Opportunity layer, Recommendation layer each with distinct labels/treatment.
7. Outputs include explicit per-section traceability label: `Based on Opportunity #X`.
8. Screen-level loading/empty/error/retry states are implemented for Demand Map, Opportunity Board, Product Brief, and Launch Pack.
9. Accessibility checks pass for core flows:
   - keyboard navigation across onboarding/analysis/outputs/evidence,
   - visible focus on all interactive controls,
   - ARIA labels for rank/score/evidence count,
   - no color-only meaning.

## Product-Decision Blockers

- None identified. Remaining gaps are implementation and UI contract deltas under FIN-6.
