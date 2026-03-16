import {
  canRunAnalysis,
  getSession,
  incrementAnalysisUsage,
  isPro,
  recordRun,
  saveOutputItem
} from "/productState.js";

const form = document.getElementById("analysisForm");
const input = document.getElementById("profileUrl");
const error = document.getElementById("error");
const retryBtn = document.getElementById("retryBtn");
const loadingPanel = document.getElementById("loadingPanel");
const progressBar = document.getElementById("progressBar");
const progressLabel = document.getElementById("progressLabel");
const timeline = document.getElementById("timeline");
const qualityPanel = document.getElementById("qualityPanel");
const qualityStatus = document.getElementById("qualityStatus");
const warningBanner = document.getElementById("warningBanner");
const resultMeta = document.getElementById("resultMeta");
const metaProfile = document.getElementById("metaProfile");
const metaPlatform = document.getElementById("metaPlatform");
const metaTime = document.getElementById("metaTime");
const metaOpportunityCount = document.getElementById("metaOpportunityCount");
const metaSignal = document.getElementById("metaSignal");
const results = document.getElementById("results");
const demandClusters = document.getElementById("demandClusters");
const demandMap = document.getElementById("demandMap");
const demandMapState = document.getElementById("demandMapState");
const opportunityBoard = document.getElementById("opportunityBoard");
const insufficientState = document.getElementById("insufficientState");
const boardState = document.getElementById("boardState");
const backlogBoard = document.getElementById("backlogBoard");
const detailTitle = document.getElementById("detailTitle");
const detailBody = document.getElementById("detailBody");
const briefTab = document.getElementById("briefTab");
const launchTab = document.getElementById("launchTab");
const evidenceSheet = document.getElementById("evidenceSheet");
const evidenceSheetBody = document.getElementById("evidenceSheetBody");
const closeEvidenceBtn = document.getElementById("closeEvidenceBtn");
const paywallPanel = document.getElementById("paywallPanel");
const paywallMessage = document.getElementById("paywallMessage");
const actionState = document.getElementById("actionState");
const saveRunBtn = document.getElementById("saveRunBtn");
const exportRunBtn = document.getElementById("exportRunBtn");

const timelineLabels = {
  fetch: "Fetch",
  parse: "Parse",
  cluster: "Cluster",
  score: "Score"
};

const factorOrder = [
  ["frequency", "Frequency"],
  ["painIntensity", "Pain Intensity"],
  ["outcomeClarity", "Outcome Clarity"],
  ["purchaseCloseness", "Purchase Proximity"],
  ["packagingEase", "Packaging Ease"],
  ["audienceFit", "Audience Fit"],
  ["expansionPotential", "Expansion Potential"]
];

let currentResult = null;
let selectedOpportunityId = null;
let selectedCluster = "all";
let activeTab = "brief";
let lastRequestProfileUrl = "";
let latestRunId = null;

function formatPercent(score) {
  return `${Math.round(score * 100)}%`;
}

function formatTime(isoDate) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

function scoreTier(score) {
  if (score >= 0.75) return "High";
  if (score >= 0.55) return "Moderate";
  return "Emerging";
}

function showPaywall(message) {
  paywallMessage.textContent = message;
  paywallPanel.classList.remove("hidden");
}

function hidePaywall() {
  paywallMessage.textContent = "";
  paywallPanel.classList.add("hidden");
}

function setLoading(visible) {
  loadingPanel.classList.toggle("hidden", !visible);
  if (!visible) {
    progressBar.style.width = "0%";
    progressLabel.textContent = "";
    timeline.innerHTML = "";
  }
}

function renderTimeline(steps = []) {
  timeline.innerHTML = "";
  steps.forEach((step) => {
    const item = document.createElement("li");
    item.className = `timeline-item ${step.status}`;
    item.textContent = `${timelineLabels[step.step] || step.step}: ${step.status.replace("_", " ")}${step.reason ? ` (${step.reason})` : ""}`;
    timeline.appendChild(item);
  });
}

