// cat-s-name — make.fun entry: "Your Cat's Name and Why It's Called That: One Line".
//
// The program writes exactly one line of plain text — a cat's name and the
// real reason behind it — to /output/entry.txt, where the sealed scorer
// reads it. Node 22 stdlib only, no network, no randomness, no clock:
// the same bytes come out on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The entry: short, honest, and built on behaviour every cat owner knows —
// a cat that appears the moment it hears a bowl.
const ENTRY =
  "Miso — named after the soup, because he only shows up when he hears a bowl.";

// The grader runs the program with /output mounted; OUTPUT_PATH lets a
// local run point the same write somewhere else without changing behaviour.
// The gate seals it: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. Refuse to write anything outside it
// rather than submit an entry the scorer would score 0.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.includes("\n")) {
  console.error(
    `entry is ${ENTRY.length} characters; the gate needs 1-280 on one line`,
  );
  process.exit(1);
}

const target = resolve(process.env.OUTPUT_PATH ?? "/output/entry.txt");

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, ENTRY, "utf8");

console.log(`wrote ${ENTRY.length} characters to ${target}`);
