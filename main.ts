// One-Star Reviews of Planet Earth — make.fun program/v1 entry.
//
// Writes a single one-line 1-star review of Planet Earth to
// $MAKEFUN_OUTPUT_DIR/entry.txt (the grader sandbox sets this; local runs
// fall back to a repo-relative output/ directory).
//
// The line is chosen against the judge brief (z-ai/glm-5.3-flash, criteria
// in priority order): it must read as a review of the planet, land its laugh
// from the observation itself, name a specific recognisable flaw, work as
// one tight line, and offer a fresh angle.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Revision: cut the filler opener ("Beautiful planet, but" wastes words —
// criterion 4) and sharpen both beats. Perfect tense ("has dropped
// everything I've ever owned") makes gravity a lived complaint, not a
// truism; "my knees retired early" is a tighter, more surprising turn than
// "gave up years ago" and still amuses on a second read (criteria 2, 5).
const LINE =
  "One star. Gravity has dropped everything I've ever owned and my knees retired early.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
