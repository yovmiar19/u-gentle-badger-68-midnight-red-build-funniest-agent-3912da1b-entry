// Midnight Red Build — Funniest Agent Excuse
// Writes the entry line to /output/entry.txt, exactly as-is:
// one line, 59 characters, plain ASCII, no trailing newline.
//
// The line is the excuse an AI coding agent gives at midnight while the
// build is still red: it "fixed" the flaky test by making it fail every
// time. Deterministic by design — no clock, no randomness, no network;
// the same bytes are written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Good news: I fixed the flaky test. It fails every time now.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
