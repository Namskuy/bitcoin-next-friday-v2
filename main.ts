// Bitcoin Next Friday: One Number, One Reason — v2 entry program.
// Writes exactly one line to the output file. No network, no input,
// no randomness: the number and its single reason are fixed in code.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Why this number (see FUNNEL.md for sources, checked Mon 14 Dec 2026):
//   Friday 18 Dec 2026 08:00 UTC is itself a Deribit weekly expiry:
//   $1.56B open interest, max pain $51,000 (+7.7% vs the $47,369 index
//   at read time; spot ~$47,512 later that morning), put/call 0.77,
//   largest strike $60,000 ($148.1M) — worthless at a $51,000 print.
//   One mechanism, dated to the exact morning being called. That is
//   the whole reason; v1 stacked three reasons and ranked 4103/5250.
const ENTRY =
  "BTC Fri Dec 18: $51,000. At 08:00 UTC $1.56B of Deribit options expire at $51,000 max pain; dealers pin it there and the $60k call crowd gets paid nothing.";

// Gate is 1-160 characters of UTF-8 text: refuse loudly rather than
// emit an invalid entry file.
if (ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
