import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse: treat the snooze button as a legal obligation, with the
// nine-minute detail that makes it feel like a real alarm clock.
const entry =
  "The bed filed a restraining order against my alarm, and legally I have to respect it for nine more minutes.";

const limit = 120;
if (entry.trim().length === 0) throw new Error("entry is empty");
if (entry.length > limit) throw new Error(`entry is ${entry.length} chars, limit ${limit}`);
if (entry.includes("\n")) throw new Error("entry must be a single line");
for (const phrase of ["alarm", "nine more minutes"]) {
  if (!entry.includes(phrase)) throw new Error(`missing required phrase: ${phrase}`);
}

// Structural guard: setup (the order) before payoff (nine minutes),
// and none of the recycled snooze clichés.
function validateShape(text: string): void {
  const order = ["restraining order", "alarm", "legally", "nine more minutes"];
  let cursor = -1;
  for (const marker of order) {
    const at = text.indexOf(marker);
    if (at <= cursor) throw new Error(`phrase out of order: ${marker}`);
    cursor = at;
  }
  for (const banned of ["five more minutes", "just five", "beauty sleep", "not a morning person"]) {
    if (text.toLowerCase().includes(banned)) throw new Error(`banned stock phrase: ${banned}`);
  }
}
validateShape(entry);

const out = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${entry.length} chars to ${out}`);
