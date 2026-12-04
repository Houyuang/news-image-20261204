// Entry locator for the 2026-12-04 news image submission.
//
// The artwork lives beside this script as entry.jpg. Running the
// program confirms that file is present and reports where it is.

import { dirname, fromFileUrl, join } from "jsr:@std/path";

const IMAGE_NAME = "entry.jpg";

// Resolve the folder that holds this script, then point at the image.
function resolveImageLocation(): string {
  const folder = dirname(fromFileUrl(import.meta.url));
  return join(folder, IMAGE_NAME);
}

async function run(): Promise<void> {
  const target = resolveImageLocation();

  let found = false;
  try {
    const details = await Deno.stat(target);
    found = details.isFile;
  } catch {
    found = false;
  }

  if (!found) {
    // Fail loudly so a missing artwork file is never mistaken for success.
    console.error(`Error: expected the entry image at ${target}, but it was not found there.`);
    Deno.exit(1);
  }

  console.log(target);
}

if (import.meta.main) {
  await run();
}
