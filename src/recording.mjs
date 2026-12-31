import { ReplayForgeError } from "./errors.mjs";
import { normalizeMethod, normalizeUrl } from "./normalize.mjs";
import { redactInteraction } from "./redaction.mjs";

export const RECORDING_FORMAT = "replayforge-recording";
export const RECORDING_VERSION = 1;
const MAX_ENTRIES = 10000;

function validateHeaders(headers, label) {
  if (headers === undefined || headers === null) return {};
  if (typeof headers !== "object" || Array.isArray(headers)) {
    throw new ReplayForgeError(`${label} headers must be an object.`, "INVALID_HEADERS");
  }
  return Object.fromEntries(Object.entries(headers).map(([name, value]) => {
    if (!name || typeof value !== "string" && typeof value !== "number") {
      throw new ReplayForgeError(`${label} header names and values must be scalar strings.`, "INVALID_HEADERS");
    }
    return [name, String(value)];
  }));
}

export function validateInteraction(entry, index = 0) {
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
    throw new ReplayForgeError(`Entry ${index} must be an object.`, "INVALID_ENTRY");
  }
  const request = entry.request;
  const response = entry.response;
  if (!request || !response) throw new ReplayForgeError(`Entry ${index} needs request and response objects.`, "INVALID_ENTRY");
  if (typeof request.url !== "string") throw new ReplayForgeError(`Entry ${index} request.url is required.`, "INVALID_ENTRY");
  const status = Number(response.status);
  if (!Number.isInteger(status) || status < 100 || status > 599) {
    throw new ReplayForgeError(`Entry ${index} response.status must be an HTTP status from 100 to 599.`, "INVALID_STATUS");
  }
  const recordedAt = entry.recordedAt ?? new Date(0).toISOString();
  if (Number.isNaN(Date.parse(recordedAt))) throw new ReplayForgeError(`Entry ${index} recordedAt must be a date string.`, "INVALID_TIMESTAMP");
  return {
    id: String(entry.id ?? `entry-${index + 1}`),
    recordedAt: new Date(recordedAt).toISOString(),
    request: {
      method: normalizeMethod(request.method ?? "GET"),
      url: normalizeUrl(request.url),
      headers: validateHeaders(request.headers, "Request"),
      body: request.body === undefined || request.body === null ? "" : String(request.body)
    },
    response: {
      status,
      statusText: String(response.statusText ?? ""),
      headers: validateHeaders(response.headers, "Response"),
      body: response.body === undefined || response.body === null ? "" : String(response.body)
    }
  };
}

export function createRecording(entries, { redact = true } = {}) {
  if (!Array.isArray(entries)) throw new ReplayForgeError("Recording entries must be an array.", "INVALID_RECORDING");
  if (entries.length > MAX_ENTRIES) throw new ReplayForgeError(`Recording exceeds the ${MAX_ENTRIES} entry limit.`, "TOO_MANY_ENTRIES");
  const normalized = entries.map((entry, index) => validateInteraction(entry, index));
  return {
    format: RECORDING_FORMAT,
    version: RECORDING_VERSION,
    entries: redact ? normalized.map(redactInteraction) : normalized
  };
}

export function parseRecording(text) {
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (error) {
    throw new ReplayForgeError("Recording file is not valid JSON.", "INVALID_JSON", { cause: error });
  }
  if (parsed?.format !== RECORDING_FORMAT) throw new ReplayForgeError("Unsupported recording format.", "UNSUPPORTED_FORMAT");
  if (parsed?.version !== RECORDING_VERSION) throw new ReplayForgeError("Unsupported recording version.", "UNSUPPORTED_VERSION");
  return createRecording(parsed.entries);
}

export function stringifyRecording(recording) {
  const safe = createRecording(recording.entries);
  return JSON.stringify(safe, null, 2) + "\n";
}
