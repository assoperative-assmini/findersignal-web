# FIN-28 Implementation Notes

## Route architecture
- Marketing website routes: `/`, `/how-it-works`, `/what-you-get`, `/pricing`, `/faq`, `/login`, `/signup`
- App routes: `/app/dashboard`, `/app/new-analysis`, `/app/runs`, `/app/saved-outputs`, `/app/account-billing`
- Server route mapping is defined in `src/web/server.ts` via `pageRoutes`.

## FIN-20 section mapping
- Section 4.1 (public sitemap): implemented by explicit public route pages in `public/*.html` and server mapping in `src/web/server.ts`.
- Section 5 (home page): implemented in `public/index.html` with hero, trust strip, problem, mechanism, outputs, pricing teaser, FAQ teaser, and CTA.
- Section 6 (how it works): implemented in `public/how-it-works.html`.
- Section 7 (what you get): implemented in `public/what-you-get.html`.
- Section 8 (pricing page): implemented in `public/pricing.html`.
- Section 9 (signup + conversion entry): login/signup entry routes implemented in `public/login.html` and `public/signup.html` with session stub logic in `public/site.js`.
- Section 10.1 (app navigation IA): app shell nav implemented across app pages and analysis route.
- Section 10.2 (dashboard surface): implemented in `public/app-dashboard.html`.
- Section 10.3 (new analysis flow): existing analysis UX preserved and routed at `public/app-new-analysis.html` using existing runtime script `public/app.js`.
- Section 10.5 (runs/history surface): route and UI surface implemented in `public/app-runs.html`.
- Section 10.6 (account/billing surface): route and UI surface implemented in `public/app-account-billing.html`.
- Section 15 (clear marketing/app relationship): enforced by route split and auth-boundary stubs in `public/site.js` plus route mapping in `src/web/server.ts`.

## Scope boundary for FIN-29
- Session/auth, trial gating, paywall enforcement, run persistence, and billing integrations remain implementation-critical in FIN-29.
