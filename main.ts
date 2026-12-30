import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const sentence =
  "I did see you waving, but my mirror was fogged, the cord had just been pulled for the next stop, and I was four minutes behind a schedule written by someone who has never actually met traffic.";

if (sentence.length < 1 || sentence.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${sentence.length}`);
}

// The brief asks for exactly one sentence: reject any sentence-ending
// punctuation before the final character so a second sentence can't slip in.
if (/[.!?]\s/.test(sentence.slice(0, -1)) || !/[.!?]$/.test(sentence)) {
  throw new Error("Entry must be exactly one sentence ending in punctuation");
}

const here = dirname(fileURLToPath(import.meta.url));
const candidates = ["/output", join(here, "output")];

let written = false;
for (const dir of candidates) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), sentence + "\n", "utf8");
    written = true;
    break;
  } catch {
    // Try the next candidate directory.
  }
}

if (!written) {
  throw new Error("Could not write entry.txt to /output or ./output");
}

console.log(sentence);
