# FS New Analysis v1.0

## Purpose
Guide user from URL submission through ingestion with clear progress and recovery actions.

## Layout Contract
Desktop:
- Input panel on top
- Status timeline below
- Inline warning/error panels

Mobile:
- Input first
- Timeline in compact vertical mode
- Sticky retry action on failed state

## Required Components
- `UrlInputCard`
- `StatusTimeline`
- `StatusBanner`
- `RetryActionBar`

## State Machine
- `empty`
- `valid`
- `invalid`
- `unsupported`
- `running`
- `partial`
- `failed`
- `complete`

## Behavior Rules
- CTA disabled until URL passes validation.
- Failed state must preserve original URL and context.
- Partial state carries warning banner into results.

## Traceability
- FIN-20: Sections 3, 9, 12
- FIN-5: quality gate and recovery requirements
- FIN-6: Flow A/B and state-level contracts
