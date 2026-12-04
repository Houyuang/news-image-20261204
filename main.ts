// Entry point for this submission.
//
// The whole job here is deliberately narrow: locate the artwork that
// ships alongside this file, confirm it really is there, and hand its
// absolute path to whoever ran the script. Nothing is copied, opened
// for editing, or transformed — presence is the only question.

import { stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Anchor everything to this module's own location. Using the caller's
// working directory would give a different (and wrong) answer whenever
// the script is invoked from somewhere else, so it is never consulted.
const moduleFile = fileURLToPath(import.meta.url);
const moduleDir = dirname(moduleFile);

// The artwork always lives next to the script, under this fixed name.
const artworkPath = join(moduleDir, "entry.jpg");

async function confirmArtwork(): Promise<void> {
  // stat() both proves existence and describes what sits at the path,
  // which lets one call answer the two questions this script cares
  // about: is something there, and is that something a plain file?
  let details;
  try {
    details = await stat(artworkPath);
  } catch {
    // A failed stat here means we cannot vouch for the file at all,
    // so report it as missing rather than guessing at the cause.
    console.error(`error: artwork not found at ${artworkPath}`);
    process.exit(1);
  }

  if (!details.isFile()) {
    // A directory (or anything else) bearing the right name still
    // leaves the submission without its artwork, so it fails too.
    console.error(`error: expected a regular file at ${artworkPath}`);
    process.exit(1);
  }

  // Success is signalled by the path itself, on stdout, nothing more.
  console.log(artworkPath);
}

await confirmArtwork();
