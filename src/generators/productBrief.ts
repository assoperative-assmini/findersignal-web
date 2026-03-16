import type { Opportunity, ProductBrief } from "../types/domain.js";

const titleByCluster: Record<string, string> = {
  pricing: "Price With Confidence Kit",
  launch: "Fast Launch Playbook",
  research: "Audience-to-Offer Blueprint",
  clarity: "First Digital Product Roadmap",
  misc: "Creator Revenue Sprint"
};

export function generateProductBrief(opportunity: Opportunity): ProductBrief {
  const workingTitle = titleByCluster[opportunity.cluster] ?? titleByCluster.misc;

  return {
    opportunityId: opportunity.id,
    basedOnOpportunityLabel: `Based on Opportunity #${opportunity.rank ?? "unranked"}`,
    workingTitle,
    promise: `Go from repeated audience signals to a sellable ${opportunity.recommendedFormat} in days, not weeks.`,
    transformation: "Turn noisy comments and recurring objections into one focused offer with clear positioning and pricing.",
    outline: [
      "Signal snapshot and demand map",
      "Core problem and promised outcome",
      `Offer architecture for ${opportunity.recommendedFormat}`,
      "Pricing ladder and objection handling",
      "First 7-day launch execution"
    ],
    pricing: {
      lowTicket: 39,
      midTicket: 99,
      premiumLight: 249
    }
  };
}
