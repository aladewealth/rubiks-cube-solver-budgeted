# Budgeted deep-search Rubik's Cube solver

A make.fun rubiks-cube-solver-01-run-20261206 entry.

Every cube is solved with a two-phase search seeded with the kit's cubie model
(`cube.mjs`, unchanged) and driven by a modified copy of the open-source
[min2phase.js](https://github.com/cubing/min2phase.js) port (`min2phase.js`;
attribution and the list of changes in `NOTICE` and in the file header).

## How it works

- `m2p.initialize()` builds the two-phase tables once, then a fixed node budget
  (never the wall clock) bounds the search, so the two executions of the same
  set answer identically.
- The search returns the inverse of the solution it applied while hunting, so
  `main.ts` reverses the move list and inverts every move; the result is
  validated on the practice set against the kit's checker.
- Each cube first searches with a 2,000,000-node budget; if no solution lands
  in that (about 4% of random scrambles), the same deterministic search retries
  with 5,000,000 nodes.

## Running locally

```
mkdir -p out
MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```
