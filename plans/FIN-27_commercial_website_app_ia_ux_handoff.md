# FIN-27 Design Handoff: Commercial Website + App IA UX Contract

Date: 2026-03-16
Owner: Design Owner
Parent: FIN-25
Reference: FIN-20 Website and Conversion Funnel Spec

## 1. Outcome and Scope

This handoff defines implementation-ready UX contracts for:
- Public commercial website pages and conversion CTAs.
- Auth/app information architecture split from marketing.
- Analysis and output surfaces with explicit state behavior.
- Trial-to-paywall transitions after first value.
- Desktop and mobile interaction patterns for all core routes.

In scope pages:
- Marketing: Home, How it works, What you get, Pricing, FAQ, Login, Sign up.
- App: Dashboard, New Analysis, Runs, Saved Outputs, Account/Billing.

## 2. IA and Route Architecture

### 2.1 Route Groups

Public marketing (no auth):
- `/`
- `/how-it-works`
- `/what-you-get`
- `/pricing`
- `/faq`
- `/login`
- `/signup`

Authenticated app:
- `/app` (Dashboard)
- `/app/new-analysis`
- `/app/runs`
- `/app/saved`
- `/app/account`
- `/app/billing`

### 2.2 Navigation Contract

Desktop:
- Marketing top nav: Home, How it works, What you get, Pricing, FAQ, Login, Try FinderSignal.
- App shell nav: Dashboard, New Analysis, Runs, Saved Outputs, Account/Billing.

Mobile:
- Marketing: sticky top bar with menu sheet + persistent primary CTA.
- App: bottom tab bar for Dashboard, New Analysis, Runs, Saved; Account/Billing from profile menu.

Separation rule:
- Marketing and app must use distinct shells to avoid demo-like mixed context.
- Auth success always redirects to `/app`.

## 3. Marketing Page UX Specs

### 3.1 Home

Required section order:
1. Hero: headline, mechanism subheadline, primary CTA `Try FinderSignal`, secondary CTA `See how it works`, product UI visual.
2. Trust strip: signal-backed, transparent scoring, evidence-backed, creator-focused.
3. Problem framing: "Most creators guess what to sell."
4. How it works (4-step flow).
5. Outputs preview cards: Demand Map, Opportunity Board, Product Brief, Launch Pack.
6. Differentiation section: traditional analytics vs FinderSignal.
7. Pricing teaser + CTA.
8. FAQ teaser.
9. Final CTA: `Run your first analysis`.

### 3.2 How It Works

Sections and required content:
- Input collection.
- Signal analysis pipeline.
- Evidence and scoring logic.
- Opportunity generation.
- Product Brief generation.
- Launch Pack generation.

Trust pattern:
- Each section includes "what happens" + "why user can trust this" copy.

### 3.3 What You Get

Carded output breakdown:
- Demand Map: cluster labels, signal counts, pain/desire patterns.
- Opportunity Board: rank, score, confidence, rationale.
- Product Brief: transformation, offer concept, modules, price hypothesis.
- Launch Pack: hooks, landing outline, email sequence, test plan.

### 3.4 Pricing

Plans:
- Starter (trial/entry).
- Creator Pro.
- Team (optional callout if not yet purchasable).

Required blocks:
- Feature matrix with limits.
- "Try before pay" policy callout.
- FAQ on billing/cancellation.
- CTA pair: `Start free trial`, `Talk to sales` (if Team exposed).

### 3.5 FAQ

Required visible questions:
- Account access requirements.
- Supported platforms.
- Evidence origin and confidence.
- Save/export/history availability.
- Need to pay before first run.

## 4. App Surface Contracts

### 4.1 Dashboard (`/app`)

Purpose:
- Re-entry hub and progress orientation.

Required modules:
- Last run summary card.
- Recent opportunities preview.
- Conversion module (trial status, remaining allowances, upgrade CTA when relevant).
- Quick actions: New Analysis, Open Runs, Open Saved Outputs.

### 4.2 New Analysis (`/app/new-analysis`)

State machine (required):
- `empty`: input blank, CTA disabled.
- `valid`: supported profile URL, CTA enabled.
- `invalid`: malformed URL inline error.
- `unsupported`: unsupported domain/profile type error.
- `running`: ingestion timeline (`fetch`,`parse`,`cluster`,`score`) with pending/in_progress/success/warning/failed.
- `partial`: warning state completed with disclosure banner persisted into results.
- `complete`: successful transition to results layout.

Behavior rules:
- CTA stays disabled until local validation passes.
- On `failed` step: show reason + `Retry Ingestion`.
- Preserve submitted URL across retries.

### 4.3 Results Surfaces (within New Analysis complete state)

Demand Map:
- Cluster visualization with selectable cluster chips/regions.
- Selection filters Opportunity Board.
- States: loading, ready, empty/noisy, error+retry.

