import { spawn } from 'node:child_process';
import { accessSync, constants, realpathSync, statSync } from 'node:fs';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import { error, json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import {
	ANTIGRAVITY_IDE_EXECUTABLE,
	FOUNDATION_PRE_855_ROOT,
	LEAN_PROJECTS_ROOT,
	UNITY_LOGIC_REPO_ROOT
} from '../../config';

function isWithin(root: string, file: string): boolean {
	const rel = relative(root, file);
	return rel !== '' && rel !== '..' && !rel.startsWith(`..${sep}`) && !isAbsolute(rel);
}

export const GET: RequestHandler = async ({ url }) => {
	for (const key of url.searchParams.keys()) {
		if (key !== 'file' && key !== 'line') error(400, `Unexpected query parameter: ${key}`);
	}
	const requestedFile = url.searchParams.get('file');
	const lineText = url.searchParams.get('line');
	if (!requestedFile || !lineText || !isAbsolute(requestedFile)) {
		error(400, 'Expected an absolute file path and a positive line number.');
	}
	if (!/^[1-9][0-9]*$/.test(lineText)) error(400, `Invalid line number: ${lineText}`);
	const line = Number(lineText);
	if (!Number.isSafeInteger(line))
		error(400, `Line number is outside the safe integer range: ${lineText}`);

	const configuredRoots = [
		resolve(LEAN_PROJECTS_ROOT),
		resolve(FOUNDATION_PRE_855_ROOT),
		resolve(UNITY_LOGIC_REPO_ROOT)
	];
	const ide = resolve(ANTIGRAVITY_IDE_EXECUTABLE);
	let file: string;
	try {
		file = realpathSync(resolve(requestedFile));
	} catch {
		error(404, `File does not exist: ${requestedFile}`);
	}
	if (!statSync(file).isFile()) error(400, `Not a regular file: ${file}`);
	const roots = configuredRoots.map((root) => realpathSync(root));
	if (!roots.some((root) => isWithin(root, file))) {
		error(403, 'Refusing to open a file outside the configured project roots.');
	}
	try {
		accessSync(ide, constants.X_OK);
	} catch {
		error(500, `Antigravity executable is not executable: ${ide}`);
	}

	await new Promise<void>((resolveSpawn, rejectSpawn) => {
		const child = spawn(ide, ['--goto', `${file}:${line}`], {
			detached: true,
			stdio: 'ignore'
		});
		child.once('error', rejectSpawn);
		child.once('spawn', () => {
			child.unref();
			resolveSpawn();
		});
	});
	return json({ opened: true, file, line });
};
