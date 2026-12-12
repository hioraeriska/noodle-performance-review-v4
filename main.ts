import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : resolve(here, "/output");

const review =
  "★★★☆☆ 2:17 a.m. performance review: you boiled me while typing 'resilient' in your self-review. I was the only deadline you met all quarter.";

if ([...review].length > 199) {
  throw new Error("review exceeds 199 characters");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
