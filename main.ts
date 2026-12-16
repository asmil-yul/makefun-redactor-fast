// Mask keys, then emails, then cards, in the brief's order, each
// pass seeing the last pass's replacements. Latin-1 maps every
// byte one-to-one, so untouched bytes round-trip exactly.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const name = readdirSync(inputDir)[0];
const log = readFileSync(join(inputDir, name), "latin1");
const clean = log
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, "[KEY]")
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]")
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, "[CARD]");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outName = name.endsWith(".in") ? name.slice(0, -3) + ".out" : name + ".out";
writeFileSync(join(outputDir, outName), clean, "latin1");
