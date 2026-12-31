import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { randomUUID } from "node:crypto";
import { parseRecording, stringifyRecording } from "./recording.mjs";

export async function readRecording(path) {
  return parseRecording(await readFile(path, "utf8"));
}

export async function writeRecording(path, recording) {
  const serialized = stringifyRecording(recording);
  await mkdir(dirname(path), { recursive: true });
  const temporary = `${path}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporary, serialized, { encoding: "utf8", flag: "wx", mode: 0o600 });
    await rename(temporary, path);
  } catch (error) {
    try { await (await import("node:fs/promises")).unlink(temporary); } catch {}
    throw error;
  }
  return { path, bytes: Buffer.byteLength(serialized), entries: recording.entries.length };
}
