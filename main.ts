// The Coco Mademoiselle Copycat Perfume Recipe
// A tiny Node 22 program: it validates one short
// recipe and writes it where the grader looks.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bright citrus on top, rose and jasmine in the heart,
// clean patchouli-musk underneath: the public notes,
// rebuilt as a beginner-friendly home blend with
// ordinary equipment and a ten-day maceration.
const LINE =
  "Morning in Paris, inspired by Coco Mademoiselle (an " +
  "original home blend). In a 10 ml vial: 4 drops Sicilian " +
  "orange oil, 4 drops bergamot, 3 drops May rose absolute, " +
  "3 drops jasmine, 1 drop lychee fragrance oil, 3 drops " +
  "patchouli, 2 drops vetiver, 2 drops perfume-grade " +
  "vanilla, 3 drops white musk. Top up with perfumer's " +
  "alcohol to 8 ml. Shake, macerate 10 days in the dark " +
  "shaking daily, then rest 2 days. Spray once on the neck " +
  "and wrists: bright citrus first, a rose-jasmine heart, " +
  "then clean patchouli-musk that lasts all day. Store " +
  "cool and dark; patch-test first.";

const LIMIT = 800;

function validate(text: string): void {
  if (!text.trim()) throw new Error("recipe must not be blank");
  if (text.length > LIMIT) {
    throw new Error(`recipe is ${text.length} chars, limit ${LIMIT}`);
  }
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

validate(LINE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
console.log(LINE);
console.log(`recipe written: ${LINE.length}/${LIMIT} characters`);
