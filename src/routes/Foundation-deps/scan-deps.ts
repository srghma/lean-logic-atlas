import { writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scanFoundation } from './scan-lean.ts';

const TARGET_DIR =
	'/home/srghma/projects/lean-projects-that-can-have-linear-logics/Foundation/Foundation';
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const OUT_FILE = resolve(SCRIPT_DIR, 'deps-data.json');

const snapshot = scanFoundation(TARGET_DIR);
writeFileSync(OUT_FILE, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
console.log(
	`Wrote deps-data.json: ${snapshot.nodes.length} files, ${snapshot.edges.length} internal edges.`
);
