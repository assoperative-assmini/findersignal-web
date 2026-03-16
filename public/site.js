import {
  analysesUsed,
  canRunAnalysis,
  clearSession,
  getRuns,
  getSavedOutputs,
  getSession,
  isPro,
  setSession,
  upgradeToPro
} from "/productState.js";

function getNextPath(defaultPath = "/app/dashboard") {
  const params = new URLSearchParams(window.location.search);
  const next = params.get("next");
  if (!next || !next.startsWith("/")) return defaultPath;
  return next;
}

function syncAuthChrome() {
  const session = getSession();
  const authed = Boolean(session?.email);

  document.querySelectorAll("[data-auth-only]").forEach((el) => {
    el.classList.toggle("hidden", !authed);
  });
  document.querySelectorAll("[data-guest-only]").forEach((el) => {
    el.classList.toggle("hidden", authed);
  });

  document.querySelectorAll("[data-user-email]").forEach((el) => {
    el.textContent = session?.email ?? "-";
  });

  document.querySelectorAll("[data-user-plan]").forEach((el) => {
    el.textContent = isPro(session) ? "Pro" : "Free Trial";
  });

  document.querySelectorAll("[data-logout]").forEach((button) => {
    button.addEventListener("click", () => {
      clearSession();
      window.location.href = "/";
    });
  });
}

function enforceAuthBoundaries() {
  const body = document.body;
  const needAuth = body.dataset.requireAuth === "true";
  const authPage = body.dataset.authPage === "true";
  const session = getSession();
  const authed = Boolean(session?.email);

  if (needAuth && !authed) {
    const next = encodeURIComponent(window.location.pathname);
    window.location.replace(`/login?next=${next}`);
    return;
  }

  if (authPage && authed) {
    window.location.replace(getNextPath());
  }
}

function bindAuthForms() {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = document.getElementById("loginEmail")?.value?.trim();
      if (!email) return;
      const existing = getSession();
      setSession({
        email,
        plan: existing?.plan ?? "trial",
        analysesUsed: existing?.analysesUsed ?? 0,
        createdAt: existing?.createdAt ?? new Date().toISOString(),
        source: "login"
      });
      window.location.href = getNextPath();
    });
  }

  if (signupForm) {
    signupForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = document.getElementById("signupEmail")?.value?.trim();
      const plan = document.getElementById("signupPlan")?.value || "trial";
      if (!email) return;
      setSession({
        email,
        plan,
        analysesUsed: 0,
        createdAt: new Date().toISOString(),
        source: "signup"
      });
      window.location.href = getNextPath();
    });
  }
}

function formatTime(isoDate) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(date);
}

function renderDashboard() {
  if (document.body.dataset.page !== "dashboard") return;

  const runs = getRuns();
  const saved = getSavedOutputs();
  const session = getSession();
  const list = document.getElementById("dashboardRecentRuns");

  const latest = runs[0] ?? null;
  document.getElementById("metricRecentRuns").textContent = String(runs.length);
  document.getElementById("metricLastProfile").textContent = latest?.profileUrl ?? "-";
  document.getElementById("metricOpportunities").textContent = String(
    runs.reduce((sum, item) => sum + (item.topOpportunities ?? 0), 0)
  );
  document.getElementById("metricSavedOutputs").textContent = String(saved.length);

  list.innerHTML = "";
  runs.slice(0, 5).forEach((run) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `<h3>${run.profileUrl}</h3><p>${run.platform} · ${run.topOpportunities} opportunities · ${formatTime(run.createdAt)}</p>`;
    list.appendChild(card);
  });

  if (runs.length === 0) {
    list.innerHTML = '<article class="card"><h3>No runs yet</h3><p>Run your first analysis to unlock first value.</p></article>';
  }

  const gate = document.getElementById("dashboardPlanGate");
  gate.textContent = isPro(session)
    ? "Pro unlocked: history, save, export, and reruns are enabled."
    : `Trial active: 1 analysis included. Used ${analysesUsed(session)} / 1.`;
}

function renderRunsPage() {
  if (document.body.dataset.page !== "runs") return;
  const session = getSession();
  const runs = getRuns();
  const list = document.getElementById("runsList");
  const gate = document.getElementById("runsGate");

  if (!isPro(session)) {
    list.innerHTML = "";
    gate.textContent = "Paywall: run history and reruns unlock on Pro after first value.";
    gate.classList.remove("hidden");
    return;
  }

  gate.classList.add("hidden");
  list.innerHTML = "";
  runs.forEach((run) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `<h3>${run.profileUrl}</h3><p>${run.platform} · ${run.topOpportunities} opportunities · ${formatTime(run.createdAt)}</p>`;
    list.appendChild(card);
  });

  if (runs.length === 0) {
    list.innerHTML = '<article class="card"><h3>No persisted runs</h3><p>Run analyses from New Analysis to build history.</p></article>';
  }
}

function renderSavedOutputsPage() {
  if (document.body.dataset.page !== "saved") return;
  const session = getSession();
  const outputs = getSavedOutputs();
  const list = document.getElementById("savedList");
  const gate = document.getElementById("savedGate");

  if (!isPro(session)) {
    list.innerHTML = "";
    gate.textContent = "Paywall: saved outputs and export unlock on Pro.";
    gate.classList.remove("hidden");
    return;
  }

  gate.classList.add("hidden");
  list.innerHTML = "";
  outputs.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `<h3>${item.title}</h3><p>${item.outputType} · ${formatTime(item.createdAt)}</p>`;
    list.appendChild(card);
  });

  if (outputs.length === 0) {
    list.innerHTML = '<article class="card"><h3>No saved outputs</h3><p>Save Product Briefs or Launch Packs from analysis results.</p></article>';
  }
}

function renderBillingPage() {
  if (document.body.dataset.page !== "billing") return;
  const session = getSession();
  const planNode = document.getElementById("billingPlan");
  const usageNode = document.getElementById("billingUsage");
  const stateNode = document.getElementById("billingState");
  const upgradeBtn = document.getElementById("upgradeBtn");

  planNode.textContent = isPro(session) ? "Pro" : "Free Trial";
  usageNode.textContent = isPro(session)
    ? "Unlimited analysis runs"
    : `${analysesUsed(session)} / 1 analyses used`;
  stateNode.textContent = isPro(session)
    ? "Billing state: active (stub)"
    : "Billing state: no active subscription";

  if (isPro(session)) {
    upgradeBtn.classList.add("hidden");
  } else {
    upgradeBtn.classList.remove("hidden");
    upgradeBtn.addEventListener("click", () => {
      upgradeToPro();
      window.location.reload();
    });
  }
}

function renderRouteSpecificState() {
  renderDashboard();
  renderRunsPage();
  renderSavedOutputsPage();
  renderBillingPage();
}

function init() {
  enforceAuthBoundaries();
  bindAuthForms();
  syncAuthChrome();
  renderRouteSpecificState();

  const newAnalysisGate = document.getElementById("newAnalysisGate");
  if (newAnalysisGate) {
    const session = getSession();
    newAnalysisGate.textContent = canRunAnalysis(session)
      ? "First analysis is available before payment."
      : "Trial limit reached. Upgrade to Pro for reruns and full history access.";
  }
}

init();
