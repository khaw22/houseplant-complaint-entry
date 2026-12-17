// Houseplant's One-Line Complaint: Comedy Sprint (make.fun)
// The text a houseplant sends after a week without water.
//
// Craft, per the published judge brief (on subject first, then the
// bigger laugh, then the plant's own voice, then a joke that grows
// out of the week of neglect, then tight phrasing):
//   - The premise lands in the first breath: "Day 7 without water"
//     puts the week of neglect inside the first 40 characters, so
//     the scene is picturable in a skim read.
//   - The betrayal is concrete and plant-specific: the owner watered
//     the FAKE plant on Tuesday. The plant grades the human on plant
//     things — water given to plastic while the living thing dries.
//   - The turn is saved for the final two words: "I watched." Quiet
//     menace instead of a plea; the witness remembers, and the line
//     gets funnier on the second read, which the brief rewards.
//   - Anchors: a hard number (Day 7), a specific named thing (the
//     fake plant), and a concrete day (Tuesday) — three anchor types
//     in 71 characters, one breath, the way a real text arrives.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Day 7 without water, and you watered the fake plant Tuesday. I watched.";

function assertGate(line: string): void {
  // Competition gate: UTF-8 text, 1-160 characters, not only
  // whitespace, one line.
  if (line.length < 1 || line.length > 160) {
    throw new Error(`gate: length ${line.length} outside 1-160`);
  }
  if (line.trim().length === 0) throw new Error("gate: only whitespace");
  if (line.includes("\n")) throw new Error("gate: not one line");
  // Round-trip through UTF-8 to prove the text encodes cleanly.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("gate: not clean UTF-8");
  }
}

function assertCraft(line: string): void {
  // Anchor density: at least two of {hard number, specific named
  // thing, concrete time, quoted dialogue} must be present. This
  // line carries three: "Day 7", "the fake plant", "Tuesday".
  const anchors = [
    /\bDay 7\b/.test(line), // hard number: the week of neglect
    line.includes("the fake plant"), // specific named thing
    line.includes("Tuesday"), // concrete time
    line.includes('"') || line.includes("'"), // quoted dialogue
  ].filter(Boolean).length;
  if (anchors < 2) throw new Error(`craft: only ${anchors} anchor types`);

  // Glance test: the first ~40 characters must already carry the
  // scene — the plant's grievance (a week dry) and the betrayal
  // (water given elsewhere) — before any turn arrives.
  const head = line.slice(0, 40);
  if (!head.includes("Day 7 without water")) {
    throw new Error("craft: premise missing from first 40 chars");
  }
  if (!head.includes("watered")) {
    throw new Error("craft: betrayal missing from first 40 chars");
  }

  // Turn in the final clause: the line must end on the witness
  // beat, not on setup.
  if (!line.endsWith("I watched.")) {
    throw new Error("craft: turn not in final clause");
  }

  // Tightness: one breath, well inside the gate (target ~115).
  if (line.length > 115) throw new Error("craft: over tightness target");
}

assertGate(LINE);
assertCraft(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
