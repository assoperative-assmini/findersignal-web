# FIN-20. Website and Conversion Funnel Spec
## FinderSignal

## 1. Objective
Define the commercial website and conversion funnel for FinderSignal so it stops feeling like a technical demo and becomes a sellable SaaS product.

This document covers:
- landing page
- commercial page architecture
- value proposition
- pricing
- signup
- trial
- paywall
- relationship between marketing site and app

This document does **not replace**:
- FIN-5 Product Spec
- FIN-6 Design Spec
- FIN-8 Growth Pilot Plan

It complements them.

## 2. Current problem
FinderSignal already has a clear product thesis, but the web experience is not yet structured as a commercial product.

What is missing today:
- a landing page that explains value in seconds
- a clear pricing page
- a registration and payment strategy
- a clear separation between marketing site and app
- a dashboard and results structure
- a visual narrative that makes the product investable and desirable

## 3. Funnel principle
FinderSignal should not charge before showing value.

### Recommended funnel
1. user lands on the website
2. understands what FinderSignal does
3. sees what outputs they will get
4. clicks CTA
5. creates account
6. runs first analysis
7. sees initial value
8. hits paywall or plan limit
9. converts to paid

### Why
This product sells:
- clarity
- discovery
- actionable intelligence

That sells better **after** a first proof of value.

## 4. Commercial website structure

### 4.1 Sitemap
Public site pages:
- Home
- How it works
- What you get
- Pricing
- FAQ
- Login
- Sign up

Optional later:
- Use cases
- Blog / Resources
- Compare page
- Waitlist / Demo

## 5. Home page spec

### 5.1 Objective
Explain in seconds:
- what FinderSignal does
- who it is for
- what the user gets
- why it is different
- what the next step is

### 5.2 Hero section
#### Headline
Must communicate transformation, not features.

Base example:
**Turn audience noise into credible product bets.**

Alternatives:
- **Discover what your audience is already asking you to sell.**
- **Find the digital product your audience already wants.**
- **From public audience signals to sellable digital products.**

#### Subheadline
Explain the mechanism.

Example:
**Paste a public creator profile URL and get a Demand Map, ranked product opportunities, a Product Brief, and launch-ready outputs in one flow.**

#### Primary CTA
**Try FinderSignal**

#### Secondary CTA
**See how it works**

#### Hero visual
Must not be abstract.
It should show the product.

Show:
- URL input
- Demand Map
- Opportunity Board
- Product Brief preview

### 5.3 Trust strip
Short text under the hero:
- Signal-backed recommendations
- Transparent scoring
- Evidence-backed opportunities
- Built for creators and digital experts

### 5.4 Problem section
Title:
**Most creators guess what to sell.**

Explain that creators:
- have an audience
- get questions
- see comments
- but do not translate that into sellable products

Bullets:
- too many signals, no structure
- hard to know what people would actually buy
- content performs, but monetization stays fuzzy
- product ideas are often intuition-first, not evidence-first

### 5.5 How it works section
Simple and visual.

#### Step 1
**Paste a public profile URL**

#### Step 2
**FinderSignal analyzes audience signals**

#### Step 3
**See your Demand Map and ranked opportunities**

#### Step 4
**Open a Product Brief and Launch Pack**

### 5.6 Outputs section
Title:
**What you get**

Cards or blocks:

#### Demand Map
Clusters of demand and repeated signals.

#### Opportunity Board
Top product opportunities with score and evidence.

#### Product Brief
Promise, transformation, modules, pricing.

#### Launch Pack
Landing outline, hooks, emails, and launch angles.

### 5.7 Why FinderSignal section
Title:
**Not another analytics dashboard**

Compare:

#### Traditional tools
- show metrics
- show engagement
- leave interpretation to you

#### FinderSignal
- extracts real audience signals
- clusters demand
- ranks opportunities
- gives product-ready outputs

### 5.8 Pricing teaser
Short block with 2 or 3 plans and CTA:
**See pricing**

### 5.9 FAQ teaser
Visible questions:
- Does FinderSignal need account access?
- Which platforms are supported?
- Are the opportunities generated from real evidence?
- Can I save my results?
- Do I need to pay before trying it?

### 5.10 Final CTA
**Run your first analysis**

## 6. How it works page

### Objective
Explain the mechanism in more depth without overwhelming the user.

Sections:
- Input
- Signal analysis
- Evidence and scoring
- Opportunity generation
- Product Brief
- Launch Pack

