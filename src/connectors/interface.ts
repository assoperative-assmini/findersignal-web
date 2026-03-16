import type { RawAudienceArtifact } from "../types/domain.js";

export interface ProfileConnector {
  readonly id: string;
  canHandle(url: string): boolean;
  fetchProfileArtifacts(url: string): Promise<RawAudienceArtifact[]>;
}
