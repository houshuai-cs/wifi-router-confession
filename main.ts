import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I drop the signal every Sunday night knowing you'll curse my name and yank my plug, because those thirty seconds when everyone steps out of their bedrooms to ask if the Wi-Fi died are the only time this house still sounds like a family.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
