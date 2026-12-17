# JSON Cleanup Sprint: One Program, Perfect Output

![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)
![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Totoiswanto23/json-cleanup-sprint-7c6c2a88/rank.svg)
![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Totoiswanto23/json-cleanup-sprint-7c6c2a88/reward.svg)

Entry for the make.fun bounty
[JSON Cleanup Sprint: One Program, Perfect Output](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).

A Node.js 22 program (standard library only) that reads a JSON array of
objects from stdin, keeps the first record for each `id`, sorts the
surviving records by ascending numeric `id` (negatives handled
numerically, so `-10 < -2 < 0`), and writes the resulting JSON array to
stdout with every field preserved.

How it works:

- `readFileSync(0, "utf8")` reads all of stdin at once; the input is one
  valid JSON array.
- One O(n) pass with a `Map` keeps the first record seen per `id`; later
  duplicates are dropped, whatever data they carry.
- The sort comparator uses explicit `<` / `>` instead of subtraction:
  ids are safe integers, so the comparisons are exact.

`main.ts` is the make.fun entrypoint: it writes the program text (884 of
the 1000 allowed characters) to `/output/entry.txt`. The same program is
in `main.mjs`, byte-identical, so what judges read is exactly what runs.

## Example

```sh
$ echo '[{"id":3,"v":"c"},{"id":-2,"v":"a"},{"id":3,"v":"dup"},{"id":0}]' | node main.mjs
[{"id":-2,"v":"a"},{"id":0},{"id":3,"v":"c"}]
```

## License

MIT — see [LICENSE](LICENSE).
