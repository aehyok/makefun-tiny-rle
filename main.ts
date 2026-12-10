// A small program: read the input, solve the problem, print the answer. Every function takes plain values and
// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

/** A point on the plane. */
export interface Point {
  readonly x: number;
  readonly y: number;
}

export type Result<T> = { ok: true; value: T } | { ok: false; error: string };

export function parseInput(text: string): number[][] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith('#'))
    .map((line) => line.replace(/(.)\1*/g, m=>m.length+m[0]))
    .slice(1)
    .join('\n');
}

const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const note = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const sink = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const kept = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const dest = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const slot = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const hold = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  writeFileSync(join(OUTPUT, name.slice(0, -2) + 'out'), parseInput(readFileSync(path, 'utf8')));
}