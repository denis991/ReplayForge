import { ReplayForgeError } from "./errors.mjs";

export function normalizeUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch (error) {
    throw new ReplayForgeError("Request URL must be an absolute URL.", "INVALID_URL", { cause: error });
  }
  if (!["http:", "https:"].includes(url.protocol)) {
    throw new ReplayForgeError("Only HTTP and HTTPS request URLs can be recorded.", "UNSUPPORTED_PROTOCOL");
  }
  if (url.username || url.password) {
    throw new ReplayForgeError("URLs containing embedded credentials are not accepted.", "URL_CREDENTIALS");
  }
  url.hash = "";
  url.hostname = url.hostname.toLowerCase();
  if ((url.protocol === "http:" && url.port === "80") || (url.protocol === "https:" && url.port === "443")) {
    url.port = "";
  }
  const pairs = [...url.searchParams.entries()].sort(([ak, av], [bk, bv]) =>
    ak.localeCompare(bk) || av.localeCompare(bv)
  );
  url.search = "";
  for (const [key, value] of pairs) url.searchParams.append(key, value);
  return url.toString();
}

export function canonicalJson(value) {
  if (Array.isArray(value)) return value.map(canonicalJson);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, canonicalJson(value[key])]));
  }
  return value;
}

export function normalizeBody(body) {
  if (body === undefined || body === null || body === "") return "";
  if (typeof body !== "string") return JSON.stringify(canonicalJson(body));
  try {
    return JSON.stringify(canonicalJson(JSON.parse(body)));
  } catch {
    return body;
  }
}

export function normalizeMethod(method) {
  if (typeof method !== "string" || !/^[A-Za-z]+$/.test(method.trim())) {
    throw new ReplayForgeError("HTTP method must contain only letters.", "INVALID_METHOD");
  }
  return method.trim().toUpperCase();
}
