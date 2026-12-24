// One funny confession: regifting a Christmas present, in a single line.
// The joke is the evidence: the taped card underneath names the original giver.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I regifted my aunt's scented candle to my mom, forgetting the card taped underneath still read, 'Merry Christmas, love Auntie.'";

function fail(message: string): never {
  throw new Error(message);
}

function validate(line: string): void {
  if (line.length === 0) fail("line is empty");
  if (line !== line.trim()) fail("line has leading or trailing whitespace");
  if (/[\r\n]/.test(line)) fail("line must be a single line");
  if (!/^[\x20-\x7e]+$/.test(line)) fail("line must be plain ASCII");
  if (!/\bregifted\b/.test(line)) fail("confession must say it was regifted");
  if (!line.includes("Christmas")) fail("confession must be about Christmas");
  if (!line.includes("candle")) fail("confession must name the present");
  // Beats in order: the swap first, then the evidence that gives it away.
  const beats = ["regifted", "to my mom", "forgetting", "love Auntie"];
  let cursor = -1;
  for (const beat of beats) {
    const at = line.indexOf(beat);
    if (at === -1) fail(`missing required beat: ${beat}`);
    if (at <= cursor) fail(`beat out of order: ${beat}`);
    cursor = at;
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  if (readFileSync(target, "utf8") !== LINE + "\n") {
    fail("entry.txt does not match the line");
  }
  console.log(LINE);
}

main();
