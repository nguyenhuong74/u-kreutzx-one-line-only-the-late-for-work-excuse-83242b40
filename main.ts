import { mkdirSync, writeFileSync } from "node:fs";

// Revised excuse: tighter, toddler's quoted logic, peas get the twist.
const line =
  "Sorry I'm late; my toddler froze my car keys 'so they wouldn't get hot,' and the bag of peas refused to testify.";

if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-120 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
