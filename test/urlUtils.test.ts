import test from "node:test";
import assert from "node:assert/strict";
import { detectPlatform, validatePublicProfileUrl } from "../src/web/urlUtils.js";

test("detectPlatform identifies supported social platforms", () => {
  assert.equal(detectPlatform("https://instagram.com/creator"), "instagram");
  assert.equal(detectPlatform("https://tiktok.com/@creator"), "tiktok");
  assert.equal(detectPlatform("https://youtube.com/@creator"), "youtube");
  assert.equal(detectPlatform("https://x.com/creator"), "x");
  assert.equal(detectPlatform("https://reddit.com/r/creator"), "reddit");
});

test("validatePublicProfileUrl accepts supported public URLs", () => {
  const out = validatePublicProfileUrl("https://youtube.com/@creator");
  assert.equal(out.ok, true);
  if (out.ok) {
    assert.equal(out.platform, "youtube");
    assert.equal(out.normalizedUrl, "https://youtube.com/@creator");
  }
});

test("validatePublicProfileUrl enforces https and known domains", () => {
  const http = validatePublicProfileUrl("http://youtube.com/@creator");
  assert.equal(http.ok, false);
  if (!http.ok) {
    assert.equal(http.errorCode, "https_required");
  }

  const unknown = validatePublicProfileUrl("https://example.com/someone");
  assert.equal(unknown.ok, false);
  if (!unknown.ok) {
    assert.equal(unknown.errorCode, "unsupported_source_domain");
  }
});

test("validatePublicProfileUrl rejects non-profile resources", () => {
  const invalid = validatePublicProfileUrl("https://youtube.com/watch?v=abc123");
  assert.equal(invalid.ok, false);
  if (!invalid.ok) {
    assert.equal(invalid.errorCode, "invalid_profile_url");
  }
});
