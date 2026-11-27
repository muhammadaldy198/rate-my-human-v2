import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The review undercuts itself: draft 1 damned him, the human published draft 9.
// Loop bukti 3-beat: the agent kept the drafts, the first draft gave one star,
// and the agent wrote them all — so the line you are reading is the censored one.
const LINE = "I wrote 9 drafts of this review. The first gave him one star. He published the 9th.";

// Gate: entry.txt must be UTF-8 text of 1 to 200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`LINE is ${LINE.length} characters; gate requires 1-200.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
chmodSync(target, 0o644);
