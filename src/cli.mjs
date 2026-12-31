#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { createRecording } from "./recording.mjs";
import { replayBatch } from "./replay.mjs";
import { readRecording, writeRecording } from "./store.mjs";

function usage() {
  console.log(`ReplayForge — local HTTP cassette recorder and deterministic replayer

Commands:
  replayforge record --input interactions.json --out cassette.json
  replayforge replay --cassette cassette.json --requests requests.json

The record command imports an array of captured request/response exchanges and
redacts sensitive values before writing. It does not start a network proxy.
`);
}

function option(args, name) {
  const index = args.indexOf(name);
  if (index < 0 || !args[index + 1] || args[index + 1].startsWith("--")) {
    throw new Error(`Missing required option ${name}`);
  }
  return args[index + 1];
}

async function main(args) {
  const [command, ...rest] = args;
  if (!command || command === "--help" || command === "-h") return usage();

  if (command === "record") {
    const input = JSON.parse(await readFile(option(rest, "--input"), "utf8"));
    if (!Array.isArray(input)) throw new Error("Input must be a JSON array of HTTP interactions.");
    const recording = createRecording(input, { redact: true });
    const result = await writeRecording(option(rest, "--out"), recording);
    console.log(JSON.stringify({ ok: true, ...result, redaction: "enabled" }, null, 2));
    return;
  }

  if (command === "replay") {
    const cassette = await readRecording(option(rest, "--cassette"));
    const requests = JSON.parse(await readFile(option(rest, "--requests"), "utf8"));
    const result = replayBatch(cassette, requests);
    console.log(JSON.stringify(result, null, 2));
    if (result.mismatched > 0) process.exitCode = 2;
    return;
  }
  throw new Error(`Unknown command: ${command}`);
}

main(process.argv.slice(2)).catch(error => {
  console.error(`ReplayForge: ${error.message}`);
  process.exitCode = 1;
});
