/**
 * Generic validation framework for catalog/data validation.
 * Provides reusable building blocks for file scanning, issue collection,
 * and report generation.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { LEAN_DECL_RE, LEAN_NAMESPACE_RE, LEAN_END_RE } from '#lib/utils/regexps';

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

export type ValidationSeverity = 'error' | 'warning' | 'info';

export interface ValidationIssue<T = string> {
	severity: ValidationSeverity;
	category: string;
	message: string;
	nodeId?: T;
	relationId?: T;
}

interface FileCacheEntry {
	exists: boolean;
	lines: string[];
	decls: Map<string, number>; // qualified name -> line
}

// ─────────────────────────────────────────────────────────────────────────────
// File scanning with caching
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Creates a file scanner with caching. Scans Lean files for declarations
 * and caches results for repeated lookups.
 */
export function createFileScanner(repoRoots: Record<string, string>) {
	const fileCache = new Map<string, FileCacheEntry>();

	function getFileEntry(repo: string, relPath: string): FileCacheEntry {
		const key = `${repo}:${relPath}`;
		if (fileCache.has(key)) return fileCache.get(key)!;

		const absPath = join(repoRoots[repo], relPath);
		if (!existsSync(absPath)) {
			const entry: FileCacheEntry = { exists: false, lines: [], decls: new Map() };
			fileCache.set(key, entry);
			return entry;
		}

		const raw = readFileSync(absPath, 'utf8');
		const lines = raw.split(/\r?\n/);
		const decls = new Map<string, number>();
		let namespace = '';

		for (let i = 0; i < lines.length; i += 1) {
			const trimmed = lines[i].trim();

			const nsMatch = LEAN_NAMESPACE_RE.exec(trimmed);
			if (nsMatch) {
				namespace = nsMatch[1];
				continue;
			}
			if (LEAN_END_RE.test(trimmed)) {
				namespace = '';
				continue;
			}

			const match = LEAN_DECL_RE.exec(trimmed);
			if (match) {
				const name = match[2];
				const qualified = namespace ? `${namespace}.${name}` : name;
				decls.set(qualified, i + 1);
				decls.set(name, i + 1); // also index unqualified
			}
		}

		const entry: FileCacheEntry = { exists: true, lines, decls };
		fileCache.set(key, entry);
		return entry;
	}

	return { getFileEntry, fileCache };
}

// ─────────────────────────────────────────────────────────────────────────────
// Issue collection helpers
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Creates an issue collector with helper methods.
 */
export function createIssueCollector<T = string>() {
	const issues: ValidationIssue<T>[] = [];

	return {
		issues,

		error(category: string, message: string, refs?: { nodeId?: T; relationId?: T }) {
			issues.push({ severity: 'error', category, message, ...refs });
		},

		warning(category: string, message: string, refs?: { nodeId?: T; relationId?: T }) {
			issues.push({ severity: 'warning', category, message, ...refs });
		},

		info(category: string, message: string, refs?: { nodeId?: T; relationId?: T }) {
			issues.push({ severity: 'info', category, message, ...refs });
		},

		countBySeverity() {
			return {
				errors: issues.filter((i) => i.severity === 'error').length,
				warnings: issues.filter((i) => i.severity === 'warning').length,
				infos: issues.filter((i) => i.severity === 'info').length
			};
		},

		groupByCategory() {
			const byCategory = new Map<string, ValidationIssue<T>[]>();
			for (const issue of issues) {
				const list = byCategory.get(issue.category) ?? [];
				list.push(issue);
				byCategory.set(issue.category, list);
			}
			return byCategory;
		}
	};
}

// ─────────────────────────────────────────────────────────────────────────────
// Common validation checks
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Check for duplicate IDs in a collection.
 */
export function checkDuplicateIds<T extends { id: string }>(
	items: T[],
	collector: ReturnType<typeof createIssueCollector>,
	category = 'duplicate',
	label = 'item'
): void {
	const seen = new Set<string>();
	for (const item of items) {
		if (seen.has(item.id)) {
			collector.error(category, `Duplicate ${label} id: ${item.id}`, {
				nodeId: item.id
			});
		}
		seen.add(item.id);
	}
}

/**
 * Check that line numbers are within file bounds.
 */
export function checkLineRange(
	filePath: string,
	line: number,
	entry: FileCacheEntry,
	collector: ReturnType<typeof createIssueCollector>,
	category: string,
	refs?: { nodeId?: string; relationId?: string }
): boolean {
	if (!entry.exists) {
		collector.error(category, `File not found: ${filePath}`, refs);
		return false;
	}
	if (line < 1 || line > entry.lines.length) {
		collector.error(
			category,
			`Line out of range: ${filePath}:${line} (file has ${entry.lines.length} lines)`,
			refs
		);
		return false;
	}
	return true;
}

// ─────────────────────────────────────────────────────────────────────────────
// Report generation
// ─────────────────────────────────────────────────────────────────────────────

export interface ReportConfig {
	title: string;
	categoryLabels: Record<string, string>;
}

/**
 * Generate a formatted validation report.
 */
export function generateReport<T>(
	issues: ValidationIssue<T>[],
	config: ReportConfig,
	extraStats?: string[]
): string {
	const lines: string[] = [];
	const separator = '═'.repeat(70);

	lines.push(`\n${separator}`);
	lines.push(`  ${config.title}`);
	lines.push(`${separator}\n`);

	if (extraStats) {
		for (const stat of extraStats) lines.push(stat);
	}

	const counts = {
		errors: issues.filter((i) => i.severity === 'error').length,
		warnings: issues.filter((i) => i.severity === 'warning').length,
		infos: issues.filter((i) => i.severity === 'info').length
	};
	lines.push(
		`Issues: ${counts.errors} errors, ${counts.warnings} warnings, ${counts.infos} info\n`
	);

	// Group by category
	const byCategory = new Map<string, ValidationIssue<T>[]>();
	for (const issue of issues) {
		const list = byCategory.get(issue.category) ?? [];
		list.push(issue);
		byCategory.set(issue.category, list);
	}

	for (const [category, categoryIssues] of byCategory) {
		const label = config.categoryLabels[category] ?? category;
		lines.push(`\n${label} (${categoryIssues.length})`);
		lines.push('─'.repeat(70));
		for (const issue of categoryIssues) {
			const icon = issue.severity === 'error' ? '❌' : issue.severity === 'warning' ? '⚠️' : 'ℹ️';
			const ref = issue.relationId
				? ` [${String(issue.relationId)}]`
				: issue.nodeId
					? ` [${String(issue.nodeId)}]`
					: '';
			lines.push(`  ${icon}${ref} ${issue.message}`);
		}
	}

	lines.push(`\n${separator}`);
	if (counts.errors > 0) {
		lines.push(`  RESULT: FAILED (${counts.errors} errors)`);
	} else if (counts.warnings > 0) {
		lines.push(`  RESULT: PASSED WITH WARNINGS (${counts.warnings} warnings)`);
	} else {
		lines.push('  RESULT: PASSED');
	}
	lines.push(`${separator}\n`);

	return lines.join('\n');
}
