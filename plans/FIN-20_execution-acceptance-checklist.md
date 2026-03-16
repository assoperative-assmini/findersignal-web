# FIN-20 Execution Acceptance Checklist (Sections 4-15)

Owner: Product Owner  
Last Updated: 2026-03-16  
Related Issues: FIN-20, FIN-21, FIN-22, FIN-23, FIN-26

## 1) Purpose

Convert FIN-20 sections 4-15 into a release-gating, binary checklist for Design, Engineering, and Growth.

Pass rule: all `Required for MVP` items must be `PASS` before declaring FIN-20 execution complete.

## 2) Section-by-Section Acceptance Matrix

| FIN-20 Section | Requirement | Required for MVP | Primary Owner | Pass/Fail Test |
|---|---|---|---|---|
| 4 Commercial website structure | Public sitemap includes Home, How it works, What you get, Pricing, FAQ, Login, Sign up | Yes | Design + Engineering | All listed pages are routable and linked in header/footer nav |
| 5 Home page spec | Hero communicates transformation + mechanism + CTA; includes product visual and trust/problem/how-it-works/outputs sections | Yes | Design | Content and layout QA confirms all required sections present and in defined order |
| 6 How it works page | Explains input, signal analysis, evidence/scoring, opportunity generation, Product Brief, Launch Pack | Yes | Design + Engineering | QA checklist confirms six mechanism sections and trust explanation present |
| 7 What you get page | Clearly shows Demand Map, Opportunity Board, Product Brief, Launch Pack outputs | Yes | Design + Engineering | Output cards render with sample real run payload and correct labels |
| 8 Pricing page | Trial/Free and Pro tiers are clear; unlocks/limits visible | Yes | Growth + Design | Pricing table exposes included/excluded features and CTA paths |
| 9 Signup and conversion flow | Signup before analysis persistence; first value shown before hard paywall | Yes | Engineering + Growth | Funnel telemetry confirms `signup_completed` can lead to `first_value_seen` without purchase |
| 10 App IA spec | App nav includes Dashboard/New Analysis/Runs/Saved Outputs/Account-Billing with organized states | Yes | Engineering | Route and nav integration tests pass across desktop/mobile |
| 11 Payment and paywall | Paywall triggers only on full Brief/Launch Pack/save/export/rerun beyond free allowance after first value | Yes | Engineering + Growth | Trigger tests show no pre-value paywall and correct post-value lock behavior |
| 12 Expected visual design | Product feels premium, clear, trustworthy; strong hierarchy and scanability | Yes | Design | Design QA and heuristic review pass with no major hierarchy/readability defects |
| 13 What not to do | No CSV-primary flow, no pre-value paywall, no mock-only primary path, no evidence-free outputs | Yes | Product + Engineering | Negative tests validate each prohibited behavior does not occur in production mode |
| 14 Relationship with other docs | FIN-5/FIN-6/FIN-8 remain authoritative in their domains; FIN-20 governs website/funnel/IA/billing logic | Yes | Product Owner | Traceability map links each implemented requirement to governing spec |
| 15 Acceptance criteria summary | Landing, pricing, signup/login, trial entry, dashboard, analysis flow, organized results, post-value paywall, website/app relation all complete | Yes | Product Owner | Final release checklist has no open blockers and all prior rows pass |

## 3) Cross-Document Dependency Map

- FIN-21 satisfies FIN-20 section 10 and app-side portions of sections 9, 11, 15.
- FIN-22 satisfies FIN-20 pricing/signup/paywall logic in sections 8, 9, 11, 15.
- FIN-23 satisfies FIN-20 evidence and non-mock requirements in sections 13 and 15.
- FIN-6 remains source of truth for component/state interaction details.
- FIN-5 remains source of truth for evidence rubric, thresholds, explainability quality.

## 4) Implementation Order (Execution Sequence)

1. Foundation: finalize FIN-21 route/nav shell and run-state model.
2. Trust path: implement FIN-23 real connector + provenance enforcement in primary run flow.
3. Monetization path: implement FIN-22 auth/trial/paywall logic after first-value event.
4. Commercial completion: align public pages (sections 4-8) to funnel instrumentation and CTA routing.
5. Release gate: run this full matrix with Product/Design/Engineering/Growth sign-off.

## 5) Evidence Package Required for FIN-20 Sign-Off

- Route inventory screenshots/video for website and app IA.
- Analytics export for signup -> first value -> paywall -> upgrade steps.
- Test report for prohibited behaviors (section 13).
- Provenance sample set proving ranked outputs are evidence-backed.
- Product QA checklist with explicit PASS/FAIL on each row above.
