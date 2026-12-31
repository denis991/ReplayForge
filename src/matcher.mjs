import { normalizeBody, normalizeMethod, normalizeUrl } from "./normalize.mjs";

export function requestKey(request) {
  return JSON.stringify({
    method: normalizeMethod(request.method ?? "GET"),
    url: normalizeUrl(request.url),
    body: normalizeBody(request.body)
  });
}

export function findMatchingEntry(entries, request) {
  const key = requestKey(request);
  return entries.find(entry => requestKey(entry.request) === key) ?? null;
}
