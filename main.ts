// JSON Cleanup Sprint: One Program, Perfect Output — make.fun entry.
// First record per id, ascending numeric id, every field preserved.
// Writes the main.mjs program (the judged text, under the 1000-char
// cap) to /output/entry.txt. The same program is in main.mjs in this
// repo, byte-identical, so what judges read is exactly what runs.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// main.mjs — JSON cleanup: first record per id, sorted by id.
// Node 22, stdlib only. Reads a JSON array from stdin, writes the
// cleaned JSON array to stdout, every field preserved.
import { readFileSync } from "node:fs";

// Whole stdin at once: the input is one valid JSON array.
const records = JSON.parse(readFileSync(0, "utf8"));

// One O(n) pass; the Map keeps the first record seen for each id,
// later duplicates are dropped, whatever data they carry.
const firstById = new Map();
for (const record of records)
  if (!firstById.has(record.id)) firstById.set(record.id, record);

// Explicit comparison, not subtraction: ids are safe integers, so
// < and > are exact and negatives order numerically (-10 < -2 < 0).
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

process.stdout.write(JSON.stringify(cleaned) + "\n");
`;

if (entry.length < 1 || entry.length > 1000 || !entry.trim()) {
  throw new Error("entry must be 1-1000 non-blank characters");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
