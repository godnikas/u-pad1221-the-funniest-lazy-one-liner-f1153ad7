// The Funniest Lazy One-Liner — u-pad1221-the-funniest-lazy-one-liner-f1153ad7
// Writes one lazy one-liner (1-200 UTF-8 chars) to /output/entry.txt.
//
// Candidate lines, scored against the published judge brief
// (1. about being lazy and reads as a joke; 2. the laugh lands — a twist or
//  observation about laziness that pays off; 3. fresh, not heard a hundred
//  times; 4. tight wording, every word pulling toward the laugh;
//  5. a likably lazy voice, not a try-hard quip):
//
// A. "My to-do list has one item: 'make a to-do list.' I've been putting it
//    off for three years."
//    1: pass. 2: decent — the recursion is the twist, "three years" pays it
//    off. 3: middling — to-do-list jokes are a well-worn format. 4: tight.
//    5: likable. Overall: good, not great — the format is familiar.
//
// B. "I don't need a standing desk. I need a lying-down desk, a nap, and
//    someone to read my emails out loud."
//    1: pass. 2: decent — escalation from standing desk to lying-down desk.
//    3: okay — standing desks are topical, but the list structure dilutes the
//    punch. 4: loosest of the five; three items where one would do.
//    5: likable. Overall: funny, but wordy and list-shaped, not one punch.
//
// C. "My idea of multitasking is lying on the couch thinking about all the
//    things I'm not doing."
//    1: pass. 2: good — redefining multitasking as doing nothing pays off.
//    3: middling — "my idea of X is..." is a known joke frame. 4: very tight,
//    one sentence. 5: likable. Overall: strong, but the frame is familiar.
//
// D. "I was going to take up jogging, but the couch filed a restraining
//    order — said I never leave it alone."
//    1: pass. 2: good — the restraining-order twist lands. 3: mixed —
//    personified-couch jokes are common, though the legal angle is fresher.
//    4: tight. 5: likable. Overall: strong, but the couch-as-character
//    premise is one the judge will have seen many times.
//
// E. "My smartwatch congratulated me for standing up, so I sat back down to
//    celebrate."  <-- CHOSEN
//    1: pass — plainly about laziness, reads as a joke. 2: strongest — the
//    celebration of standing up is sitting back down; the twist reverses the
//    achievement in the same breath. 3: freshest — the smartwatch stand-goal
//    congratulation is a specific, modern observation, not a recycled joke
//    format. 4: tightest (79 chars, two short clauses, no wasted word).
//    5: likably lazy, not try-hard — the voice is a person delighted by the
//    smallest excuse to sit down.
//
// E wins on 2, 3 and 4 outright and ties on 1 and 5. It is original text,
// written here for this entry — not copied from any other entry.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My smartwatch congratulated me for standing up, so I sat back down to celebrate.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
