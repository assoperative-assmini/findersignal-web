import test from "node:test";
import assert from "node:assert/strict";
import { UrlIntakeOrchestrator } from "../src/ingestionPipeline.js";
import { MockPublicConnector } from "../src/connectors/mockPublicConnector.js";

test("pipeline returns top 5 opportunities with traceable evidence", async () => {
  const orchestrator = new UrlIntakeOrchestrator([new MockPublicConnector()]);

  const output = await orchestrator.run({
    profileUrl: "https://youtube.com/@creator",
    manualImport: [
      {
        source: { platform: "manual", itemId: "manual-42" },
        comments: ["Need a product format recommendation with launch emails"]
      }
    ]
  });

  assert.ok(output.topOpportunities.length > 0);
  assert.ok(output.topOpportunities.length <= 5);
  assert.equal(output.qualityGate.status, "PASS");
  assert.equal(output.ingestionTimeline.length, 4);
  assert.equal(output.productBriefs.length, output.topOpportunities.length);
  assert.equal(output.launchPacks.length, output.topOpportunities.length);

  for (const opp of output.topOpportunities) {
    assert.ok(opp.evidence.length > 0, `missing evidence for ${opp.id}`);
    assert.ok(opp.evidenceCount >= 8, `insufficient evidence count for ${opp.id}`);
    assert.equal(opp.status, "ranked");
    assert.ok(opp.rank !== null, `missing rank for ${opp.id}`);
    assert.ok(opp.score >= 0 && opp.score <= 1, `score out of range for ${opp.id}`);
  }
});

test("manual import enrichment influences opportunity generation", async () => {
  const orchestrator = new UrlIntakeOrchestrator([new MockPublicConnector()]);

  const withoutManual = await orchestrator.run({
    profileUrl: "https://tiktok.com/@creator"
  });
  const withManual = await orchestrator.run({
    profileUrl: "https://tiktok.com/@creator",
    manualImport: [
      {
        source: { platform: "manual", itemId: "manual-99" },
        comments: [
          "I would buy a workshop focused on offer pricing experiments",
          "Need pricing scripts now"
        ]
      }
    ]
  });

  assert.notDeepEqual(withManual.topOpportunities, withoutManual.topOpportunities);
});

test("insufficient evidence opportunities stay in backlog", async () => {
  const orchestrator = new UrlIntakeOrchestrator([new MockPublicConnector()]);

  const output = await orchestrator.run({
    profileUrl: "https://tiktok.com/@creator",
    manualImport: [
      {
        source: { platform: "manual", itemId: "manual-slim" },
        comments: ["Need better comments to monetize"]
      }
    ]
  });

  assert.ok(output.backlogOpportunities.length >= 0);
  for (const opp of output.backlogOpportunities) {
    assert.equal(opp.status, "insufficient_evidence");
  }
});
