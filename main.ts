// Entry for make.fun's "Name the Final Boss" bounty
// (u-shino-name-the-final-boss-bba81f6d).
// Writes the one final-boss name, and nothing else, to /output/entry.txt.
// "Wormwood Crown": wormwood, the bitter star that falls in the
// apocalypse, joined to the last crown still standing — two words,
// heavy to say aloud, easy to remember, no explanation attached.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "Wormwood Crown";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
