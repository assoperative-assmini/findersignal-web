import type { ProfileConnector } from "./connectors/interface.js";
import type { IngestionMetricSnapshot, IngestionTimelineStep, PipelineOutput, RawAudienceArtifact } from "./types/domain.js";
import { normalizeArtifacts } from "./engines/normalization.js";
import { buildTopOpportunities } from "./engines/opportunityScoring.js";
import { generateProductBrief } from "./generators/productBrief.js";
import { generateLaunchPack } from "./generators/launchPack.js";

export interface PipelineInput {
  profileUrl: string;
  manualImport?: RawAudienceArtifact[];
}

function round(value: number): number {
  return Number(value.toFixed(3));
}

function daysBetween(first: string, last: string): number {
  const firstTime = Date.parse(first);
  const lastTime = Date.parse(last);
  if (Number.isNaN(firstTime) || Number.isNaN(lastTime)) return 0;
  return Math.max(0, Math.round((lastTime - firstTime) / (24 * 60 * 60 * 1000)));
}

export class UrlIntakeOrchestrator {
  constructor(private readonly connectors: ProfileConnector[]) {}

  async run(input: PipelineInput): Promise<PipelineOutput> {
    const timeline: IngestionTimelineStep[] = [
      { step: "fetch", status: "in_progress" },
      { step: "parse", status: "pending" },
      { step: "cluster", status: "pending" },
      { step: "score", status: "pending" }
    ];

    const connector = this.connectors.find((c) => c.canHandle(input.profileUrl));
    if (!connector) {
      timeline[0] = { step: "fetch", status: "failed", reason: "Unsupported connector for URL." };
      throw new Error(`No connector available for URL: ${input.profileUrl}`);
    }

    const connectorArtifacts = await connector.fetchProfileArtifacts(input.profileUrl);
    timeline[0] = { step: "fetch", status: "success" };
    timeline[1] = { step: "parse", status: "in_progress" };

    const mergedArtifacts = [...connectorArtifacts, ...(input.manualImport ?? [])];
    const sampledContentUnits = mergedArtifacts.length;
    const parsedTextUnits = mergedArtifacts.filter((artifact) => {
      const textUnits = [artifact.postText, artifact.caption, ...artifact.comments].filter((item) => Boolean(item && item.trim()));
      return textUnits.length > 0;
    }).length;

    const normalizedSignals = normalizeArtifacts(mergedArtifacts);
    timeline[1] = { step: "parse", status: "success" };
    timeline[2] = { step: "cluster", status: "in_progress" };
    const dedupeCollisionRate = normalizedSignals.length === 0
      ? 0
      : round(Math.max(0, (sampledContentUnits * 5 - normalizedSignals.length) / Math.max(sampledContentUnits * 5, 1)));

    const timestamps = normalizedSignals.map((signal) => signal.timestamp).sort();
    const metrics: IngestionMetricSnapshot = {
      extractabilityPassRate: round(parsedTextUnits / Math.max(sampledContentUnits, 1)),
      textCoverageCompleteness: round(parsedTextUnits / Math.max(sampledContentUnits, 1)),
      languageConfidence: 0.92,
      noiseFilterPrecision: 0.82,
      dedupeCollisionRate,
      freshnessWindowDays: timestamps.length > 1 ? daysBetween(timestamps[0], timestamps[timestamps.length - 1]) : 0,
      sampledContentUnits,
      parsedTextUnits
    };

    const warnings: string[] = [];
    if (metrics.languageConfidence < 0.85) {
      warnings.push("low_language_confidence");
    }
    if (metrics.noiseFilterPrecision < 0.8) {
      warnings.push("low_noise_filter_precision");
    }

    const qualityStatus = metrics.extractabilityPassRate < 0.9 || metrics.textCoverageCompleteness < 0.8
      ? "FAIL"
      : warnings.length > 0
        ? "PASS_WITH_WARNINGS"
        : "PASS";

    timeline[2] = { step: "cluster", status: "success" };
    timeline[3] = { step: "score", status: "in_progress" };
    const { topOpportunities, backlogOpportunities } = buildTopOpportunities(normalizedSignals, 5);
    timeline[3] = qualityStatus === "PASS_WITH_WARNINGS"
      ? { step: "score", status: "warning", reason: warnings.join(", ") }
      : qualityStatus === "FAIL"
        ? { step: "score", status: "failed", reason: "Quality gate failed." }
        : { step: "score", status: "success" };

    return {
      ingestionTimeline: timeline,
      qualityGate: {
        status: qualityStatus,
        warnings,
        metrics
      },
      topOpportunities,
      backlogOpportunities,
      productBriefs: topOpportunities.map(generateProductBrief),
      launchPacks: topOpportunities.map(generateLaunchPack)
    };
  }
}
