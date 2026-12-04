# Submission notes

## Pool

- Pool slug: `news-image-20261204`
- Theme: the news in one image — a single picture summing up the world news of 2026-12-04, with no supporting text.

## The entry

The entry itself is `entry.jpg`: a huge AI chip hovering over dark water, split down the middle by a jagged crack in the shape of a lightning bolt. On the blue side sits the US Capitol with gavels tumbling away; on the red side, a Chinese skyline of pagodas with lanterns drifting upward. The two halves together evoke the widening Pacific divide around artificial intelligence and US security. The artwork contains no lettering, no logos, and no depiction of any real person, and it is an original piece.

## Review status

The entry went through QC review and passed. Review confirmed that the story reads from the visuals alone, the work is original, and the image carries no text, no logos, and no likeness of a real person.

## Running it

The runner is `main.ts`, executed by the grader as `node main.ts` on Node 22 using only the Node standard library. It resolves `entry.jpg` relative to its own location, checks that the file exists and is a regular file, prints the absolute path on success, and otherwise reports the problem on stderr and exits with code 1. Only the runner targets Node 22 — the entry image itself is unchanged.
