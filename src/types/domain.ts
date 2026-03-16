export type SourcePlatform = "instagram" | "tiktok" | "youtube" | "x" | "reddit" | "manual";

export interface SourceRef {
  platform: SourcePlatform;
  profileUrl?: string;
  itemId: string;
  connectorId?: string;
}

export interface RawAudienceArtifact {
  source: SourceRef;
  postText?: string;
  caption?: string;
  comments: string[];
  commentVoices?: string[];
  publishedAt?: string;
  engagement?: {
    likes?: number;
    replies?: number;
    saves?: number;
  };
}

export interface NormalizedSignal {
  source: SourceRef;
  text: string;
  timestamp: string;
  voiceId: string;
  signalType: "pain" | "desire" | "objection";
  intentToBuy: number;
  urgency: number;
  confidence: number;
}

export interface IngestionMetricSnapshot {
  extractabilityPassRate: number;
  textCoverageCompleteness: number;
  languageConfidence: number;
  noiseFilterPrecision: number;
  dedupeCollisionRate: number;
  freshnessWindowDays: number;
  sampledContentUnits: number;
  parsedTextUnits: number;
}

export type QualityGateStatus = "PASS" | "PASS_WITH_WARNINGS" | "FAIL";

export interface IngestionQualityGate {
  status: QualityGateStatus;
  warnings: string[];
  metrics: IngestionMetricSnapshot;
}

export interface IngestionTimelineStep {
  step: "fetch" | "parse" | "cluster" | "score";
  status: "pending" | "in_progress" | "success" | "warning" | "failed";
  reason?: string;
}

export interface OpportunityEvidenceItem {
  source: SourceRef;
  quote: string;
  contentHash: string;
  timestamp: string;
}

export interface OpportunityScoreBreakdown {
  frequency: number;
  painIntensity: number;
  outcomeClarity: number;
  purchaseCloseness: number;
  packagingEase: number;
  audienceFit: number;
  expansionPotential: number;
}

export interface Opportunity {
  id: string;
  cluster: string;
  rank: number | null;
  status: "ranked" | "insufficient_evidence";
  recommendedFormat: "pdf" | "mini_course" | "bundle" | "checklist" | "template" | "membership" | "workshop";
  score: number;
  confidence: number;
  evidenceCount: number;
  freshnessStamp: string;
  estimated: boolean;
  thresholdCompliance: {
    evidenceCount: boolean;
    uniqueDates: boolean;
    uniqueVoices: boolean;
    confidence: boolean;
  };
  evidence: OpportunityEvidenceItem[];
  breakdown: OpportunityScoreBreakdown;
  factorRationales: Record<keyof OpportunityScoreBreakdown, string>;
  rankSummary: string;
}

export interface ProductBrief {
  opportunityId: string;
  basedOnOpportunityLabel: string;
  workingTitle: string;
  promise: string;
  transformation: string;
  outline: string[];
  pricing: {
    lowTicket: number;
    midTicket: number;
    premiumLight: number;
  };
}

export interface LaunchPack {
  opportunityId: string;
  basedOnOpportunityLabel: string;
  landingOutline: string[];
  emailSequence: string[];
  salesPostIdeas: string[];
  leadMagnet: string;
  cta: string;
}

export interface PipelineOutput {
  ingestionTimeline: IngestionTimelineStep[];
  qualityGate: IngestionQualityGate;
  topOpportunities: Opportunity[];
  backlogOpportunities: Opportunity[];
  productBriefs: ProductBrief[];
  launchPacks: LaunchPack[];
}
