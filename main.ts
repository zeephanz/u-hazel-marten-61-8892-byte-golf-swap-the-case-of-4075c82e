// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
    writeFileSync(join('/output', name.slice(0, - 2) + 'out'), readFileSync(join(INPUT, name))
    .map((line) => line^32&26/(33|64-line)));
}