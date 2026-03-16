import { UrlIntakeOrchestrator } from "./ingestionPipeline.js";
import { MockPublicConnector } from "./connectors/mockPublicConnector.js";

const orchestrator = new UrlIntakeOrchestrator([new MockPublicConnector()]);

const result = await orchestrator.run({
  profileUrl: "https://instagram.com/sample_creator",
  manualImport: [
    {
      source: { platform: "manual", itemId: "manual-1" },
      postText: "FAQ exports",
      comments: [
        "People keep asking for a start-to-finish offer workflow",
        "I need a low-ticket starter product I can launch quickly"
      ]
    }
  ]
});

console.log(JSON.stringify(result, null, 2));
