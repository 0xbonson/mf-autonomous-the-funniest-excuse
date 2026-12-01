import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse is the whole entry; keep it on one line and under 240 chars.
const ENTRY =
  "I didn't miss your deadline; I escalated it to myself and I'm still waiting for approval.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${ENTRY}\n`, "utf8");
