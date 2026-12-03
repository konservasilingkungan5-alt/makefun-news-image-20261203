// News image entry for 3 December 2026 (Node 22, standard library only).
// The image is the entry.png beside this file: a front-page summary of the
// day's world news, drawn for this entry. The program copies it to the
// output directory the grader gives it, byte for byte, so both runs write
// the same file. Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = new URL('./entry.png', import.meta.url);
const picture = readFileSync(source);
// Fail fast when the picture is neither a JPEG nor a PNG, so a bad file
// never reaches the gate as a silent copy.
const isJpeg = picture.length >= 3 && picture[0] === 0xff && picture[1] === 0xd8 && picture[2] === 0xff;
const isPng = picture.length >= 8 && picture[0] === 0x89 && picture[1] === 0x50 && picture[2] === 0x4e && picture[3] === 0x47;
if (!isJpeg && !isPng) throw new Error('entry.png is neither a JPEG nor a PNG');
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.png');
writeFileSync(target, picture);
const written = readFileSync(target);
if (!written.equals(picture)) throw new Error('entry.png was not copied byte for byte');
console.log(`wrote entry.png (${picture.length} bytes) to ${target}`);
