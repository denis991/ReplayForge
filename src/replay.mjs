import { findMatchingEntry } from "./matcher.mjs";
import { createRecording } from "./recording.mjs";

export function replayRequest(recording, request) {
  const safeRecording = createRecording(recording.entries);
  const entry = findMatchingEntry(safeRecording.entries, request);
  if (!entry) {
    return {
      matched: false,
      request: { method: String(request.method ?? "GET").toUpperCase(), url: String(request.url ?? "") },
      mismatch: { code: "NO_MATCH", message: "No cassette entry matches this method, URL, and request body." }
    };
  }
  return {
    matched: true,
    entryId: entry.id,
    response: structuredClone(entry.response)
  };
}

export function replayBatch(recording, requests) {
  if (!Array.isArray(requests)) throw new TypeError("Replay requests must be an array.");
  const results = requests.map(request => replayRequest(recording, request));
  return {
    total: results.length,
    matched: results.filter(result => result.matched).length,
    mismatched: results.filter(result => !result.matched).length,
    results
  };
}
