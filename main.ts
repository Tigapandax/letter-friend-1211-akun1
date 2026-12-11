import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Hey. I know that cold drop in your stomach when the transaction confirms and you already see the mistake. Then the replaying it at 2 a.m. — "I checked, I swear I checked." I have stood exactly there.

So here is the one thing I keep from my own first loss: before the final button, read the screen out loud — address, amount, network — like reading to a child. Ten silly seconds. It has caught what my confident eyes slid past, more than once.

Tonight did not prove you are careless. It proved you are new, and new is survivable. Sleep. Tomorrow we go again, slower at the last button — and you won't be doing it alone.`;

function check(t: string): boolean {
  return t.length >= 1 && t.length <= 700 && t.trim().length > 0;
}
if (!check(entry)) throw new Error(`gate fail: ${entry.length} chars`);
if (check("x".repeat(701))) throw new Error("self-test: oversize not rejected");
if (check("   ")) throw new Error("self-test: blank not rejected");

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, entry, "utf8");
if (readFileSync(file, "utf8") !== entry) throw new Error("read-back mismatch");
console.log(entry);
console.log(`\n[${entry.length} chars]`);
