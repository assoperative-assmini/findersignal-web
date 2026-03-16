# FIN-34 Pencil Workflow and Core Screen Delivery Pack

Date: 2026-03-16  
Owner: Design Owner  
Parent: FIN-31  
Downstream consumer: FIN-35 (engineering implementation)

## 1. Delivery Scope

This package defines the FinderSignal Pencil workflow and the required core design files for:
- Landing page
- Pricing page
- Dashboard
- New analysis flow
- Results surfaces (Demand Map, Opportunity Board, Product Brief, Launch Pack entry)

## 2. Pencil File Naming and Versioning

Use this canonical pattern for all Pencil boards and exports:

`FS-{surface}-{breakpoint}-{state}-v{major}.{minor}`

Examples:
- `FS-landing-desktop-ready-v1.0`
- `FS-new-analysis-mobile-running-v1.1`
- `FS-results-desktop-evidence-drawer-open-v1.0`

Versioning rules:
- `major` increments when route IA or component contract changes.
- `minor` increments for copy, spacing, or visual refinements that do not break FE contract.
- Include source references in board notes: `FIN-20`, `FIN-5`, `FIN-6`.

## 3. Review Cadence

Cadence:
- Daily async update in issue comments while screens are changing.
- 2 design checkpoints per week:
  - Tuesday: state-coverage and requirements traceability.
  - Thursday: FE handoff readiness and implementation risk review.
- Exit review before implementation handoff:
  - Confirm states, responsive behavior, and token map are complete.
  - Confirm copy rules and paywall timing align to FIN-20/5.

Approval gate for handoff:
- All required states present.
- Mobile + desktop behavior explicitly documented.
- Traceability matrix complete (Section 6).

## 4. Core Screen Files (Share Links)

Primary spec files:
- `plans/fin34_pencil_screens/FS-landing-v1.0.md`
- `plans/fin34_pencil_screens/FS-pricing-v1.0.md`
- `plans/fin34_pencil_screens/FS-dashboard-v1.0.md`
- `plans/fin34_pencil_screens/FS-new-analysis-v1.0.md`
- `plans/fin34_pencil_screens/FS-results-surfaces-v1.0.md`

Export artifacts (SVG package for FE reference):
- `plans/fin34_pencil_exports/FS-landing-desktop-ready-v1.0.svg`
- `plans/fin34_pencil_exports/FS-pricing-desktop-ready-v1.0.svg`
- `plans/fin34_pencil_exports/FS-dashboard-desktop-ready-v1.0.svg`
- `plans/fin34_pencil_exports/FS-new-analysis-desktop-running-v1.0.svg`
- `plans/fin34_pencil_exports/FS-results-desktop-ready-v1.0.svg`
- `plans/fin34_pencil_exports/export_manifest.md`

## 5. Engineering Handoff Checklist

### 5.1 States Contract

Required state coverage before FE starts:
- URL input: idle, valid, invalid, unsupported.
- Ingestion: pending, in_progress, success, warning, failed.
- Analysis surfaces: loading, ready, empty/noisy, insufficient evidence, error+retry.
- Output surfaces: loading, ready/editable, error+regenerate.
- Paywall: locked state only after first value.

### 5.2 Responsive Behavior Contract

Desktop:
- Analysis layout in two columns (Demand Map + Opportunity Board).
- Evidence as right-side drawer.

Mobile:
- Single-column stacked flow.
- Evidence as full-screen sheet.
- Primary app nav uses bottom tabs.

### 5.3 Token Contract

Use semantic tokens only (no hardcoded per-component color values):
- `surface`, `surface-muted`, `text-primary`, `text-secondary`
- `accent-signal`, `accent-opportunity`, `accent-recommendation`
- `status-success`, `status-warning`, `status-error`
- spacing scale: `4, 8, 12, 16, 24, 32`
- radius scale: `8, 12, 16`
- transition duration: `150-220ms`

### 5.4 Copy Rules

- Headline/subheadline must describe transformation and mechanism (not generic analytics language).
- Opportunity cards must include one-line rationale per scoring factor.
- Warning/error states must include explicit recovery CTA text (`Retry Ingestion`, `Try another profile URL`).
- Product Brief and Launch Pack sections must include traceability label: `Based on Opportunity #X`.
- Never imply payment is required before first analysis completes.

## 6. Requirement Traceability (FIN-20 / FIN-5 / FIN-6)

| Design Section | FIN-20 | FIN-5 | FIN-6 |
| --- | --- | --- | --- |
| Landing page structure and CTA flow | Sections 4, 5, 11 | URL-first positioning alignment | IA + trust semantics |
| Pricing page and trial/paywall rules | Sections 8, 10, 11 | No-gate-before-value constraints | State clarity for lock transitions |
| Dashboard and app shell | Sections 12, 15 | Save/history context continuity | Navigation + responsive shell contract |
| New analysis flow and ingestion states | Sections 3, 9, 12 | Quality gate + retry requirements | Flow A/B/C state requirements |
| Results surfaces and output traceability | Sections 7, 12, 13 | Evidence thresholds and factor transparency | Evidence drawer + output surface behavior |

## 7. Risks and Mitigations

- Risk: FE starts before state coverage is complete.  
  Mitigation: enforce checklist gate in Section 5 before FIN-35 starts.

- Risk: token drift between marketing and app surfaces.  
  Mitigation: only semantic token names accepted in implementation PRs.

- Risk: paywall appears before first value.  
  Mitigation: QA condition explicitly checks first analysis completion before lock state.
