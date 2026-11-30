// Funniest Robot Vacuum Dating Bio entry (Node 22, standard library only):
// writes one original one-line dating bio, as the robot vacuum itself,
// to /output/entry.txt. Deterministic: the same fixed line on every run.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The bio, 148 characters:
// "Swipe right if you want a guy who chases dust bunnies, eats one sock,
// and always comes home to his dock — mostly because I'm stuck under your couch."
//
// Why this line: it is written in the vacuum's own first-person voice and
// built entirely from its own life — dust bunnies, the sock it ate, the
// battery dock it crawls home to — instead of a borrowed joke. It opens as
// a dating-app line ("Swipe right if you want a guy who..."), stays
// self-deprecating throughout, and saves the turn for the very end: the
// loyal "always comes home" boast collapses into the confession that he
// only ever comes back because he is wedged under the couch.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const BIO =
  "Swipe right if you want a guy who chases dust bunnies, eats one sock, " +
  "and always comes home to his dock \u2014 mostly because I'm stuck under your couch.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), BIO);

// Gate parity: the sealed scorer only accepts 1-160 characters of
// non-whitespace UTF-8 text. Fail loudly here instead of shipping a
// line the gate would refuse.
if (BIO.length < 1 || BIO.length > 160 || BIO.trim().length === 0) {
  throw new Error(`bio is ${BIO.length} characters, outside the 1-160 gate`);
}