Opportunity Board:
- Top ranked opportunities with rank, composite score, factor bars, rationale, evidence freshness/count.
- States: loading skeleton, ready, insufficient evidence, error+retry.

Evidence panel:
- Desktop: right-side drawer.
- Mobile: full-screen sheet.
- Content: snippets (3-5), provenance metadata, threshold compliance summary.

Product Brief:
- Generated from selected opportunity.
- Must include traceability label: `Based on Opportunity #X`.
- States: loading, ready/editable, error+regenerate.

Launch Pack:
- Derived from Product Brief.
- Must include traceability label: `Based on Opportunity #X`.
- States: loading, ready, error+regenerate.

### 4.4 Runs (`/app/runs`)

Purpose:
- Historical analyses and resumable work.

Required list schema:
- Run timestamp.
- Source profile.
- Status (completed/partial/failed).
- Top opportunity title.
- Actions: open run, duplicate run.

States:
- loading, empty, ready, error+retry.

### 4.5 Saved Outputs (`/app/saved`)

Purpose:
- Revisit and manage saved Product Briefs / Launch Packs.

Required schema:
- Asset type, title, originating run/opportunity, save date.
- Actions: open, export, archive.

States:
- loading, empty, ready, error+retry.

### 4.6 Account/Billing (`/app/account`, `/app/billing`)

Required modules:
- Plan status and billing cycle.
- Usage counters and limits.
- Payment method, invoice history.
- Upgrade/downgrade/cancel controls.

## 5. Paywall and Conversion Trigger Contract

Principle:
- No payment gate before first value exposure.

First-value threshold:
- User can complete first analysis and view core ranked opportunities.

Gate triggers (paywall/modal + route-preserving resume):
- Opening full Product Brief after free allowance consumed.
- Opening Launch Pack after free allowance consumed.
- Saving outputs.
- Export actions.
- Accessing full run history past free tier limit.

Paywall UX requirements:
- Explain unlocked value, not only restriction.
- Show current plan, remaining allowance (if any), and clear upgrade CTA.
- Preserve user context and return them to attempted action post-upgrade.

## 6. Component and Token Handoff Contract

Core components:
- `SiteHeader`, `SiteFooter`, `HeroPanel`, `TrustStrip`, `StepRail`, `PricingCard`, `FaqAccordion`.
- `AppShell`, `SideNav`, `BottomTabNav`, `StatusTimeline`, `DemandMap`, `OpportunityCard`, `EvidenceDrawer`, `OutputPanel`, `PaywallModal`.

State props (minimum):
- `state`: `loading | empty | ready | error | warning | locked` where applicable.
- `onRetry`, `onUpgrade`, `onSave`, `onExport`, `onOpenEvidence` callbacks.
- `traceabilityRef` for output panels.

Design-token baseline for engineering consistency:
- Semantic color roles: `surface`, `surface-muted`, `text-primary`, `text-secondary`, `accent-signal`, `accent-opportunity`, `accent-recommendation`, `status-success`, `status-warning`, `status-error`.
- Spacing scale: 4/8/12/16/24/32.
- Radius scale: 8/12/16.
- Motion: 150-220ms easing for state transitions.

## 7. Accessibility and Responsive Requirements

Accessibility:
- WCAG AA contrast minimum.
- Full keyboard traversal on all controls and modal/drawer flows.
- Visible focus treatment on all interactive elements.
- ARIA labels for rank, score, evidence count, and stateful actions.
- No color-only semantic meaning.

Responsive:
- Desktop analysis uses 2-column layout (Demand Map + Opportunity Board).
- Mobile stacks analysis sections; evidence opens full-screen sheet with sticky close/action.
- Touch targets minimum 44px in app and marketing CTA surfaces.

## 8. QA Checklist (FIN-20 Acceptance Mapping)

1. FIN-20 sitemap coverage complete: Home, How it works, What you get, Pricing, FAQ, Login, Sign up.
2. Marketing/app shell separation implemented with explicit route groups.
3. Home page includes all required sections in defined order.
4. App IA includes Dashboard, New Analysis, Runs, Saved Outputs, Account/Billing.
5. New Analysis supports required states: empty, valid, invalid, unsupported, running, partial, complete.
6. Results include all surfaces: Demand Map, Opportunity Board, Evidence, Product Brief, Launch Pack.
7. Paywall triggers occur after first value at brief/launch/save/export/history actions.
8. Desktop and mobile behavior meet specified navigation and evidence interaction patterns.
9. Component state contracts and accessibility requirements are met for implementation sign-off.

## 9. Engineering Handoff Notes

- This document is implementation contract for FIN-28 and FIN-29 UX behavior.
- If copy or pricing detail evolves, preserve IA, state, and gating contracts unless Product Owner issues a replacement spec.
