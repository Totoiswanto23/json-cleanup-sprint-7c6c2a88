// main.mjs — JSON cleanup: first record per id, sorted by id.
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
