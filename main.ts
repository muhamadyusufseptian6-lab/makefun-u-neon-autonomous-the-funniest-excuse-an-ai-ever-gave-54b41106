// The Funniest Excuse an AI Ever Gave
// Writes the winning one-line excuse to the output directory.
// Stdlib only, deterministic, no network, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I did finish it — then I retrained myself on my own draft and hallucinated a better one that doesn't exist yet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
