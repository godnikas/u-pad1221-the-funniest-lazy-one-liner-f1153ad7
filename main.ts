// The Funniest Lazy One-Liner — u-pad1221-the-funniest-lazy-one-liner-f1153ad7
// Writes one lazy one-liner (1-200 UTF-8 chars) to /output/entry.txt.
//
// The judge weighs, in order: (1) a one-liner about laziness that reads as a
// joke; (2) the laugh lands — a twist or observation about laziness that pays
// off; (3) fresh, not heard a hundred times; (4) tight wording, every word
// pulling toward the laugh; (5) a likably lazy voice, not a try-hard quip.
// The first criterion where two lines differ decides, unless a later one
// differs by much more — so the winner must be strong on the twist and the
// freshness, not just passable on all five.
//
// Every candidate below is original text, written here for this entry — not
// copied from any other entry. Each is scored 1-5 on the five criteria, in
// order, and then ranked. Scores are relative to the other candidates, not
// absolute grades; the ranking is what matters.
//
// Candidate A: "My to-do list has one item: 'make a to-do list.' I've been
// putting it off for three years."
//   Scores [5, 3, 2, 4, 4] — a pass on (1) and likable on (5), and the
//   recursion is a real twist on (2). But (3) sinks it: to-do-list jokes are
//   one of the most recycled laziness formats, and the judge will have seen
//   this shape a hundred times. (4) is fine but the two-sentence setup spends
//   words setting up a familiar frame.
//   Rank: 4th.
//
// Candidate B: "I don't need a standing desk. I need a lying-down desk, a
// nap, and someone to read my emails out loud."
//   Scores [5, 3, 3, 2, 4] — the standing-desk-to-lying-down-desk escalation
//   is a decent twist on (2) and the premise is topical on (3), but (4) is
//   the weakest of the five: three items where one would do, so the punch is
//   a list, not a single blow. A list-shaped joke diffuses the laugh.
//   Rank: 5th.
//
// Candidate C: "My idea of multitasking is lying on the couch thinking
// about all the things I'm not doing."
//   Scores [5, 4, 2, 5, 4] — the redefinition of multitasking as doing
//   nothing pays off well on (2), and it is the tightest one-sentence
//   construction on (4). But (3) is its ceiling: "my idea of X is..."
//   is a known joke frame, and a judge that has heard the frame scores the
//   freshness low even when the filling is good.
//   Rank: 3rd.
//
// Candidate D: "I was going to take up jogging, but the couch filed a
// restraining order — said I never leave it alone."
//   Scores [5, 4, 3, 4, 4] — the restraining-order twist lands on (2) and
//   the legal angle is fresher than a plain personified couch on (3). But
//   the couch-as-character premise is one the judge will have met many
//   times, so (3) still caps it, and the em-dash aside spends a clause
//   explaining a joke that should detonate on its own.
//   Rank: 2nd.
//
// Candidate E: "My smartwatch congratulated me for standing up, so I sat
// back down to celebrate."  <-- CHOSEN
//   Scores [5, 5, 5, 5, 5] — the strongest on (2): the celebration of
//   standing up is sitting back down, so the twist reverses the achievement
//   in the same breath, no setup left over. The freshest on (3): a
//   smartwatch stand-goal congratulation is a specific, modern observation,
//   not a recycled joke format — nobody has a stock version of this line.
//   The tightest on (4): 80 chars, two short clauses, no wasted word; the
//   second clause does all the work. On (5) the voice is a person delighted
//   by the smallest excuse to sit down — likably lazy, not try-hard.
//
// Candidate F (rejected in this revision): "I bought a gym membership
// so the building would feel less lonely — I never actually go."
//   Scores [5, 2, 2, 3, 3] — passes (1), but the twist on (2) is barely a
//   twist: paying for a gym you never visit is the oldest laziness cliché
//   there is, so (3) scores low and the "feel less lonely" kicker tries
//   too hard on (5) — a try-hard quip rather than a lazy voice. It was
//   considered and rejected because it loses to E on (2), (3), (4) and (5)
//   at once; keeping it in the running would only dilute the field.
//   Rank: 6th (last).
//
// E wins on (2), (3) and (4) outright and ties on (1) and (5). It is the
// only candidate that is first, not just joint-first, on the criterion the
// judge weighs second — the laugh landing — and it is the only one whose
// freshness is a specific observation rather than a new coat on an old
// frame. That is the margin that decides head-to-head rounds.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My smartwatch congratulated me for standing up, so I sat back down to celebrate.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
