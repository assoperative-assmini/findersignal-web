const SUPPORTED_HOST_PATTERNS = [
  /(^|\.)instagram\.com$/i,
  /(^|\.)tiktok\.com$/i,
  /(^|\.)youtube\.com$/i,
  /(^|\.)youtu\.be$/i,
  /(^|\.)x\.com$/i,
  /(^|\.)twitter\.com$/i,
  /(^|\.)reddit\.com$/i
];

export type SupportedPlatform = "instagram" | "tiktok" | "youtube" | "x" | "reddit";
export type UrlValidationErrorCode =
  | "url_required"
  | "invalid_url_format"
  | "https_required"
  | "unsupported_source_domain"
  | "invalid_profile_url";

type UrlValidationFailure = {
  ok: false;
  error: string;
  errorCode: UrlValidationErrorCode;
};

type UrlValidationSuccess = {
  ok: true;
  normalizedUrl: string;
  platform: SupportedPlatform;
};

function appearsToBeProfile(platform: SupportedPlatform, parsed: URL): boolean {
  const path = parsed.pathname.toLowerCase();
  if (platform === "instagram") {
    return /^\/[a-z0-9._]+\/?$/.test(path);
  }
  if (platform === "tiktok") {
    return /^\/@[a-z0-9._-]+\/?$/.test(path);
  }
  if (platform === "youtube") {
    return /^(\/@|\/channel\/|\/c\/|\/user\/)/.test(path);
  }
  if (platform === "x") {
    return /^\/[a-z0-9_]+\/?$/.test(path);
  }
  if (platform === "reddit") {
    return /^\/(u|user)\/[a-z0-9_-]+\/?$/.test(path);
  }
  return false;
}

export function detectPlatform(profileUrl: string): SupportedPlatform | null {
  const value = profileUrl.toLowerCase();
  if (value.includes("instagram.com")) return "instagram";
  if (value.includes("tiktok.com")) return "tiktok";
  if (value.includes("youtube.com") || value.includes("youtu.be")) return "youtube";
  if (value.includes("x.com") || value.includes("twitter.com")) return "x";
  if (value.includes("reddit.com")) return "reddit";
  return null;
}

export function validatePublicProfileUrl(input: string): UrlValidationSuccess | UrlValidationFailure {
  const trimmed = input.trim();
  if (!trimmed) {
    return { ok: false, error: "Profile URL is required.", errorCode: "url_required" };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { ok: false, error: "Enter a valid URL including https://", errorCode: "invalid_url_format" };
  }

  if (parsed.protocol !== "https:") {
    return { ok: false, error: "Only https:// public profile URLs are supported.", errorCode: "https_required" };
  }

  const hasKnownHost = SUPPORTED_HOST_PATTERNS.some((pattern) => pattern.test(parsed.hostname));
  if (!hasKnownHost) {
    return { ok: false, error: "Supported platforms: Instagram, TikTok, YouTube, X, Reddit.", errorCode: "unsupported_source_domain" };
  }

  const platform = detectPlatform(parsed.href);
  if (!platform) {
    return { ok: false, error: "Could not identify platform from this URL.", errorCode: "unsupported_source_domain" };
  }

  if (!appearsToBeProfile(platform, parsed)) {
    return { ok: false, error: "This URL does not appear to be a public profile.", errorCode: "invalid_profile_url" };
  }

  return { ok: true, normalizedUrl: parsed.href, platform };
}
