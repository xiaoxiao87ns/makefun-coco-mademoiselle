import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Paris Kitchen Chypre — an inspired-by home blend (30 ml spray)
You need: 30 ml perfumer's alcohol (or plain vodka), 30 ml amber spray bottle, small funnel, coffee filter.
1. Pour alcohol into bottle. Add base: patchouli 3 drops, vetiver 2 drops, vanilla oleoresin 2 drops, white musk 6 drops. Swirl, rest 2 hours — my cold-settle twist: earthy base mellows first, so it never smells sharp.
2. Add heart: May rose absolute (pre-diluted) 4 drops, jasmine 2 drops, lychee fragrance oil 3 drops.
3. Add top last: Sicilian orange 8 drops, bergamot 6 drops. Swirl 30 seconds.
4. Filter through coffee filter back into bottle. Rest 4 hours, shake gently. Spray pulse points; lasts 4-6 hours. Patch test first.`;

if (entry.length < 1 || entry.length > 800) {
  throw new Error(`entry.txt must be 1-800 characters, got ${entry.length}`);
}
if (!entry.trim()) {
  throw new Error("entry.txt must not be only whitespace");
}

mkdirSync("output", { recursive: true });
writeFileSync(join("output", "entry.txt"), entry, "utf8");
console.log(`Wrote output/entry.txt (${entry.length} characters)`);
