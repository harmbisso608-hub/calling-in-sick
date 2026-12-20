// A calling-in-sick line where every body part has quit separately.
// One line to /output/entry.txt; gate allows 1 to 160 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Three escalating defections in one breath: voice resigned, nose
// leaking trade secrets, bed refusing to negotiate. The hostage
// framing turns staying home into something done to the speaker.
// Revised: "trade secrets" sharpens the nose leak into espionage.
const line =
  "I can't come in today; my voice resigned, my nose is leaking trade secrets, and my bed refuses to negotiate my release.";

const limit = 160;
if (line.length < 1 || line.length > limit) {
  throw new Error(`sick line is ${line.length} chars, gate allows 1-${limit}`);
}
if (line.includes("\n")) {
  throw new Error("the sick line must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not the sick line we sent");
}
console.log(`sick line verified: ${line.length}/${limit} chars`);
