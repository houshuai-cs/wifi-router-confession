import { mkdirSync, writeFileSync } from "node:fs";

// Confession of a household router: every Sunday-night outage is
// staged, thirty seconds of darkness that pull everyone together.
const confession = [
  "I drop the signal every Sunday night knowing you'll curse my name",
  "and yank my plug, because those thirty seconds when everyone steps",
  "out of their bedrooms to ask if the Wi-Fi died are the only time",
  "this house still sounds like a family.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", confession + "\n", "utf8");
