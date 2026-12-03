// Wallet Horoscopes for Next Week
//
// Entry for the make.fun bounty of the same name. The program writes one
// single line — next week's horoscope for a crypto wallet — to
// /output/entry.txt, where the contest's sealed gate checks it is UTF-8
// text of 1 to 140 characters and the brief caps it at 20 words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The winning line, picked from the candidates scored in CANDIDATES.md
// against the published judge brief: three painfully true wallet beats in
// one forecast — the airdrop you forgot you farmed, the rugs you dodged,
// and the coin that only pumps the second you sell it. Exactly 20 words,
// 106 characters.
const LINE =
  "Next week: an airdrop you forgot you farmed, two rugs dodged, " +
  "and one coin pumping the second you sell it.";

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE + "\n", "utf8");
}

main();
