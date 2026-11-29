// Entry for make.fun news-image-20261128.
// Copies the prepared news image into the output directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const image = readFileSync(join(here, "entry.png"));

// Guard: refuse to emit anything that is not a PNG within the size cap.
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = pngMagic.every((byte, i) => image[i] === byte);
if (!isPng || image.length > 1048576) {
  throw new Error("entry.png is not a PNG within the 1 MiB cap");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), image);
