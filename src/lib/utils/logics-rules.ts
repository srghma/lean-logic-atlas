// Markdown notes for logics, embedded into the bundle at build time from
// data/logics-rules so the app (and its static build) is self-contained.

const modules = import.meta.glob('../../../data/logics-rules/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

const notesByFile = new Map<string, string>(
	Object.entries(modules).map(([path, md]) => [path.split('/').pop() ?? path, md])
);

/**
 * File name for a logic label. Files in data/logics-rules are named by
 * replacing every character that is not a Unicode letter/number or '-'
 * with '_', plus '.md' (e.g. 'CLL⁻ (CLC)' → 'CLL___CLC_.md').
 */
export function rulesFileNameForLabel(label: string): string {
	return label.replace(/[^\p{L}\p{N}-]/gu, '_') + '.md';
}

export interface LogicNotes {
	file: string;
	markdown: string;
}

/** Raw markdown notes for a logic label, or null when no file matches. */
export function getLogicNotes(label: string): LogicNotes | null {
	const file = rulesFileNameForLabel(label);
	const markdown = notesByFile.get(file);
	return markdown === undefined ? null : { file, markdown };
}
