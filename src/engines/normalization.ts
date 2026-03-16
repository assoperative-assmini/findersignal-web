import type { NormalizedSignal, RawAudienceArtifact } from "../types/domain.js";

const spamPattern = /(free followers|crypto giveaway|dm for promo)/i;
const painPattern = /(lost|cannot|can't|stuck|need|problem|do not know|don't know|frustrat)/i;
const desirePattern = /(want|would buy|looking for|wish|could use)/i;
const objectionPattern = /(too expensive|not sure|confused|doubt|hard to trust)/i;

function classifySignalType(text: string): NormalizedSignal["signalType"] {
  if (objectionPattern.test(text)) return "objection";
  if (desirePattern.test(text)) return "desire";
  return "pain";
}

function normalizeText(text: string): string {
  return text.replace(/\s+/g, " ").trim().toLowerCase();
}

function intentScore(text: string): number {
  if (/(buy|pay|offer|price|launch)/i.test(text)) return 0.9;
  if (/(need|want|template|checklist)/i.test(text)) return 0.7;
  return 0.4;
}

function urgencyScore(text: string): number {
  if (/(today|now|this week|next month|urgent)/i.test(text)) return 0.85;
  if (/(soon|first|roadmap)/i.test(text)) return 0.65;
  return 0.45;
}

export function normalizeArtifacts(artifacts: RawAudienceArtifact[]): NormalizedSignal[] {
  const out: NormalizedSignal[] = [];

  for (const artifact of artifacts) {
    const baseTimestamp = artifact.publishedAt ?? new Date().toISOString();
    const fragments = [artifact.postText ?? "", artifact.caption ?? "", ...artifact.comments]
      .map(normalizeText)
      .filter(Boolean)
      .filter((line) => !spamPattern.test(line));

    for (const [index, text] of fragments.entries()) {
      if (!painPattern.test(text) && !desirePattern.test(text) && !objectionPattern.test(text)) {
        continue;
      }
      out.push({
        source: artifact.source,
        text,
        timestamp: baseTimestamp,
        voiceId: artifact.commentVoices?.[Math.max(0, index - 2)] ?? `${artifact.source.itemId}-voice-${index}`,
        signalType: classifySignalType(text),
        intentToBuy: intentScore(text),
        urgency: urgencyScore(text),
        confidence: 0.8
      });
    }
  }

  return dedupeSignals(out);
}

function dedupeSignals(signals: NormalizedSignal[]): NormalizedSignal[] {
  const seen = new Set<string>();
  const deduped: NormalizedSignal[] = [];

  for (const signal of signals) {
    const key = `${signal.source.itemId}:${signal.text}`;
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(signal);
  }

  return deduped;
}