This page must answer:
- what is analyzed
- how it is transformed
- what the user gets
- why the user should trust the results

## 7. What you get page

### Objective
Show the outputs clearly.

Sections:
#### Demand Map
- cluster labels
- signal counts
- pain/desire patterns

#### Opportunity Board
- ranking
- score
- confidence
- evidence availability

#### Product Brief
- title
- promise
- transformation
- outline
- pricing ladder

#### Launch Pack
- launch angle
- landing outline
- email sequence
- hooks

## 8. Pricing page

### 8.1 Objective
The user should understand quickly:
- what they pay
- what gets unlocked
- what limitations each plan has

### 8.2 Recommended plans

#### Free / Trial
Includes:
- 1 analysis
- limited output preview
- partial Opportunity Board
- no export
- no history

Purpose:
show value before charging

#### Pro
Includes:
- full analysis
- full Opportunity Board
- Product Brief
- Launch Pack
- save runs
- export results
- history access

#### Team
Later:
- multiple creators
- collaboration
- shared workspace
- billing seats

### 8.3 Visual format
Simple, clear, premium comparison table.

## 9. Signup and conversion flow

### 9.1 Recommendation
**Do not charge before signup.**
**Do not charge before first value moment.**

### 9.2 Chosen flow
1. user clicks CTA
2. signs up
3. enters app
4. runs first analysis
5. sees partial value
6. paywall appears to unlock full outputs

### 9.3 What payment unlocks
- full Top 5 opportunities
- full Product Brief
- full Launch Pack
- export
- history
- reruns

## 10. App IA spec

### 10.1 Main navigation
The app should contain:
- Dashboard
- New Analysis
- Runs
- Saved Outputs
- Account / Billing

### 10.2 Dashboard
Objective:
make the product feel organized and real.

Must show:
- recent runs
- last analyzed profile
- opportunities generated
- saved outputs
- CTA for new analysis

### 10.3 New Analysis
Must allow:
- paste public URL
- validation
- analyze
- visible progress

States:
- empty
- valid
- invalid
- unsupported
- running
- partial
- complete

### 10.4 Results
Screens or panels:
- Demand Map
- Opportunity Board
- Evidence
- Product Brief
- Launch Pack

### 10.5 Runs / History
Must allow:
- viewing previous analyses
- reopening previous results
- comparing runs later
- reusing outputs

### 10.6 Account / Billing
Must show:
- current plan
- usage
- upgrade CTA
- billing state

## 11. Payment and paywall

### Final recommendation
**Signup first, payment after first value.**

### Why
FinderSignal does not sell a commodity.
It sells high-value insight.

The correct way to sell that is:
- demonstrate usefulness
- then charge for depth, persistence, and export

### Recommended paywall
Trigger when the user:
- tries to open the full Product Brief
- tries to open the full Launch Pack
- tries to save the run
- tries to export

## 12. Expected visual design

The commercial site and the app must feel:
- modern
- premium
- clear
- trustworthy
- with strong hierarchy
- less like a technical dashboard
- more like a high-category SaaS product

### Visual rules
- large and clean hero
- airy layout
- strong typography hierarchy
- highly organized cards
- easy-to-scan results
- design that communicates credibility, not experiment

## 13. What not to do
- do not make CSV the primary input in the website flow
- do not hide what the user gets
- do not charge before showing value
- do not use mocks in the main product path
- do not show pretty outputs without evidence
- do not build an abstract generic AI landing page

## 14. Relationship with other documents

### FIN-5
Still defines:
- evidence rubric
- thresholds
- score explainability
- onboarding rules

### FIN-6
Still defines:
- in-app UX
- states
- surfaces
- frontend handoff

### FIN-8
Still defines:
- pilot
- validation
- early feedback

### FIN-20
Now defines:
- website
- conversion funnel
- signup
- pricing
- dashboard IA
- billing logic

## 15. Acceptance criteria for FIN-20
This document is correctly implemented when the product has:
- a clear, sellable landing page
- a pricing page
- signup/login flow
- trial or clear free entry
- structured app dashboard
- new analysis flow
- organized results area
- paywall after first value
- clear relationship between marketing site and app

## 16. Next documents
After FIN-20, the next specs should be:
- **FIN-21 App Dashboard and Workspace Spec**
- **FIN-22 Auth, Trial, and Billing Spec**
- **FIN-23 Real Public Connector Spec**
