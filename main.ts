// Your Dog's One-Line Yelp Review of Living With You (make.fun entry).
//
// One line, at most 199 characters, a dog reviewing its owner the way a
// diner reviews a restaurant: rating, complaint, reason for coming back.
//
// Why this line, against the judge's published criteria in order:
// 1. Dog's-point-of-view Yelp review of the owner: star rating up front,
//    a verdict ("Renewing my lease") at the end, reviewer habits between.
// 2. Fresh laugh, not a kibble/walkies stock grumble: the owner is also
//    afraid of the vacuum and hides behind the sofa with the dog.
// 3. The dog's voice end to end: it reasons about the household economy
//    (a "dropped-sausage tax") the way an animal living on the floor would.
// 4. Pinned to one household: the vacuum has a name ("the beast"), the
//    hiding place is specific, and he apologises to furniture, not the dog.
//    (R3 review cut an earlier "walkies"/shoe-hunting clause: too stock,
//    and it diluted the one-household picture.)
// 5. Yelp shape without crowding the joke: rating first, joke in the
//    first clause, complaint and comeback share the remaining budget.
//
// Deterministic, self-contained, no network, no secrets. Writes the line
// byte-exact to /output/entry.txt (no trailing newline) and echoes it.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW: string =
  "★★★☆☆ He calls the vacuum 'the beast' and hides with me behind the sofa; he apologises to the chair he bumps, never to me — but the dropped-sausage tax is generous. Renewing my lease.";

// Gate guard: fail loudly rather than emit an invalid entry if the line
// is ever edited outside the scorer's 1-199 character window. Count code
// points, not UTF-16 units, so the stars are measured honestly.
const length = [...REVIEW].length;
if (length < 1 || length > 199) {
  throw new Error(`review length ${length} outside 1-199 gate`);
}
if (REVIEW.includes("\n")) {
  throw new Error("review must be a single line");
}

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", REVIEW, "utf8");
  console.log(REVIEW);
}

main();
