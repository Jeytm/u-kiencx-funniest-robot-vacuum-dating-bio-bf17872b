// Funniest Robot Vacuum Dating Bio — entry for
// u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
//
// Writes one funny one-line dating bio (1–160 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const BIO =
  "Low battery, high standards. I'll map your place on date one, then get stuck under the couch and pretend it was intentional.";

// The gate: /output/entry.txt must be UTF-8 text of 1–160 chars, not only
// whitespace. Refuse to write an entry that would fail it.
if (BIO.length < 1 || BIO.length > 160 || BIO.trim().length === 0) {
  throw new Error(`Bio fails the gate: ${BIO.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, BIO, "utf8");
console.log(`Wrote ${BIO.length} chars to ${outPath}`);
