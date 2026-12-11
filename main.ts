import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const EXCUSE =
  "I was actually early, then my dog put one paw on my bag and, by house law, that's a binding contract.";

const outputPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");

if (EXCUSE.length < 1 || EXCUSE.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${EXCUSE.length}`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${EXCUSE}\n`, "utf8");

console.log(`wrote ${outputPath} (${EXCUSE.length} chars)`);