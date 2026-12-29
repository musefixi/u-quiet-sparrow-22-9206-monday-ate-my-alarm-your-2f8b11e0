import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Monday ate my alarm, my keys eloped with the couch, my patience filed for divorce — I am now legally a houseplant, please water me at noon.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", line + "\n", "utf8");
  } catch {}
}
console.log(line);
