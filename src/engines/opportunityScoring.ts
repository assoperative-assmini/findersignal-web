import { createHash } from "node:crypto";
import type { NormalizedSignal, Opportunity, OpportunityScoreBreakdown } from "../types/domain.js";

const weights = {
  frequency: 0.25,
  painIntensity: 0.2,
  outcomeClarity: 0.15,
  purchaseCloseness: 0.15,
  packagingEase: 0.1,
  audienceFit: 0.1,
  expansionPotential: 0.05
};

const clusterRules = [
  { key: "audience monetization", terms: /(price|pay|undercharg|ticket|launch|email|selling|offer|comments|audience|convert|workflow|lost|stuck|roadmap|first)/i, format: "template" as const },
  { key: "proof and positioning", terms: /(examples|proof|clarity|promise|value|position)/i, format: "checklist" as const }
];

function clamp(n: number): number {
  return Math.max(0, Math.min(1, n));
}

function scoreBreakdown(signals: NormalizedSignal[]): OpportunityScoreBreakdown {
  const freq = clamp(signals.length / 8);
  const pain = clamp(signals.filter((s) => s.signalType === "pain").length / Math.max(signals.length, 1));
  const clarity = clamp(signals.filter((s) => /(template|checklist|steps|examples|roadmap)/i.test(s.text)).length / Math.max(signals.length, 1));
  const purchase = clamp(signals.reduce((sum, s) => sum + s.intentToBuy, 0) / Math.max(signals.length, 1));
  const packaging = clamp(signals.filter((s) => /(template|pdf|checklist|mini course|workshop)/i.test(s.text)).length / Math.max(signals.length, 1));
  const fit = clamp(signals.filter((s) => /(creator|audience|offer|content)/i.test(s.text)).length / Math.max(signals.length, 1));
  const expansion = clamp(signals.filter((s) => /(bundle|membership|course|roadmap)/i.test(s.text)).length / Math.max(signals.length, 1));

  return {
    frequency: Number(freq.toFixed(3)),
    painIntensity: Number(pain.toFixed(3)),
    outcomeClarity: Number(clarity.toFixed(3)),
    purchaseCloseness: Number(purchase.toFixed(3)),
    packagingEase: Number(packaging.toFixed(3)),
    audienceFit: Number(fit.toFixed(3)),
    expansionPotential: Number(expansion.toFixed(3))
  };
}

function weightedScore(breakdown: OpportunityScoreBreakdown): number {
  return Number((
    breakdown.frequency * weights.frequency +
    breakdown.painIntensity * weights.painIntensity +
    breakdown.outcomeClarity * weights.outcomeClarity +
    breakdown.purchaseCloseness * weights.purchaseCloseness +
    breakdown.packagingEase * weights.packagingEase +
    breakdown.audienceFit * weights.audienceFit +
    breakdown.expansionPotential * weights.expansionPotential
  ).toFixed(3));
}

function summarizeFactor(name: string, value: number): string {
  if (value >= 0.8) return `${name} is very strong in this cluster.`;
  if (value >= 0.6) return `${name} is solid and contributes to rank confidence.`;
  if (value >= 0.4) return `${name} is mixed and may require manual review.`;
  return `${name} is weak; treat this signal cautiously.`;
}

function freshnessStamp(signals: NormalizedSignal[]): string {
  const timestamps = signals
    .map((signal) => Date.parse(signal.timestamp))
    .filter((value) => !Number.isNaN(value))
    .sort((a, b) => a - b);
  if (timestamps.length === 0) {
    return "unknown";
  }
  const start = new Date(timestamps[0]).toISOString().slice(0, 10);
  const end = new Date(timestamps[timestamps.length - 1]).toISOString().slice(0, 10);
  return `${start} to ${end}`;
}

