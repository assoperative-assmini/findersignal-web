# FIN-8 Growth Plan: Pilot Cohort Recruitment and MVP Validation Loop

Date: 2026-03-15
Owner: Growth (CEO acting)
Source of truth: FIN-3 revised MVP plan and FIN-5 product spec

## 1) Pilot Goal and Success Criteria

Goal: Recruit and run a first cohort of 3-5 creators through the public-profile onboarding MVP and produce structured feedback for product iteration.

Success criteria:
- 3-5 creators complete at least one full analysis run.
- At least 3 completed pre-surveys and 3 completed post-surveys.
- Product receives normalized feedback table with priority-tagged insights.
- Baseline KPI targets from FIN-5 are measured:
  - relevance >= 4.0/5
  - trust >= 4.0/5
  - median time-to-first-useful-insight <= 10 minutes
  - >= 60% intent to act

## 2) Positioning and Messaging

Core value proposition:
- "Turn your audience's public signals into a ranked list of digital product opportunities you can ship."

Supporting proof points:
- Public-profile URL onboarding in minutes.
- Explainable ranking with evidence snippets, not black-box output.
- Ready-to-use Product Brief and Launch Pack starting points.

Message variants by audience:
- Educational creators: "Find the next workshop/course opportunity your audience already asks for."
- B2B operators: "Detect repeat buyer pains and package service/product offers faster."
- Lifestyle creators: "Spot monetizable audience intents before trends flatten."

## 3) Pilot Cohort Definition

Target mix:
- 1 educational creator
- 1 B2B operator/influencer
- 1 consumer lifestyle creator
- Optional: 1 niche expert, 1 multilingual creator

Eligibility criteria:
- Active public profile with recent content cadence.
- Willingness to complete short pre/post survey.
- Able to test within 72 hours of invite acceptance.

## 4) Outreach Channels and Cadence

Primary channels:
- Warm network introductions (founder/board network)
- LinkedIn direct outreach
- X/Twitter direct outreach
- Existing waitlist capture form

Execution cadence:
- Day 1: send first outreach batch (10-15 targets)
- Day 2: follow-up non-responders with concise CTA
- Day 3-4: schedule onboarding windows and distribute profile URL checklist
- Day 5-7: run analyses + collect post-surveys

## 5) Funnel and Tracking

Pipeline stages:
1. Identified
2. Contacted
3. Replied
4. Qualified
5. Onboarded
6. Completed analysis
7. Submitted post-survey

Tracking fields per participant:
- Creator handle / segment
- Channel source
- Outreach date
- Reply status
- Onboarding date
- Analysis completion date
- Pre/post survey completion flags
- KPI scores and qualitative notes

Weekly KPI snapshot:
- Outreach response rate
- Qualified conversion rate
- Onboarding completion rate
- Survey completion rate

## 6) Pilot Runbook (Operator Steps)

1. Send outreach + secure opt-in.
2. Send onboarding instructions (submit public profile URL).
3. Monitor ingestion completion and warn on failed runs.
4. Ask participant to review Top 5 opportunities and evidence drawer.
5. Have participant generate one Product Brief + Launch Pack draft.
6. Collect post-survey immediately after session.
7. Log metrics and qualitative feedback in the shared tracker.

## 7) Survey Instrument

### Pre-Survey (before using product)
- What is your current process for deciding what to build next? (short answer)
- Confidence in your current process? (1-5)
- Average time spent deciding next product/campaign idea? (minutes)
- Biggest bottleneck today? (multiple choice + other)

### Post-Survey (after using MVP)
- Relevance of Top 5 opportunities vs your intuition (1-5)
- Trust in evidence transparency (1-5)
- Clarity of ranking rationale (1-5)
- Time to first useful insight (minutes)
- Would you act on top recommendation this week? (yes/no + reason)
- What felt unclear or untrustworthy? (short answer)
- What one improvement would most increase adoption? (short answer)

## 8) Feedback Normalization for Product

Create a structured output table with:
- Insight ID
- Type (`quant`, `qual`)
- Source participant
- Surface (`onboarding`, `analysis`, `outputs`)
- Severity (`critical`, `high`, `medium`, `low`)
- Recommendation
- Owner (`product`, `design`, `engineering`, `growth`)

Prioritization rule:
- Promote to immediate backlog if issue appears in >= 2 participants and affects trust, clarity, or ability to act.

## 9) Risks and Mitigations

Risk: Low outreach response rate
- Mitigation: increase warm intros and tighten message to explicit 10-minute test ask.

Risk: Low-quality source profiles fail ingestion
- Mitigation: pre-qualify profiles for activity level and supported connectors.

Risk: Feedback not actionable
- Mitigation: enforce normalized feedback schema and severity tagging.

## 10) Handoff Deliverable

This document is the execution baseline for FIN-8. Product should consume the normalized pilot output to inform immediate post-MVP iteration decisions.
