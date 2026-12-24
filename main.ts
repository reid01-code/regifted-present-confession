// A confession that fits in one breath: the present was recycled,
// and the card taped to the bottom is the witness that gives her away.
import { mkdirSync as ensureFolder, readFileSync as readBack, writeFileSync as saveText } from "node:fs";
import { join as joinPath } from "node:path";

const confession =
  "I regifted my aunt's scented candle to my mom, forgetting the card taped underneath still read, 'Merry Christmas, love Auntie.'";

function reject(reason: string): never {
  throw new Error(`entry rejected: ${reason}`);
}

function inspect(candidate: string): void {
  const problems: string[] = [];
  if (candidate.trim() !== candidate) problems.push("stray outer whitespace");
  if (candidate.includes("\n") || candidate.includes("\r")) problems.push("more than one line");
  if ([...candidate].some((ch) => ch.charCodeAt(0) < 32 || ch.charCodeAt(0) > 126)) {
    problems.push("non-printable or non-ASCII character");
  }
  const requiredFragments = ["regifted", "scented candle", "to my mom", "card taped underneath", "Merry Christmas", "love Auntie"];
  let searchFrom = 0;
  for (const fragment of requiredFragments) {
    const foundAt = candidate.indexOf(fragment, searchFrom);
    if (foundAt < 0) problems.push(`fragment missing or misordered: ${fragment}`);
    else searchFrom = foundAt + fragment.length;
  }
  if (problems.length > 0) reject(problems.join("; "));
}

function publish(): void {
  inspect(confession);
  const destinationFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
  ensureFolder(destinationFolder, { recursive: true });
  const destinationFile = joinPath(destinationFolder, "entry.txt");
  saveText(destinationFile, confession + "\n", "utf8");
  const roundTrip = readBack(destinationFile, "utf8");
  if (roundTrip !== confession + "\n") reject("saved entry differs from the confession");
  process.stdout.write(confession + "\n");
}

publish();
