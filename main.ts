import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "kitten.png");
const outDir = "/output";
const dest = join(outDir, "entry.png");

if (!existsSync(source)) {
  console.error("kitten.png not found next to main.ts");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);
console.log(`Wrote ${dest}`);
