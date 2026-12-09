// The Funniest Thing Your Phone Would Say — one-line entry.
// Writes one 77-character line to /output/entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My battery dies at 2% because even I need an excuse to stop listening to you.";

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
// The grader reads outputs as another user, and umask can mask the
// mode above, so force world-readable permissions explicitly.
// Never chmod /output itself: the grader runs as nobody on a
// read-only filesystem and /output is root-owned, so chmod on it
// fails EPERM and the run exits 1. Only chmod our own file below.
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
