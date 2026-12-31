import { ReplayForgeError } from "./errors.mjs";

const SENSITIVE_NAME = /(?:authorization|proxy[-_]?authorization|cookie|set[-_]?cookie|token|secret|password|passwd|api[-_]?key|client[-_]?secret|access[-_]?key|session)/i;
export const REDACTED = "[REDACTED]";

export function isSensitiveName(name) {
  return SENSITIVE_NAME.test(String(name));
}

export function redactHeaders(headers = {}) {
  if (!headers || typeof headers !== "object" || Array.isArray(headers)) {
    throw new ReplayForgeError("Headers must be an object.", "INVALID_HEADERS");
  }
  return Object.fromEntries(Object.entries(headers).map(([name, value]) => [
    name,
    isSensitiveName(name) ? REDACTED : String(value)
  ]));
}

export function redactUrl(value) {
  const url = new URL(value);
  if (url.username || url.password) {
    url.username = REDACTED;
    url.password = REDACTED;
  }
  for (const key of [...url.searchParams.keys()]) {
    if (isSensitiveName(key)) url.searchParams.set(key, REDACTED);
  }
  return url.toString();
}

function redactObject(value, depth = 0) {
  if (depth > 32) throw new ReplayForgeError("JSON body nesting exceeds 32 levels.", "BODY_TOO_DEEP");
  if (Array.isArray(value)) return value.map(item => redactObject(item, depth + 1));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [
      key,
      isSensitiveName(key) ? REDACTED : redactObject(item, depth + 1)
    ]));
  }
  return value;
}

export function redactBody(body, headers = {}) {
  if (body === undefined || body === null || body === "") return body ?? "";
  const contentType = Object.entries(headers).find(([name]) => name.toLowerCase() === "content-type")?.[1] ?? "";
  if (!String(contentType).toLowerCase().includes("json")) return "[REDACTED: non-JSON body]";
  try {
    return JSON.stringify(redactObject(JSON.parse(String(body))));
  } catch (error) {
    if (error instanceof ReplayForgeError) throw error;
    return "[REDACTED: invalid JSON body]";
  }
}

export function redactInteraction(interaction) {
  const safe = structuredClone(interaction);
  if (safe.request?.url) safe.request.url = redactUrl(safe.request.url);
  if (safe.request) {
    safe.request.headers = redactHeaders(safe.request.headers);
    safe.request.body = redactBody(safe.request.body, safe.request.headers);
  }
  if (safe.response) {
    safe.response.headers = redactHeaders(safe.response.headers);
    safe.response.body = redactBody(safe.response.body, safe.response.headers);
  }
  return safe;
}
