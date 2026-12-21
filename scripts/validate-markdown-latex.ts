// Use the renderer's math tokens, but make KaTeX throw instead of displaying red errors.
import { readdirSync, readFileSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import katex from 'katex';
import { Marked } from 'marked';
import { markdownMathExtensions } from '../src/lib/utils/markdown.ts';

const root = resolve(import.meta.dirname, '..');
const skippedDirectories = new Set([
	'.catalogue',
	'.git',
	'.lake',
	'.svelte-kit',
	'build',
	'node_modules'
]);

interface MathToken {
	type: 'mathBlock' | 'mathInline';
	raw: string;
	text: string;
}

interface ValidationError {
	file: string;
	line: number;
	kind: 'block' | 'inline';
	message: string;
	source: string;
}

const parser = new Marked();
parser.use({ gfm: true, breaks: false });
parser.use({ extensions: markdownMathExtensions });

function findMarkdownFiles(directory: string): string[] {
	const files: string[] = [];
	const entries = readdirSync(directory, { withFileTypes: true }).sort((a, b) =>
		a.name.localeCompare(b.name)
	);

	for (const entry of entries) {
		if (skippedDirectories.has(entry.name)) continue;
		const path = resolve(directory, entry.name);
		if (entry.isDirectory()) files.push(...findMarkdownFiles(path));
		else if (entry.isFile() && entry.name.endsWith('.md')) files.push(path);
	}

	return files;
}

function lineAt(source: string, offset: number): number {
	return source.slice(0, offset).split('\n').length;
}

function mathTokens(source: string): MathToken[] {
	const tokens = parser.lexer(source);
	const result: MathToken[] = [];
	void parser.walkTokens(tokens, (token) => {
		if (token.type === 'mathBlock' || token.type === 'mathInline') {
			result.push(token as MathToken);
		}
	});
	return result;
}

const files = findMarkdownFiles(root).sort();
const errors: ValidationError[] = [];
let expressionCount = 0;

for (const file of files) {
	const source = readFileSync(file, 'utf8');
	let searchOffset = 0;
	const locatedTokens = mathTokens(source).map((token) => {
		let offset = source.indexOf(token.raw, searchOffset);
		if (offset === -1) offset = source.indexOf(token.raw);
		if (offset !== -1) searchOffset = offset + token.raw.length;
		return { token, offset };
	});

	locatedTokens.sort((a, b) => a.offset - b.offset);
	for (const { token, offset } of locatedTokens) {
		expressionCount += 1;
		try {
			katex.renderToString(token.text, {
				displayMode: token.type === 'mathBlock',
				throwOnError: true,
				strict: 'ignore'
			});
		} catch (error) {
			errors.push({
				file: relative(root, file),
				line: offset === -1 ? 1 : lineAt(source, offset),
				kind: token.type === 'mathBlock' ? 'block' : 'inline',
				message: error instanceof Error ? error.message : String(error),
				source: token.text
			});
		}
	}
}

for (const error of errors) {
	console.error(`\n${error.file}:${error.line} (${error.kind} math)`);
	console.error(error.message);
	console.error(`Source: ${JSON.stringify(error.source)}`);
}

if (errors.length > 0) {
	throw new Error(`Markdown LaTeX validation failed with ${errors.length} error(s).`);
}

console.log(`✓ Validated ${files.length} Markdown files and ${expressionCount} math expressions.`);
