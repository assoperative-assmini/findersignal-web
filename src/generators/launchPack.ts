import type { LaunchPack, Opportunity } from "../types/domain.js";

export function generateLaunchPack(opportunity: Opportunity): LaunchPack {
  return {
    opportunityId: opportunity.id,
    basedOnOpportunityLabel: `Based on Opportunity #${opportunity.rank ?? "unranked"}`,
    landingOutline: [
      "Headline using explicit audience pain",
      "Problem amplification with evidence quotes",
      "Offer mechanism and what is included",
      "Outcome timeline and confidence builders",
      "Call to action"
    ],
    emailSequence: [
      "Email 1: The hidden cost of staying stuck",
      "Email 2: Why most creators misread audience demand",
      "Email 3: Case breakdown with before/after outcomes",
      "Email 4: Offer details, pricing and FAQ",
      "Email 5: Last-call with objection handling"
    ],
    salesPostIdeas: [
      "Short post: one audience comment that changed the offer",
      "Carousel: 3 signs your audience is already asking to buy",
      "Video: build a product from comments in 20 minutes"
    ],
    leadMagnet: "Demand Signal Audit Checklist",
    cta: "Start with the first module and launch your offer this week"
  };
}
