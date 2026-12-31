import test from "node:test";
import assert from "node:assert/strict";
import { createRecording } from "../src/recording.mjs";
import { replayBatch, replayRequest } from "../src/replay.mjs";

const recording = createRecording([{
  id: "users-list",
  recordedAt: "2026-01-01T00:00:00.000Z",
  request: { method: "GET", url: "https://api.example.test/users?b=2&a=1", headers: {}, body: "" },
  response: { status: 200, statusText: "OK", headers: { "content-type": "application/json" }, body: "[{\"id\":1}]" }
}]);

test("matches requests independent of query parameter order", () => {
  const result = replayRequest(recording, { method: "get", url: "https://api.example.test/users?a=1&b=2" });
  assert.equal(result.matched, true);
  assert.equal(result.response.status, 200);
});

test("matches requests while ignoring differences in redacted query secrets and JSON secret fields", () => {
  const safe = createRecording([{
    id: "private-profile",
    request: {
      method: "POST",
      url: "https://api.example.test/profile?access_token=stored",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password: "stored", displayName: "Ada" })
    },
    response: { status: 204, headers: {}, body: "" }
  }]);
  const result = replayRequest(safe, {
    method: "POST",
    url: "https://api.example.test/profile?access_token=current",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ password: "current", displayName: "Ada" })
  });
  assert.equal(result.matched, true);
});

test("reports an actionable mismatch without fabricating a response", () => {
  const result = replayRequest(recording, { method: "POST", url: "https://api.example.test/users" });
  assert.equal(result.matched, false);
  assert.equal(result.mismatch.code, "NO_MATCH");
  assert.equal("response" in result, false);
});

test("returns deterministic aggregate replay counts", () => {
  const result = replayBatch(recording, [
    { method: "GET", url: "https://api.example.test/users?a=1&b=2" },
    { method: "DELETE", url: "https://api.example.test/users/1" }
  ]);
  assert.deepEqual({ total: result.total, matched: result.matched, mismatched: result.mismatched }, {
    total: 2, matched: 1, mismatched: 1
  });
});
