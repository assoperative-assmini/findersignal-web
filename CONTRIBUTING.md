# Contributing

## Branching

- Default branch: `main`
- Create feature branches from `main`
- Open pull requests for review before merge

## Required Validation

Run before opening a PR:

```bash
npm run build
npm test
```

## Scope Control

- Do not expand product scope during repo migration and design implementation phases.
- Keep FIN-20, FIN-5, and FIN-6 as governing references for requirements and UX decisions.
- Record migration-impacting changes in `docs/repo-migration-notes.md`.
