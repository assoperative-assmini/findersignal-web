import type { ProfileConnector } from "./interface.js";
import type { RawAudienceArtifact, SourcePlatform } from "../types/domain.js";
import { createHash } from "node:crypto";

const detectPlatform = (url: string): SourcePlatform => {
  if (url.includes("instagram.com")) return "instagram";
  if (url.includes("tiktok.com")) return "tiktok";
  if (url.includes("youtube.com") || url.includes("youtu.be")) return "youtube";
  if (url.includes("x.com") || url.includes("twitter.com")) return "x";
  if (url.includes("reddit.com")) return "reddit";
  return "manual";
};

export class MockPublicConnector implements ProfileConnector {
  readonly id = "mock_public";

  canHandle(url: string): boolean {
    return /^https:\/\//.test(url);
  }

  async fetchProfileArtifacts(url: string): Promise<RawAudienceArtifact[]> {
    const platform = detectPlatform(url);
    const base = createHash("sha1").update(url).digest("hex").slice(0, 8);
    const now = Date.now();
    const dayMs = 24 * 60 * 60 * 1000;

    return [
      {
        source: { platform, profileUrl: url, itemId: `${base}-1`, connectorId: this.id },
        postText: "How I plan content in 30 minutes",
        caption: "Many of you asked for a repeatable method",
        comments: [
          "I still feel lost choosing what to sell first",
          "Can you make a simple template with exact steps?",
          "I need this before next month launch",
          "I would buy this if it had a checklist and examples",
          "Need a roadmap with offer pricing options"
        ],
        commentVoices: ["viewer-1", "viewer-2", "viewer-3", "viewer-4", "viewer-5"],
        publishedAt: new Date(now - 7 * dayMs).toISOString(),
        engagement: { likes: 220, replies: 18, saves: 31 }
      },
      {
        source: { platform, profileUrl: url, itemId: `${base}-2`, connectorId: this.id },
        postText: "Pricing mistakes creators make",
        caption: "Stop undercharging your first product",
        comments: [
          "I do not know if my audience will pay 49 or 99",
          "Need examples of offers that converted",
          "What is a realistic first offer roadmap",
          "I am stuck between mini course or template bundle",
          "Would buy a pricing template today"
        ],
        commentVoices: ["viewer-6", "viewer-7", "viewer-8", "viewer-9", "viewer-10"],
        publishedAt: new Date(now - 18 * dayMs).toISOString(),
        engagement: { likes: 174, replies: 22, saves: 27 }
      },
      {
        source: { platform, profileUrl: url, itemId: `${base}-3`, connectorId: this.id },
        postText: "Audience research live breakdown",
        caption: "From comments to product idea in 1 hour",
        comments: [
          "I have lots of comments but cannot convert into product",
          "Would buy a checklist for this workflow",
          "Please include launch email examples",
          "Need this before my next launch sprint",
          "I am lost on packaging this into an offer"
        ],
        commentVoices: ["viewer-11", "viewer-12", "viewer-13", "viewer-14", "viewer-15"],
        publishedAt: new Date(now - 32 * dayMs).toISOString(),
        engagement: { likes: 305, replies: 41, saves: 44 }
      }
    ];
  }
}
