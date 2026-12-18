// Kitchen Perfumery: a beginner DIY perfume recipe inspired by the
// publicly known notes of Black Opium (black coffee, vanilla, jasmine,
// orange blossom, pear, pink pepper, patchouli, cedar). This is an
// original inspired-by blend, not the proprietary formula.
// Writes the recipe (1-1000 chars, UTF-8) to entry.txt in the output dir.

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RECIPE = `Kitchen Perfumery: Inspired-by Black Opium (original inspired-by recipe)

Makes 30 g at ~20% fragrance (eau de parfum). Weigh on a 0.01 g scale:
- Perfumer's alcohol: 24.0 g
- Vanilla oil: 1.8 g
- Black coffee oil: 1.2 g
- Jasmine oil: 0.9 g
- Orange blossom oil: 0.6 g
- Pear oil: 0.5 g
- Patchouli oil: 0.4 g
- Cedarwood oil: 0.3 g
- Pink pepper oil: 0.3 g

Steps:
1. Wash and dry a 30 ml glass bottle; keep away from flames.
2. Add the oils first and swirl: coffee-vanilla heart, jasmine and orange blossom white flowers, pear and pink pepper opening, patchouli-cedar woody base.
3. Pour in the alcohol, cap tightly, shake 30 seconds.
4. Macerate 2-4 weeks in a cool, dark cupboard, shaking every few days as it cures.
5. Rest one day, then decant into a spray bottle, leaving sediment behind.

Safety: patch-test a drop on the inner elbow for 24 hours; stop if redness or itching appears. Keep from eyes, broken skin, children and flame.`;

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
chmodSync(outPath, 0o644);

console.log(RECIPE);
console.log(`\n--- entry.txt written to ${outPath} (${[...RECIPE].length} characters) ---`);
