const SESSION_KEY = "findersignal_session_v1";
const RUNS_KEY = "findersignal_runs_v1";
const SAVED_KEY = "findersignal_saved_outputs_v1";

function parseJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, payload) {
  localStorage.setItem(key, JSON.stringify(payload));
}

export function getSession() {
  return parseJson(SESSION_KEY, null);
}

export function setSession(session) {
  writeJson(SESSION_KEY, session);
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function getRuns() {
  return parseJson(RUNS_KEY, []);
}

export function saveRuns(runs) {
  writeJson(RUNS_KEY, runs);
}

export function getSavedOutputs() {
  return parseJson(SAVED_KEY, []);
}

export function saveSavedOutputs(outputs) {
  writeJson(SAVED_KEY, outputs);
}

export function isPro(session = getSession()) {
  return session?.plan === "pro";
}

export function analysesUsed(session = getSession()) {
  return Number(session?.analysesUsed ?? 0);
}

export function canRunAnalysis(session = getSession()) {
  if (!session?.email) return false;
  if (isPro(session)) return true;
  return analysesUsed(session) < 1;
}

export function incrementAnalysisUsage() {
  const session = getSession();
  if (!session) return;
  const next = {
    ...session,
    analysesUsed: analysesUsed(session) + 1,
    lastAnalysisAt: new Date().toISOString()
  };
  setSession(next);
}

export function upgradeToPro() {
  const session = getSession();
  if (!session) return;
  setSession({ ...session, plan: "pro", upgradedAt: new Date().toISOString() });
}

export function recordRun(payload, profileUrl) {
  const runs = getRuns();
  const id = `run_${Date.now()}`;
  const run = {
    id,
    createdAt: new Date().toISOString(),
    profileUrl: payload.profileUrl || profileUrl,
    platform: payload.platform || "unknown",
    topOpportunities: payload.topOpportunities?.length ?? 0,
    signalScore: payload.topOpportunities?.[0]?.score ?? 0,
    payload
  };
  runs.unshift(run);
  saveRuns(runs);
  return run;
}

export function saveOutputItem(outputType, runId, title, content) {
  const outputs = getSavedOutputs();
  outputs.unshift({
    id: `saved_${Date.now()}`,
    outputType,
    runId,
    title,
    content,
    createdAt: new Date().toISOString()
  });
  saveSavedOutputs(outputs);
}

export function getRunById(runId) {
  return getRuns().find((run) => run.id === runId) ?? null;
}
