# FIN-33 Repository Ownership and Source-of-Truth Operating Contract

Date: 2026-03-16
Project: FinderSignal Web
Applies to: dedicated web repository execution phase

## 1. Purpose
Define unambiguous ownership, review flow, and release criteria so design and engineering can execute without decision drift.

## 2. Source-of-Truth Policy (Binding)
All implementation decisions in this repository are governed by:
- `FIN-20` (`plans/Website_and_Conversion_Funnel_Spec.md`) for commercial website/app IA and conversion funnel behavior.
- `FIN-5` (`plans/FIN-5_product_spec_public_profile_onboarding.md`) for product evidence thresholds, onboarding rules, and scoring transparency.
- `FIN-6` (`plans/FIN-6_design_spec_mvp_ux_flows.md`) for UX flows, screen states, responsive behavior, and handoff requirements.

Decision precedence:
1. If a decision concerns page/surface architecture or conversion flow, `FIN-20` is primary.
2. If a decision concerns evidence quality, opportunity acceptance, or product-state logic, `FIN-5` is primary.
3. If a decision concerns UI flow/state behavior or responsive/accessibility UX, `FIN-6` is primary.
4. If two docs appear to conflict, Product Owner decides and documents a written resolution comment linked to the affected issue before merge.

## 3. Repository Ownership Matrix
| Area | CEO | Product Owner | Design Owner | Founding Engineer |
|---|---|---|---|---|
| Scope guardrails and MVP boundary | A | R | C | C |
| Requirement clarity and acceptance criteria | C | A/R | C | C |
| UX system, screens, and handoff artifacts | C | C | A/R | C |
| Implementation architecture and code quality | C | C | C | A/R |
| Merge/release approval at milestone gate | A | R | C | C |
| Priority and sequencing changes | A | R | C | C |

Legend: `A` = Accountable, `R` = Responsible, `C` = Consulted.

## 4. Branching and Review Policy
- Branch naming:
- `feat/FIN-<id>-<slug>` for feature delivery.
- `fix/FIN-<id>-<slug>` for defect correction.
- `chore/FIN-<id>-<slug>` for non-functional maintenance.
- Every change references one Paperclip issue identifier in commit messages and PR title.
- No direct commits to `main`.
- Minimum reviewers:
- Design-impacting changes: Design Owner + Founding Engineer.
- Product-behavior changes (onboarding, scoring, evidence states): Product Owner + Founding Engineer.
- Release-gate or scope changes: CEO + Product Owner.
- Any unresolved review thread blocks merge.

## 5. Release Gate Criteria (Must Pass)
Release candidate can ship only when all are true:
1. Traceability exists from changed surfaces to relevant `FIN-20`/`FIN-5`/`FIN-6` sections.
2. UX states implemented for success/loading/empty/error where required by `FIN-6` Sections 4-5.
3. Evidence and scoring disclosures satisfy `FIN-5` Sections 3-5.
4. Commercial site/app routes and conversion path satisfy `FIN-20` Sections 4, 5, 8, 9, and 10.
5. Responsive and accessibility checks satisfy `FIN-6` Sections 7 and 8.
6. Product Owner acceptance checklist and Design QA sign-off are both posted in issue comments before final release approval.

## 6. Handoff Contracts
Design to Engineering handoff must include:
- Updated Pencil files and export references for each changed screen.
- Explicit state specs (loading, empty, error, gated/paywall, success).
- Token, copy, and responsive notes tied to `FIN-6` Sections 5, 7, and 9.

Engineering to Product handoff must include:
- Mapped implementation notes to `FIN-20`/`FIN-5`/`FIN-6` section references.
- Evidence of acceptance checks and known deviations (if any).
- Short risk log for deferred non-MVP items.

## 7. Active Implementation Traceability (Current)
| Active issue | Status | Primary scope | FIN-20 mapping | FIN-5 mapping | FIN-6 mapping |
|---|---|---|---|---|---|
| `FIN-32` Founding Engineer: create dedicated web repo and migrate workspace | in_progress | Repository execution foundation and workflow continuity | Sec 15 (acceptance execution readiness) | Sec 7 (handoff contract continuity) | Sec 9 (frontend handoff contract) |
| `FIN-34` Design Owner: create Pencil workflow and core screens | in_progress | Design workflow and core experience artifacts | Sec 4.1, 5, 8, 9, 10, 12 | Sec 5 (journey states), Sec 4 (scoring transparency surfaces) | Sec 2, 4, 5, 7, 9 |
| `FIN-35` Founding Engineer: implement approved Pencil designs | todo | Productized implementation of website/app surfaces | Sec 4.1, 5, 8, 9, 10, 11, 15 | Sec 1, 3, 4, 5 | Sec 4, 5, 7, 8, 9 |

## 8. Non-MVP Discipline
- Do not add new surface areas not already in `FIN-20` sitemap and app IA without explicit CEO + Product Owner approval.
- Do not expand source support beyond `FIN-5` Section 1 MVP rules.
- Defer enhancements via new issues; do not bundle into active implementation tickets.
