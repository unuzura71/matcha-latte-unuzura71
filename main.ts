import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short iced matcha latte recipe, all in grams.
// Ratio: 4g matcha whisked in 40g water (1:10, concentrated enough
// to stay vivid over ice), 150g milk, 10g honey. Sifting plus a
// paste-first whisk prevents clumps; pouring over a spoon layers it.
const entry = [
  "4g ceremonial matcha, 40g water at 75°C, 150g cold whole milk, 10g honey, 120g ice.",
  "1. Sift matcha into a bowl. Add 10g of the water, whisk to a smooth paste, then add the rest and whisk in a fast W motion for 20 seconds until frothy, no clumps.",
  "2. Stir honey into milk. Fill a glass with ice, pour milk in.",
  "3. Pour matcha slowly over the back of a spoon so it layers on top. Stir before drinking.",
  "Tip: never use boiling water—above 80°C matcha turns bitter; 75°C keeps it sweet and vivid green.",
  "",
].join("\n");

// Gate guard: entry.txt must be UTF-8 text of 1 to 500 characters,
// not only white space. Count Unicode code points, not bytes, and
// fail loudly rather than write an invalid entry.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 500 || entry.trim().length === 0) {
  throw new Error(`matcha latte recipe breaks the gate: ${charCount} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
