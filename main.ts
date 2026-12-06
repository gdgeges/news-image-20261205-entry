// Deliverable for the make.fun bounty "Today's News in One Image"
// (competition news-image-20261205), Node 22, standard library only.
//
// entry.png, stored next to this file, is a one-page newspaper front page
// carrying the world news of Saturday 5 December 2026. Running this
// program publishes the page: it copies entry.png into the output
// directory as entry.png and refuses to pass an image that breaks the
// bounty's 1 MiB size gate.
//
// The output directory is /output inside the grader's container. For a
// local dry run, point MAKEFUN_OUTPUT_DIR at any folder first:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// compose.py regenerates entry.png from code alone; verify.py re-renders
// it in a scratch folder and proves the shipped bytes still match.

import { copyFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const GATE_LIMIT_BYTES = 1048576; // 1 MiB, the bounty's ceiling

const pageFile = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const destination = join(outDir, 'entry.png');

const pageBytes = statSync(pageFile).size;
if (pageBytes > GATE_LIMIT_BYTES) {
  console.error(
    `entry.png weighs ${pageBytes} bytes, over the ${GATE_LIMIT_BYTES}-byte gate; not copied`,
  );
  process.exit(1);
}

copyFileSync(pageFile, destination);
console.log(`published entry.png (${pageBytes} bytes) to ${destination}`);
