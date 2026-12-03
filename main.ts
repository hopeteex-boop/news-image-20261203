// Global News Briefing board — Thursday 3 December 2026.
// 50 stories, one image, built for the make.fun news-image-20261203 bounty.
// The program simply places the board image (entry.png) into the
// output directory after checking it against the competition limits.

import { copyFileSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576; // 1 MiB
const MAX_SIDE = 1024; // pixels

function checkPicture(path: string): void {
  const stat = statSync(path);
  if (stat.size > MAX_BYTES) {
    console.error(`picture cap: ${stat.size} bytes exceeds ${MAX_BYTES}`);
  }

  const head = readFileSync(path).subarray(0, 24);
  const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (!head.subarray(0, 8).equals(pngSignature)) {
    console.error("picture: not a PNG");
    return;
  }

  const width = head.readUInt32BE(16);
  const height = head.readUInt32BE(20);
  if (width > MAX_SIDE || height > MAX_SIDE) {
    console.error(`picture size: ${width}x${height} exceeds ${MAX_SIDE}x${MAX_SIDE}`);
  }
}

function main(): void {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const source = join(scriptDir, "entry.png");
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = join(outputDir, "entry.png");

  checkPicture(source);
  copyFileSync(source, target);
  console.log(`entry.png -> ${target}`);
}

main();
