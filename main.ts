// The GPS Has No Idea Where You Are — make.fun entry.
//
// One line, spoken by a cheerful navigation unit to a driver who is
// completely lost. The joke leans on the GPS's own calm, confident voice
// and the situation itself: it keeps directing with total self-assurance
// long after it has quietly given up knowing where anything is.
//
// The line is assembled from parts on purpose: the turn instruction keeps
// the GPS register, the aside is the confession, and the closing reframes
// being lost as a shared achievement. No "recalculating" gag — that one
// has been heard ten thousand times already.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const TURN = "In 100 metres, turn left";
const ASIDE = "or don't. I've been winging it since the second roundabout";
const CLOSER = "but look how far we've come together.";

const line = `${TURN} — ${ASIDE}, ${CLOSER}`;

// The gate only accepts 1–200 characters of real text, so fail loudly
// here instead of shipping a line the scorer would refuse.
const text = line.trim();
if (text.length < 1 || text.length > 200 || text.includes("\n")) {
  throw new Error(`entry line fails the gate: ${text.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, text + "\n", "utf8");
chmodSync(outFile, 0o644);
