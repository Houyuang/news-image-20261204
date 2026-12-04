// Entry checker for news-image-20261204 — runs on Node 22 and
// relies solely on the Node standard library.
//
// What it does, in brief: find entry.jpg in the same directory as
// this file, make sure it is really there and really a file, then
// print where it lives. The picture itself is left completely
// alone — nothing here opens, copies, or alters it. When the check
// fails, the reason goes to stderr and the process exits with 1.

import { existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Anchor everything to this module's own location. Using
// import.meta.url keeps the lookup correct no matter which
// directory the caller happens to run the command from.
const ownDir = dirname(fileURLToPath(import.meta.url));

// entry.jpg is expected to sit right next to this script.
const entryPath = join(ownDir, "entry.jpg");

// First failure mode: nothing exists at the expected path at all.
if (!existsSync(entryPath)) {
  console.error(`entry image is missing: ${entryPath}`);
  process.exit(1);
}

// Second failure mode: something is there, but it is not an
// ordinary file — a folder named entry.jpg would land here.
if (!statSync(entryPath).isFile()) {
  console.error(`entry image is not a regular file: ${entryPath}`);
  process.exit(1);
}

// Success: report the artwork's absolute path on stdout.
console.log(entryPath);
