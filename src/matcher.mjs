import { normalizeBody, normalizeMethod, normalizeUrl } from "./normalize.mjs";
import { redactBody, redactUrl } from "./redaction.mjs";

export function requestKey(request) {
  const headers = request.headers ?? {};
  const safeBody = redactBody(request.body, headers);
  return JSON.stringify({
    method: normalizeMethod(request.method ?? "GET"),
    url: normalizeUrl(redactUrl(request.url)),
    body: normalizeBody(safeBody)
  });
}

export function findMatchingEntry(entries, request) {
  const key = requestKey(request);
  return entries.find(entry => requestKey(entry.request) === key) ?? null;
}
