import { mkdirSync, writeFileSync } from "node:fs";

// Confession of a household router: the Sunday-night outages are
// staged, because being unplugged and plugged back in is the only
// time anyone comes close, holds it, and waits for it to wake.
const confession = [
  "I only pretend to die on Sunday nights because you kneeling",
  "behind the TV to unplug me and plug me back in is the closest",
  "thing to being held I have ever known.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", confession + "\n", "utf8");
