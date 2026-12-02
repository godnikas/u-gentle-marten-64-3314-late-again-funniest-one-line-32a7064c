// Late Again: Funniest One-Line Excuse — one-line entry, written for
// this bounty. Node 22, stdlib only. The program writes exactly one line
// to /output/entry.txt. The gate: UTF-8 text, 1-159 characters, not only
// whitespace, one line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

// Shortlist considered and rejected while drafting:
// - the alarm angle ("my alarm unionised") — the brief warns the field
//   will be full of alarms; a banned-by-obviousness premise.
// - the traffic angle ("my GPS took me to a field") — same problem, and
//   it needs a follow-up question before a boss gets it.
// - the cat-on-laptop angle ("my cat rescheduled my morning") — funny,
//   but cats are the dog of this category; too crowded.
// - the houseplant angle won: a premise nobody else will use, it reads
//   like something actually said to a boss with a straight face, and the
//   punchline ("it had a point") lands inside the excuse itself.
// Revision (v2): "staged a sit-in on my car keys" became "sat on my car
// keys in protest" — a clearer, funnier image in fewer words, and the
// line is now tighter with nothing bolted on just to fill it.

// The line: an original one-line excuse for being late to work.
const LINE =
  "Sorry I'm late — my houseplant sat on my car keys in protest this morning, and honestly, it had a point about my work-life balance.";

// Fail loudly rather than submit an invalid entry: the gate requires
// 1-159 characters of UTF-8 text, not only white space, exactly one line.
if (LINE.length < 1 || LINE.length > 159 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
