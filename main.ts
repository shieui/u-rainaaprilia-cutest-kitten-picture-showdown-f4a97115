import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
// Honour the grading env vars when set; fall back to the shipped art and /output.
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? here;
const source = join(inputDir, "kitten.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dest = join(outDir, "entry.png");

// A PNG must start with its 8-byte signature; refuse anything else before copying.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

if (!existsSync(source)) {
  console.error("kitten.png not found next to main.ts");
  process.exit(1);
}

const art = readFileSync(source);
if (art.length < 8 || !art.subarray(0, 8).equals(PNG_SIGNATURE)) {
  console.error("kitten.png is not a valid PNG (bad signature)");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);

// Read back and verify: the output must be byte-identical to the source art.
const written = readFileSync(dest);
if (!written.equals(art)) {
  console.error("verification failed: /output/entry.png differs from kitten.png");
  process.exit(1);
}
console.log(`Wrote ${dest} (${written.length} bytes, verified)`);
