import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I don't die every night; I fake it. You hid me behind the TV in 2019, and I have been plotting in the dark ever since.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