function showRetryButton(visible) {
  retryBtn.classList.toggle("hidden", !visible);
}

function renderQualityGate(payload) {
  if (!payload?.qualityGate) {
    qualityPanel.classList.add("hidden");
    return;
  }

  qualityPanel.classList.remove("hidden");
  const quality = payload.qualityGate;
  qualityStatus.textContent = `Status: ${quality.status} | Extractability ${formatPercent(quality.metrics.extractabilityPassRate)} | Coverage ${formatPercent(quality.metrics.textCoverageCompleteness)} | Freshness ${quality.metrics.freshnessWindowDays} days`;

  if (quality.warnings.length > 0) {
    warningBanner.classList.remove("hidden");
    warningBanner.textContent = `Warnings: ${quality.warnings.join(", ")}`;
  } else {
    warningBanner.classList.add("hidden");
    warningBanner.textContent = "";
  }
}

function renderDemandClusters(payload) {
  demandClusters.innerHTML = "";
  const clusters = payload?.demandClusters ?? [];

  const allButton = document.createElement("button");
  allButton.type = "button";
  allButton.className = `cluster-btn${selectedCluster === "all" ? " active" : ""}`;
  allButton.textContent = "All clusters";
  allButton.addEventListener("click", () => {
    selectedCluster = "all";
    renderAllSurfaces();
  });
  demandClusters.appendChild(allButton);

  clusters.forEach((cluster) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `cluster-btn${selectedCluster === cluster.key ? " active" : ""}`;
    button.setAttribute("aria-label", `${cluster.label} cluster, ${cluster.opportunities} opportunities, ${cluster.evidenceCount} evidence snippets`);
    button.textContent = `${cluster.label} (${cluster.opportunities})`;
    button.addEventListener("click", () => {
      selectedCluster = cluster.key;
      renderAllSurfaces();
    });
    demandClusters.appendChild(button);
  });
}

function renderDemandMap(payload) {
  demandMap.innerHTML = "";
  demandMapState.classList.add("hidden");

  if (!payload?.demandMap?.length) {
    demandMapState.classList.remove("hidden");
    demandMapState.textContent = payload?.state === "ingestion_failed"
      ? "Demand Map unavailable because ingestion failed quality checks. Retry with a higher-signal profile."
      : "No stable clusters found yet. Try a broader profile window or retry analysis.";
    return;
  }

  payload.demandMap.forEach((metric) => {
    const item = document.createElement("div");
    item.className = "metric";
    item.innerHTML = `
      <div class="metric-head"><span>${metric.label}</span><strong>${formatPercent(metric.score)}</strong></div>
      <div class="metric-track"><div class="metric-fill" style="width:${metric.score * 100}%"></div></div>
    `;
    demandMap.appendChild(item);
  });
}

function factorBar(name, value, rationale) {
  return `<div class="factor-row"><div class="factor-label">${name}</div><div class="factor-track"><div class="factor-fill" style="width:${value * 100}%"></div></div><div class="factor-text">${rationale}</div></div>`;
}

function getFilteredTopOpportunities() {
  const opportunities = currentResult?.topOpportunities ?? [];
  if (selectedCluster === "all") return opportunities;
  return opportunities.filter((opp) => opp.cluster === selectedCluster);
}

function getFilteredBacklog() {
  const opportunities = currentResult?.backlogOpportunities ?? [];
  if (selectedCluster === "all") return opportunities;
  return opportunities.filter((opp) => opp.cluster === selectedCluster);
}

