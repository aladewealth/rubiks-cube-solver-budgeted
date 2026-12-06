// Budgeted deep-search Rubik's Cube solver (make.fun rubiks-cube-solver-01-run-20261206).
//
// Each instance's facelet string is parsed with the kit's cube.mjs and solved by a
// modified copy of the open-source min2phase.js two-phase port (see NOTICE). The
// search runs to a fixed node budget, never the wall clock, and keeps going after
// its first solution for shorter ones, so every answer depends only on the input.
//
// The engine walks the scramble backwards: Solve() reports the moves that lead
// from the solved cube to the input, so the answer is that move list read in
// reverse with every move inverted (each quarter turn becomes its opposite).

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, parseMoves, moveName } from './cube.mjs';
import m2p from './min2phase.js';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const NODE_BUDGET = 2000000;
const RETRY_BUDGET = 5000000;

m2p.initialize();

const invMove = (m) => (m % 3 === 2 ? m - 2 : m % 3 === 0 ? m + 2 : m);

function answer(cube) {
  const c = { cp: cube.cp.slice(), co: cube.co.slice(), ep: cube.ep.slice(), eo: cube.eo.slice() };
  let s = m2p.solve(c, NODE_BUDGET);
  if (s === null) {
    s = m2p.solve(c, RETRY_BUDGET);
  }
  if (s === null) return '';
  const nums = parseMoves(s).reverse().map(invMove);
  return nums.map(moveName).join(' ');
}

for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), answer(cube) + '\n');
}
