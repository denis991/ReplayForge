import test from "node:test";
import assert from "node:assert/strict";
import { createRecording, parseRecording } from "../src/recording.mjs";
import { redactUrl, redactBody, redactHeaders } from "../src/redaction.mjs";

const interaction = {
  id: "get-profile",
  request: {
    method: "get",
    url: "https://api.example.test/profile?access_token=secret&view=full",
    headers: { Authorization: "Bearer secret", Accept: "application/json" },
    body: ""
  },
  response: {
    status: 200,
    headers: { "Content-Type": "application/json", "Set-Cookie": "sid=private" },
    body: JSON.stringify({ user: "Ada", password: "p@ss", details: { apiKey: "key" } })
  }
};

test("creates a versioned cassette and normalizes method and URL", () => {
  const recording = createRecording([interaction]);
  assert.equal(recording.version, 1);
  assert.equal(recording.entries[0].request.method, "GET");
  assert.match(recording.entries[0].request.url, /access_token=%5BREDACTED%5D/);
});

test("redacts sensitive headers and nested JSON fields", () => {
  const entry = createRecording([interaction]).entries[0];
  assert.equal(entry.request.headers.Authorization, "[REDACTED]");
  assert.equal(entry.response.headers["Set-Cookie"], "[REDACTED]");
  assert.deepEqual(JSON.parse(entry.response.body), {
    user: "Ada", password: "[REDACTED]", details: { apiKey: "[REDACTED]" }
  });
});

test("redacts URL query parameters with secret-like names", () => {
  assert.match(redactUrl("https://example.test/?token=abc&q=hello"), /token=%5BREDACTED%5D/);
});

test("does not persist arbitrary non-JSON request bodies", () => {
  assert.equal(redactBody("private payload", { "content-type": "text/plain" }), "[REDACTED: non-JSON body]");
});

test("rejects unsupported recording versions", () => {
  assert.throws(() => parseRecording(JSON.stringify({ format: "replayforge-recording", version: 99, entries: [] })), /version/i);
});

test("rejects invalid HTTP statuses", () => {
  assert.throws(() => createRecording([{ ...interaction, response: { status: 700 } }]), /HTTP status/i);
});
