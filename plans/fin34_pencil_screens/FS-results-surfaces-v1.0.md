# FS Results Surfaces v1.0

## Purpose
Expose evidence-backed opportunities and bridge to Product Brief and Launch Pack creation.

## Layout Contract
Desktop:
- Left: Demand Map
- Right: Opportunity Board
- Evidence drawer overlays right side

Mobile:
- Demand Map above Opportunity Board
- Evidence opens full-screen sheet

## Required Components
- `DemandMap`
- `OpportunityCard`
- `FactorBars`
- `EvidenceDrawer`
- `ProductBriefPanel`
- `LaunchPackPanel`

## States
Demand Map:
- loading, ready, empty/noisy, error

Opportunity Board:
- loading, ready, insufficient_evidence, error

Outputs:
- loading, ready/editable, error+regenerate

## Behavior Rules
- Cluster selection filters board items.
- Opportunity card must show all 7 factors + one-line rationale.
- Product Brief and Launch Pack include `Based on Opportunity #X`.

## Accessibility Rules
- Rank, score, evidence count require explicit ARIA labels.
- Meaning must not rely on color only.

## Traceability
- FIN-20: Sections 7, 12, 13
- FIN-5: evidence thresholds and scoring transparency
- FIN-6: Flow C/D, evidence drawer behavior, mobile sheet pattern
