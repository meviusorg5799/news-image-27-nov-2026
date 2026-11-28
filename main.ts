import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1024 * 1024; // 1 MiB, the competition limit

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  console.error(`error: entry.png is missing (expected at ${source}); nothing to write`);
  process.exit(1);
}

const { size } = statSync(source);
if (size > MAX_BYTES) {
  console.error(
    `error: entry.png is ${size} bytes, over the 1 MiB (${MAX_BYTES} byte) limit; refusing to write an invalid entry`,
  );
  process.exit(1);
}
if (size === 0) {
  console.error("error: entry.png is empty (0 bytes); refusing to write an invalid entry");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${target} (${size} bytes)`);
