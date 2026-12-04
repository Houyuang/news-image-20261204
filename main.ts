// Runner for the news-image-20261204 entry (Node 22, standard
// library only).
//
// Its single responsibility: confirm that the submitted artwork,
// entry.jpg, sits in the same folder as this script, and report the
// artwork's absolute path on stdout. The image is never read into
// memory, copied, or modified — this is purely a presence check, and
// a missing or non-file entry is reported on stderr with exit code 1.

import { existsSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Derive this script's own folder from its module URL. Resolving
// against the process working directory instead would break whenever
// the script is launched from a different directory.
const here = dirname(fileURLToPath(import.meta.url));

// The artwork's expected location: right beside this file.
const imagePath = resolve(here, "entry.jpg");

// Bail out early when nothing exists at the expected location.
if (!existsSync(imagePath)) {
  console.error(`missing entry image: ${imagePath}`);
  process.exit(1);
}

// Something is there — make sure it is an ordinary file rather than,
// say, a directory that happens to carry the same name.
if (!statSync(imagePath).isFile()) {
  console.error(`not a regular file: ${imagePath}`);
  process.exit(1);
}

// All checks passed: hand the caller the absolute path.
console.log(imagePath);
