# FS Dashboard v1.0

## Purpose
Provide fast re-entry into analysis, runs, and saved outputs with clear usage status.

## Layout Contract
Desktop:
- Left rail navigation
- Main content with 2-column modules

Modules:
- Last run summary
- Recent opportunities
- Usage and trial status
- Quick actions

Mobile:
- Bottom tab nav
- Modules stacked, trial status pinned near top

## Required Components
- `AppShell`
- `SideNav`
- `BottomTabNav`
- `RunSummaryCard`
- `OpportunityMiniList`
- `UsageMeter`
- `QuickActionRow`

## States
- loading
- empty history
- ready
- error + retry

## Copy Rules
- Show practical next actions (`Run new analysis`, `Open last run`).
- Avoid technical jargon; prioritize outcome language.

## Traceability
- FIN-20: Sections 12, 15
- FIN-5: usage and history continuity
- FIN-6: responsive nav and accessibility semantics
