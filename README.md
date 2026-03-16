# FinderSignal Web

Dedicated repository for the FinderSignal commercial website and app implementation.

## Source of Truth Specs

Use these documents as the governing references:

- FIN-20: `plans/FIN-20_execution-acceptance-checklist.md`
- FIN-5: `plans/FIN-5_product_spec_public_profile_onboarding.md`
- FIN-6: `plans/FIN-6_design_spec_mvp_ux_flows.md`

## Included Product Surfaces

- Marketing site
- Pricing page
- Signup/login flow
- Dashboard
- New analysis flow
- Results surfaces
- Product Brief
- Launch Pack

## Local Development

```bash
npm install
npm run build
npm test
npm start
```

## Scripts

- `npm run build`: TypeScript compile check
- `npm test`: node test runner against `test/**/*.test.ts`
- `npm start`: run web server from `src/web/server.ts`
- `npm run demo`: run CLI demo flow

## Architecture Snapshot

- `src/connectors/*`: platform-agnostic connector interface and mock public connector
- `src/engines/normalization.ts`: cleanup, dedupe, signal extraction
- `src/engines/opportunityScoring.ts`: clustering + explainable scoring
- `src/ingestionPipeline.ts`: orchestrator from URL input to outputs
- `src/generators/*`: Product Brief and Launch Pack builders
