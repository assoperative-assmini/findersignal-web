import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { UrlIntakeOrchestrator } from "../ingestionPipeline.js";
import { MockPublicConnector } from "../connectors/mockPublicConnector.js";
import type { Opportunity } from "../types/domain.js";
import { validatePublicProfileUrl } from "./urlUtils.js";

const orchestrator = new UrlIntakeOrchestrator([new MockPublicConnector()]);
const rootDir = fileURLToPath(new URL("../../", import.meta.url));
const publicDir = join(rootDir, "public");

const mimeTypes: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

const pageRoutes: Record<string, string> = {
  "/": "index.html",
  "/how-it-works": "how-it-works.html",
  "/what-you-get": "what-you-get.html",
  "/pricing": "pricing.html",
  "/faq": "faq.html",
  "/login": "login.html",
  "/signup": "signup.html",
  "/app/dashboard": "app-dashboard.html",
  "/app/new-analysis": "app-new-analysis.html",
  "/app/runs": "app-runs.html",
  "/app/saved-outputs": "app-saved-outputs.html",
  "/app/account-billing": "app-account-billing.html"
};

interface DemandMetric {
  label: string;
  score: number;
}

interface DemandCluster {
  key: string;
  label: string;
  score: number;
  opportunities: number;
  evidenceCount: number;
}

function average(items: number[]): number {
  if (items.length === 0) return 0;
  return Number((items.reduce((sum, current) => sum + current, 0) / items.length).toFixed(3));
}

function toLabel(cluster: string): string {
  return cluster
    .split(/[\s_-]+/)
    .map((part) => part.slice(0, 1).toUpperCase() + part.slice(1))
    .join(" ");
}

function buildDemandMap(opportunities: Opportunity[]): DemandMetric[] {
  return [
    { label: "Demand Frequency", score: average(opportunities.map((opp) => opp.breakdown.frequency)) },
    { label: "Pain Intensity", score: average(opportunities.map((opp) => opp.breakdown.painIntensity)) },
    { label: "Outcome Clarity", score: average(opportunities.map((opp) => opp.breakdown.outcomeClarity)) },
    { label: "Purchase Closeness", score: average(opportunities.map((opp) => opp.breakdown.purchaseCloseness)) },
    { label: "Packaging Ease", score: average(opportunities.map((opp) => opp.breakdown.packagingEase)) },
    { label: "Audience Fit", score: average(opportunities.map((opp) => opp.breakdown.audienceFit)) },
    { label: "Expansion Potential", score: average(opportunities.map((opp) => opp.breakdown.expansionPotential)) }
  ];
}

function buildDemandClusters(opportunities: Opportunity[]): DemandCluster[] {
  const bucket = new Map<string, Opportunity[]>();
  for (const opportunity of opportunities) {
    const items = bucket.get(opportunity.cluster) ?? [];
    items.push(opportunity);
    bucket.set(opportunity.cluster, items);
  }

  return [...bucket.entries()]
    .map(([cluster, items]) => ({
      key: cluster,
      label: toLabel(cluster),
      score: average(items.map((item) => item.score)),
      opportunities: items.length,
      evidenceCount: items.reduce((sum, item) => sum + item.evidenceCount, 0)
    }))
    .sort((a, b) => b.score - a.score);
}

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }

  if (chunks.length === 0) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf-8"));
}

function sendJson(res: ServerResponse, statusCode: number, payload: unknown): void {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

async function handleAnalyze(req: IncomingMessage, res: ServerResponse): Promise<void> {
  let body: unknown;
  try {
    body = await readJsonBody(req);
  } catch {
    sendJson(res, 400, { error: "Invalid JSON payload." });
    return;
  }

  const profileUrl = typeof (body as { profileUrl?: unknown }).profileUrl === "string"
    ? (body as { profileUrl: string }).profileUrl
    : "";

  const validation = validatePublicProfileUrl(profileUrl);
  if (!validation.ok) {
    sendJson(res, 400, { error: validation.error, errorCode: validation.errorCode });
    return;
  }

  try {
    const output = await orchestrator.run({ profileUrl: validation.normalizedUrl });
    const allOpportunities = [...output.topOpportunities, ...output.backlogOpportunities];
    const demandMap = buildDemandMap(allOpportunities);
    const demandClusters = buildDemandClusters(allOpportunities);
    const payload = {
      profileUrl: validation.normalizedUrl,
      platform: validation.platform,
      analyzedAt: new Date().toISOString(),
      ingestionTimeline: output.ingestionTimeline,
      qualityGate: output.qualityGate,
      demandMap,
      demandClusters,
      topOpportunities: output.topOpportunities,
      backlogOpportunities: output.backlogOpportunities,
      productBriefs: output.productBriefs,
      launchPacks: output.launchPacks
    };

    if (output.qualityGate.status === "FAIL") {
      sendJson(res, 422, {
        ...payload,
        error: "Ingestion quality gate failed. Retry ingestion with a higher-signal profile.",
        errorCode: "INGESTION_QUALITY_GATE_FAILED",
        retryable: true,
        state: "ingestion_failed"
      });
      return;
    }

    sendJson(res, 200, {
      ...payload
    });
  } catch (error) {
    sendJson(res, 500, {
      error: error instanceof Error ? error.message : "Analysis failed unexpectedly.",
      errorCode: "ANALYSIS_RUNTIME_ERROR",
      retryable: true,
      state: "analysis_error"
    });
  }
}

async function serveStatic(pathname: string, res: ServerResponse): Promise<void> {
  const explicitRoute = pageRoutes[pathname];
  const fileName = explicitRoute ?? (pathname === "/" ? "index.html" : pathname.slice(1));
  const safeName = fileName.replace(/\.\.+/g, "");
  const filePath = join(publicDir, safeName);

  try {
    const data = await readFile(filePath);
    const contentType = mimeTypes[extname(filePath)] ?? "application/octet-stream";
    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
}

const server = createServer(async (req, res) => {
  const method = req.method ?? "GET";
  const url = new URL(req.url ?? "/", "http://localhost");
  const pathname = url.pathname.length > 1 && url.pathname.endsWith("/")
    ? url.pathname.slice(0, -1)
    : url.pathname;

  if (method === "POST" && pathname === "/api/analyze") {
    await handleAnalyze(req, res);
    return;
  }

  if (method === "GET" && pathname === "/api/health") {
    sendJson(res, 200, { ok: true });
    return;
  }

  if (method === "GET") {
    await serveStatic(pathname, res);
    return;
  }

  res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Method not allowed");
});

const port = Number(process.env.PORT ?? 3000);
server.listen(port, () => {
  console.log(`FinderSignal web app running at http://localhost:${port}`);
});