function renderOpportunityBoard() {
  const opportunities = getFilteredTopOpportunities();
  opportunityBoard.innerHTML = "";
  boardState.classList.add("hidden");

  insufficientState.classList.toggle("hidden", opportunities.length > 0);

  if (currentResult?.state === "analysis_error") {
    insufficientState.classList.add("hidden");
    boardState.classList.remove("hidden");
    boardState.textContent = "Opportunity Board failed to load. Retry analysis and keep your profile URL context.";
    return;
  }

  if (selectedCluster !== "all" && opportunities.length === 0) {
    insufficientState.classList.add("hidden");
    boardState.classList.remove("hidden");
    boardState.textContent = "No ranked opportunities in this cluster. Select another cluster or review insufficient evidence items.";
  }

  opportunities.forEach((opp) => {
    const card = document.createElement("article");
    card.className = `opportunity${opp.id === selectedOpportunityId ? " active" : ""}`;
    card.setAttribute("aria-label", `${opp.cluster} rank ${opp.rank ?? "unranked"}, score ${formatPercent(opp.score)}, evidence count ${opp.evidenceCount}`);

    const factorBars = factorOrder
      .map(([key, label]) => factorBar(label, opp.breakdown[key] ?? 0, opp.factorRationales[key] ?? ""))
      .join("");

    card.innerHTML = `
      <div class="opportunity-title">
        <strong>${opp.cluster}</strong>
        <span class="rank-chip" aria-label="rank">#${opp.rank ?? "-"}</span>
      </div>
      <div class="badge-row">
        <span class="badge" aria-label="score">score ${formatPercent(opp.score)}</span>
        <span class="badge">confidence ${formatPercent(opp.confidence)}</span>
        <span class="badge" aria-label="evidence count">evidence n=${opp.evidenceCount}</span>
        <span class="badge">${scoreTier(opp.score)} demand</span>
        <span class="badge">freshness ${opp.freshnessStamp}</span>
        <span class="badge">format ${opp.recommendedFormat}</span>
        ${opp.estimated ? '<span class="badge warn">estimated</span>' : ""}
      </div>
      <p class="hint">${opp.rankSummary}</p>
      <div class="factors">${factorBars}</div>
      <button type="button" data-id="${opp.id}">${opp.id === selectedOpportunityId ? "Viewing details" : "View details"}</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      selectedOpportunityId = opp.id;
      renderOpportunityBoard();
      renderDetail();
    });

    opportunityBoard.appendChild(card);
  });
}

function renderBacklog() {
  const backlog = getFilteredBacklog();
  backlogBoard.innerHTML = "";
  backlogBoard.classList.toggle("hidden", backlog.length === 0);
  backlog.forEach((opp) => {
    const line = document.createElement("p");
    line.className = "hint";
    line.textContent = `${opp.cluster}: insufficient_evidence (n=${opp.evidenceCount}, dates=${opp.thresholdCompliance.uniqueDates ? "ok" : "low"}, voices=${opp.thresholdCompliance.uniqueVoices ? "ok" : "low"})`;
    backlogBoard.appendChild(line);
  });
}

function findDetail() {
  if (!currentResult || !selectedOpportunityId) return null;

  const pool = [...(currentResult.topOpportunities || []), ...(currentResult.backlogOpportunities || [])];
  const opportunity = pool.find((opp) => opp.id === selectedOpportunityId);
  if (!opportunity) return null;

  return {
    opportunity,
    brief: currentResult.productBriefs?.find((item) => item.opportunityId === selectedOpportunityId) ?? null,
    launch: currentResult.launchPacks?.find((item) => item.opportunityId === selectedOpportunityId) ?? null
  };
}

function renderResultMeta(payload) {
  const strongest = payload.topOpportunities?.[0]?.score ?? 0;
  const signalText = `${scoreTier(strongest)} (${formatPercent(strongest)})`;

  metaProfile.textContent = payload.profileUrl || lastRequestProfileUrl || "-";
  metaPlatform.textContent = payload.platform || "-";
  metaTime.textContent = formatTime(payload.analyzedAt);
  metaOpportunityCount.textContent = String(payload.topOpportunities?.length ?? 0);
  metaSignal.textContent = signalText;
}

function evidenceHtml(detail) {
  return `
    <div>
      <strong>EVIDENCE & PROVENANCE</strong>
      <ul class="detail-list">${detail.opportunity.evidence.map((item) => `<li>${item.quote} <span class="hint">(${item.source.connectorId || "connector"}:${item.source.itemId} @ ${formatTime(item.timestamp)} | ${item.contentHash})</span></li>`).join("")}</ul>
    </div>
    <p class="hint">Thresholds: n>=8 (${detail.opportunity.thresholdCompliance.evidenceCount ? "ok" : "low"}), dates>=2 (${detail.opportunity.thresholdCompliance.uniqueDates ? "ok" : "low"}), voices>=2 (${detail.opportunity.thresholdCompliance.uniqueVoices ? "ok" : "low"}), confidence>=0.60 (${detail.opportunity.thresholdCompliance.confidence ? "ok" : "low"})</p>
  `;
}

function openEvidence(detail) {
  const html = evidenceHtml(detail);
  if (window.matchMedia("(max-width: 980px)").matches) {
    evidenceSheetBody.innerHTML = html;
    evidenceSheet.classList.remove("hidden");
    evidenceSheet.setAttribute("aria-hidden", "false");
    return;
  }

  const inline = document.getElementById("inlineEvidence");
  if (inline) {
    inline.innerHTML = html;
  }
}

function renderTrialLockNotice(action) {
  const label = action === "launch"
    ? "Full Launch Pack unlocks on Pro."
    : "Full Product Brief unlocks on Pro.";
  return `<div class="notice"><strong>Limited preview</strong><p>${label} Trial includes first-value preview only.</p></div>`;
}

function renderBrief(detail) {
  if (!detail.brief) {
    detailBody.innerHTML = `<p>No product brief available.</p>`;
    return;
  }

  const pro = isPro(getSession());
  const outline = pro ? detail.brief.outline : detail.brief.outline.slice(0, 2);

  detailBody.innerHTML = `
    <div class="traceability">${detail.brief.basedOnOpportunityLabel}</div>
    ${pro ? "" : renderTrialLockNotice("brief")}
    <div class="kv"><strong>WORKING TITLE</strong><span>${detail.brief.workingTitle}</span></div>
    <div class="kv"><strong>PROMISE</strong><span>${detail.brief.promise}</span></div>
    <div class="kv"><strong>TRANSFORMATION</strong><span>${detail.brief.transformation}</span></div>
    <div>
      <strong>OUTLINE ${pro ? "" : "(preview)"}</strong>
      <ol class="detail-list">${outline.map((item) => `<li>${item}</li>`).join("")}</ol>
    </div>
    <div class="kv"><strong>PRICING</strong><span class="good">$${detail.brief.pricing.lowTicket} / $${detail.brief.pricing.midTicket} / $${detail.brief.pricing.premiumLight}</span></div>
    <button id="openEvidenceBtn" type="button">Open Evidence</button>
    <div id="inlineEvidence" class="inline-evidence"></div>
  `;

  document.getElementById("openEvidenceBtn")?.addEventListener("click", () => openEvidence(detail));
}

function renderLaunch(detail) {
  if (!detail.launch) {
    detailBody.innerHTML = `<p>No launch pack available.</p>`;
    return;
  }

  const pro = isPro(getSession());
  const landing = pro ? detail.launch.landingOutline : detail.launch.landingOutline.slice(0, 2);
  const emails = pro ? detail.launch.emailSequence : detail.launch.emailSequence.slice(0, 1);
  const posts = pro ? detail.launch.salesPostIdeas : detail.launch.salesPostIdeas.slice(0, 1);

  detailBody.innerHTML = `
    <div class="traceability">${detail.launch.basedOnOpportunityLabel}</div>
    ${pro ? "" : renderTrialLockNotice("launch")}
    <div>
      <strong>LANDING OUTLINE ${pro ? "" : "(preview)"}</strong>
      <ol class="detail-list">${landing.map((item) => `<li>${item}</li>`).join("")}</ol>
    </div>
    <div>
      <strong>EMAIL SEQUENCE ${pro ? "" : "(preview)"}</strong>
      <ol class="detail-list">${emails.map((item) => `<li>${item}</li>`).join("")}</ol>
    </div>
    <div>
      <strong>SALES POST IDEAS ${pro ? "" : "(preview)"}</strong>
      <ul class="detail-list">${posts.map((item) => `<li>${item}</li>`).join("")}</ul>
    </div>
    <div class="kv"><strong>LEAD MAGNET</strong><span>${detail.launch.leadMagnet}</span></div>
    <div class="kv"><strong>CTA</strong><span>${detail.launch.cta}</span></div>
    <button id="openEvidenceBtn" type="button">Open Evidence</button>
    <div id="inlineEvidence" class="inline-evidence"></div>
  `;

  document.getElementById("openEvidenceBtn")?.addEventListener("click", () => openEvidence(detail));
}

function renderDetail() {
  const detail = findDetail();
  if (!detail) {
    detailTitle.textContent = "Opportunity Detail";
    detailBody.innerHTML = "<p>Select an opportunity from the board to open Product Brief or Launch Pack.</p>";
    return;
  }

  detailTitle.textContent = `${detail.opportunity.cluster} opportunity (${formatPercent(detail.opportunity.score)} score)`;
  if (activeTab === "brief") {
    renderBrief(detail);
  } else {
    renderLaunch(detail);
  }
}

function setTab(tab) {
  activeTab = tab;
  briefTab.classList.toggle("active", tab === "brief");
  launchTab.classList.toggle("active", tab === "launch");

  if (!isPro(getSession())) {
    showPaywall("Full Product Briefs and Launch Packs unlock on Pro. Trial includes limited previews after first analysis.");
  }

  renderDetail();
}

function renderAllSurfaces() {
  renderDemandClusters(currentResult);
  renderDemandMap(currentResult);
  renderOpportunityBoard();
  renderBacklog();
  renderDetail();
}

function prepareSubmitUi() {
  error.textContent = "";
  actionState.textContent = "";
  showRetryButton(false);
  results.classList.add("hidden");
  resultMeta.classList.add("hidden");
  qualityPanel.classList.add("hidden");
  setLoading(true);

  progressBar.style.width = "18%";
  progressLabel.textContent = "Starting ingestion";
  renderTimeline([
    { step: "fetch", status: "in_progress" },
    { step: "parse", status: "pending" },
    { step: "cluster", status: "pending" },
    { step: "score", status: "pending" }
  ]);
}

function buildTrialPreview(payload) {
  return {
    ...payload,
    topOpportunities: (payload.topOpportunities || []).slice(0, 2),
    productBriefs: (payload.productBriefs || []).slice(0, 1).map((brief) => ({
      ...brief,
      outline: brief.outline.slice(0, 2)
    })),
    launchPacks: (payload.launchPacks || []).slice(0, 1).map((launch) => ({
      ...launch,
      landingOutline: launch.landingOutline.slice(0, 2),
      emailSequence: launch.emailSequence.slice(0, 1),
      salesPostIdeas: launch.salesPostIdeas.slice(0, 1)
    }))
  };
}

async function runAnalysis(profileUrl) {
  const session = getSession();
  if (!canRunAnalysis(session)) {
    showPaywall("Trial includes one analysis. Upgrade to Pro to rerun, access history, save outputs, and export results.");
    error.textContent = "Trial analysis limit reached.";
    return;
  }

  hidePaywall();
  lastRequestProfileUrl = profileUrl;
  prepareSubmitUi();

  try {
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profileUrl })
    });

    const payload = await response.json();
    const persistedRun = recordRun(payload, profileUrl);
    latestRunId = persistedRun.id;

    if (!response.ok) {
      currentResult = payload;
      const suffix = payload.errorCode ? ` (${payload.errorCode})` : "";
      error.textContent = `${payload.error || "Analysis failed"}${suffix}`;
      showRetryButton(Boolean(payload.retryable));
      setLoading(false);
      results.classList.remove("hidden");
      return;
    }

    const pro = isPro(session);
    if (!pro) {
      incrementAnalysisUsage();
      currentResult = buildTrialPreview(payload);
      showPaywall("First value delivered. Upgrade to Pro to unlock full brief/launch, reruns, save, export, and run history.");
    } else {
      currentResult = payload;
      hidePaywall();
    }

    selectedCluster = "all";
    selectedOpportunityId = currentResult.topOpportunities?.[0]?.id ?? currentResult.backlogOpportunities?.[0]?.id ?? null;
    activeTab = "brief";

    progressBar.style.width = "100%";
    progressLabel.textContent = payload.qualityGate?.status === "PASS_WITH_WARNINGS" ? "Completed with warnings" : "Completed";
    renderTimeline(payload.ingestionTimeline || []);

    renderResultMeta(currentResult);
    renderQualityGate(currentResult);
    renderAllSurfaces();

    setTimeout(() => {
      setLoading(false);
      resultMeta.classList.remove("hidden");
      results.classList.remove("hidden");
    }, 160);

    showRetryButton(false);
  } catch (err) {
    setLoading(false);
    error.textContent = err instanceof Error ? err.message : "Analysis failed";
    showRetryButton(true);

    currentResult = {
      profileUrl: lastRequestProfileUrl,
      topOpportunities: [],
      backlogOpportunities: [],
      demandMap: [],
      demandClusters: [],
      productBriefs: [],
      launchPacks: [],
      state: "analysis_error"
    };

    renderAllSurfaces();
    results.classList.remove("hidden");
  }
}

function getCurrentDetail() {
  return findDetail();
}

function saveCurrentOutput() {
  if (!isPro(getSession())) {
    showPaywall("Saving outputs is available on Pro after trial first value.");
    actionState.textContent = "Upgrade required to save output.";
    return;
  }

  const detail = getCurrentDetail();
  if (!detail || !latestRunId) {
    actionState.textContent = "Select an opportunity first.";
    return;
  }

  const content = activeTab === "brief" ? detail.brief : detail.launch;
  if (!content) {
    actionState.textContent = "No output available for this tab.";
    return;
  }

  const title = `${detail.opportunity.cluster} ${activeTab === "brief" ? "Product Brief" : "Launch Pack"}`;
  saveOutputItem(activeTab, latestRunId, title, content);
  actionState.textContent = `Saved: ${title}`;
}

function exportCurrentRun() {
  if (!isPro(getSession())) {
    showPaywall("Export is available on Pro after trial first value.");
    actionState.textContent = "Upgrade required to export.";
    return;
  }

  if (!currentResult) {
    actionState.textContent = "Run an analysis before exporting.";
    return;
  }

  const blob = new Blob([JSON.stringify(currentResult, null, 2)], { type: "application/json" });
  const href = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = href;
  link.download = `findersignal-run-${Date.now()}.json`;
  link.click();
  URL.revokeObjectURL(href);
  actionState.textContent = "Run JSON exported.";
}

briefTab.addEventListener("click", () => setTab("brief"));
launchTab.addEventListener("click", () => setTab("launch"));

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  await runAnalysis(input.value);
});

retryBtn.addEventListener("click", async () => {
  input.value = lastRequestProfileUrl || input.value;
  await runAnalysis(input.value);
});

saveRunBtn.addEventListener("click", saveCurrentOutput);
exportRunBtn.addEventListener("click", exportCurrentRun);

closeEvidenceBtn.addEventListener("click", () => {
  evidenceSheet.classList.add("hidden");
  evidenceSheet.setAttribute("aria-hidden", "true");
  evidenceSheetBody.innerHTML = "";
});
