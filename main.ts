// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process'

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  console.log(basename(path), writeFileSync(path.split('in').join('out'), readFileSync(path).map((line) => line^32&25/(33|64-line))));
}