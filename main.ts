import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I didn't drop you — your boss joined the call and I panicked. Even routers know a performance review when they see one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
