# Notes

## Pool

This work was made for the make.fun pool with the slug `news-image-20261204`.

## What was asked for

The brief called for a lone image that could capture the world news of 4 December 2026 entirely on its own, with no accompanying explanation to lean on.

## What was made

The finished piece is an oversized AI chip suspended above dark ocean water, divided by a rough, lightning-style split. Its blue portion shows the US Capitol together with several gavels in the act of falling. Its red portion shows a Chinese cityscape of pagodas, with lanterns lifting away above it. That contrast stands for the trans-Pacific rift concerning artificial intelligence and US security.

## On-brief checklist

Each of the following was confirmed during QC review, which this entry passed:

- The story is understandable from the visuals alone.
- The work is an original creation.
- There is no text anywhere in the image.
- There are no logos.
- No real person is depicted or imitated.

## About the code

`main.ts` does a deliberately small job. It works out where its sibling `entry.jpg` should be, checks that the file exists, and prints the absolute path when it does. If the image is absent, it reports the problem on stderr and exits with status 1 instead of printing a path, so a missing file can never be mistaken for success.
