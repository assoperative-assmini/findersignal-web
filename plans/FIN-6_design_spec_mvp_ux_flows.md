# FIN-6 Design Spec: MVP UX Flows for Onboarding, Analysis, and Output Surfaces

Date: 2026-03-15
Owner: Design (CEO acting)
Source of truth: FIN-3 revised MVP plan and FIN-5 product spec

## 1) Scope and Intent

This design spec defines implementable UX flows and UI behavior for:
- Public profile URL onboarding
- Ingestion progress and recovery states
- Demand Map
- Opportunity Board
- Product Brief
- Launch Pack

MVP objective: users reach a trustworthy, evidence-backed Top 5 opportunity list quickly and can transition into a draft Product Brief and Launch Pack without ambiguity.

## 2) Information Architecture and Navigation

Primary navigation (desktop):
- Onboarding
- Analysis
- Outputs

Mobile navigation:
- Bottom tab with 3 tabs: Onboarding, Analysis, Outputs

Page hierarchy:
1. Onboarding
- URL input and validation
- Source compatibility feedback
- Start analysis CTA

2. Analysis
- Ingestion progress/status timeline
- Demand Map
- Opportunity Board
- Opportunity evidence drawer

3. Outputs
- Product Brief
- Launch Pack

## 3) Visual Semantics: Raw Signals vs Ranked Opportunities vs Recommendations

Use explicit and consistent presentation differences.

Raw Signals:
- Gray-toned cards
- Label: `Raw Signal`
- Metadata-forward: source, timestamp, signal type
- No rank badge

Ranked Opportunities:
- Blue-toned cards
- Label: `Ranked Opportunity`
- Mandatory rank badge (`#1` to `#5`)
- Composite score and factor bars visible

Recommendations (Outputs):
- Green-toned panels
- Label: `Recommendation`
- Action-oriented copy (`Build`, `Test`, `Launch`)
- Linked back to originating opportunity and evidence count

All surfaces must include an evidence visibility control that moves from summary to detail in one interaction.

## 4) End-to-End User Flows

### Flow A: Public Profile URL Onboarding

Steps:
1. User lands on Onboarding screen.
2. User enters `https://` public profile URL.
3. System validates format and supported domain.
4. If valid, show profile preview and `Start Analysis`.
5. User starts analysis and is routed to Ingestion progress.

Validation states:
- Invalid URL format
- Unsupported source domain
- URL resolves but not a profile

Primary CTA behavior:
- Disabled until URL passes local validation
- On submit, optimistic transition to Ingestion with status polling

### Flow B: Ingestion Progress and Recovery

Progress timeline steps (fixed order):
1. Fetch
2. Parse
3. Cluster
4. Score

Per-step statuses:
- `pending`
- `in_progress`
- `success`
- `warning`
- `failed`

Failure handling:
- Show failed step name and reason
- Show recovery CTA: `Retry Ingestion`
- Preserve original URL and context

Warning handling:
- Continue flow with visible warnings banner
- Require warning disclosure in final Analysis screen

### Flow C: Analysis Surfaces (Demand Map + Opportunity Board)

Demand Map:
- Purpose: visualize cluster density and pain/outcome intensity
- Interaction: selecting a cluster filters Opportunity Board
- Empty state: no stable clusters; suggest broader profile window or retry

Opportunity Board:
- Shows Top 5 ranked opportunities only if evidence thresholds pass
- Every card includes:
  - Rank
  - Composite score
  - Factor contribution mini-bars
  - One-line rationale
  - Evidence count and freshness
  - `View Evidence` action

Evidence Drawer:
- Opens inline (desktop side panel, mobile full-screen sheet)
- Required sections:
  - Representative snippets (3 to 5)
  - Provenance metadata (source ids/hashes, timestamps)
  - Confidence and threshold compliance summary

### Flow D: Output Surfaces (Product Brief and Launch Pack)

Entry point:
- User selects one ranked opportunity from Opportunity Board.

Product Brief:
- Inputs prefilled from selected opportunity and evidence.
- Sections:
  - Problem statement
  - Target user
  - Value proposition
  - MVP scope
  - Proof points from evidence

Launch Pack:
- Derives from Product Brief.
- Includes:
  - Positioning summary
  - Core messaging angles
  - Initial channel checklist
  - First-week test actions

Traceability requirement:
- Every output section includes `Based on Opportunity #X` reference.

## 5) Screen-Level State Specs

### Onboarding
- Idle: input + helper text
- Invalid: inline error, CTA disabled
- Unsupported source: contextual error with supported source hint
- Valid: profile preview + CTA enabled

### Ingestion
- Loading: timeline with current step spinner
- Warning: step marked warning + banner persists
- Failed: step marked failed + retry CTA
- Complete: auto-route to Analysis with success toast

### Demand Map
- Loading skeleton
- Data ready
- Empty/noisy profile state with explanation
- Error with retry

### Opportunity Board
- Loading skeleton (5 placeholder cards)
- Data ready (Top 5 ranked)
- Insufficient evidence state (explicitly not ranked)
- Error with retry

### Product Brief
- Loading generated draft
- Data ready editable view
- Error and regenerate CTA

### Launch Pack
- Loading generated pack
- Data ready
- Error and regenerate CTA

## 6) Interaction and Motion Guidelines

- Keep transitions meaningful and short (150-220ms).
- Use step-to-step continuity animation in ingestion timeline only.
- Avoid decorative motion in analysis outputs; prioritize readability.

## 7) Responsive Behavior

Desktop:
- Two-column Analysis layout:
  - Left: Demand Map
  - Right: Opportunity Board
- Evidence drawer opens as right-side panel.

Mobile:
- Single-column stacked layout.
- Demand Map appears above Opportunity Board.
- Evidence opens as full-screen sheet with sticky close/action bar.

## 8) Accessibility and Readability Requirements

- Minimum text contrast: WCAG AA.
- Keyboard access for all interactive elements.
- Visible focus states on all controls.
- Screen reader labels for rank, score, and evidence count.
- Never encode meaning in color alone; include text labels and icons.

## 9) Frontend Handoff Contract

Engineering implementation is complete when:
- All flows in Sections 4 and 5 are represented in route/state logic.
- Opportunity cards visually and semantically distinguish raw/ranked/recommendation layers.
- Evidence drawer shows required provenance and threshold compliance fields.
- Ingestion timeline supports pending/in_progress/success/warning/failed states.
- Mobile and desktop layouts follow Section 7 behavior.
- Accessibility checks in Section 8 pass for core flows.

## 10) Delivery Artifacts

This document is the MVP UI specification baseline for FIN-6 and should be implemented directly against FIN-5 product thresholds and FIN-7 engineering execution.
