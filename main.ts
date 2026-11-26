import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest sick-day excuse in one breath: half believable, fresh,
// and the laugh lands at the end.
const ENTRY =
  "Can't come in today — I lost my voice screaming at a spider at 3am and now I sound like a rusty gate. Taking the day to rest my voice and my dignity, in that order.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(
    `Entry must be 1-200 characters, got ${ENTRY.length}.`
  );
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length}-character entry to ${join(outDir, "entry.txt")}`);
