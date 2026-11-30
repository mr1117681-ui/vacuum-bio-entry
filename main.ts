// Writes one dating-app bio line to entry.txt.
// Deterministic: no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const bio =
  "I clean up after you, I remember every crumb, and I always come home to my dock \u2014 but I did eat your left sock in 2023, and I'd do it again.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), bio, "utf8");