export function buildTopOpportunities(
  signals: NormalizedSignal[],
  topN = 5
): { topOpportunities: Opportunity[]; backlogOpportunities: Opportunity[] } {
  const buckets = new Map<string, { format: Opportunity["recommendedFormat"]; signals: NormalizedSignal[] }>();

  for (const signal of signals) {
    const matched = clusterRules.find((rule) => rule.terms.test(signal.text));
    const key = matched?.key ?? "audience monetization";
    const format = matched?.format ?? "workshop";
    const bucket = buckets.get(key) ?? { format, signals: [] };
    bucket.signals.push(signal);
    buckets.set(key, bucket);
  }

  const opportunities: Opportunity[] = [];
  for (const [cluster, data] of buckets.entries()) {
    const breakdown = scoreBreakdown(data.signals);
    const score = weightedScore(breakdown);
    const id = createHash("md5").update(`${cluster}:${data.signals.length}`).digest("hex").slice(0, 10);
    const evidenceCount = data.signals.length;
    const uniqueDates = new Set(data.signals.map((signal) => signal.timestamp.slice(0, 10))).size;
    const uniqueVoices = new Set(data.signals.map((signal) => signal.voiceId)).size;
    const confidence = Number((0.6 + Math.min(0.35, data.signals.length * 0.04)).toFixed(3));
    const meetsThresholds =
      evidenceCount >= 8 &&
      uniqueDates >= 2 &&
      uniqueVoices >= 2 &&
      confidence >= 0.6;

    const factorRationales: Opportunity["factorRationales"] = {
      frequency: summarizeFactor("Frequency", breakdown.frequency),
      painIntensity: summarizeFactor("Pain intensity", breakdown.painIntensity),
      outcomeClarity: summarizeFactor("Outcome clarity", breakdown.outcomeClarity),
      purchaseCloseness: summarizeFactor("Purchase proximity", breakdown.purchaseCloseness),
      packagingEase: summarizeFactor("Packaging ease", breakdown.packagingEase),
      audienceFit: summarizeFactor("Audience fit", breakdown.audienceFit),
      expansionPotential: summarizeFactor("Expansion potential", breakdown.expansionPotential)
    };

    opportunities.push({
      id,
      cluster,
      rank: null,
      status: meetsThresholds ? "ranked" : "insufficient_evidence",
      recommendedFormat: data.format,
      score,
      confidence,
      evidenceCount,
      freshnessStamp: freshnessStamp(data.signals),
      estimated: evidenceCount < 8,
      thresholdCompliance: {
        evidenceCount: evidenceCount >= 8,
        uniqueDates: uniqueDates >= 2,
        uniqueVoices: uniqueVoices >= 2,
        confidence: confidence >= 0.6
      },
      evidence: data.signals.slice(0, 5).map((signal) => ({
        source: signal.source,
        quote: signal.text,
        contentHash: createHash("sha1").update(`${signal.source.itemId}:${signal.text}`).digest("hex").slice(0, 12),
        timestamp: signal.timestamp
      })),
      breakdown,
      factorRationales,
      rankSummary: ""
    });
  }

  const sorted = opportunities.sort((a, b) => b.score - a.score);
  const ranked = sorted.filter((opp) => opp.status === "ranked").slice(0, topN);
  const backlog = sorted.filter((opp) => opp.status === "insufficient_evidence");
  const updateRankSummary = (opp: Opportunity, rank: number | null): Opportunity => {
    const topDrivers = (Object.entries(opp.breakdown) as Array<[keyof OpportunityScoreBreakdown, number]>)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([name]) => name)
      .join(", ");
    const weakest = (Object.entries(opp.breakdown) as Array<[keyof OpportunityScoreBreakdown, number]>)
      .sort((a, b) => a[1] - b[1])[0]?.[0] ?? "evidence quality";
    return {
      ...opp,
      rank,
      rankSummary: `Top drivers: ${topDrivers}. Constraint: ${weakest}.`
    };
  };

  return {
    topOpportunities: ranked.map((opp, index) => updateRankSummary(opp, index + 1)),
    backlogOpportunities: backlog.map((opp) => updateRankSummary(opp, null))
  };
}
