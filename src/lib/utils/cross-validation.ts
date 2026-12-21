/**
 * Cross-file consistency validation.
 *
 * Callers pass coverage derived from the logics catalog and implementation
 * rows; no legacy TypeScript mapping is used as a fallback.
 * Structural inconsistencies throw; grammar failures can optionally remain
 * warnings so the detail drawer can display them.
 */
import { REPO_IDS } from '../data/types';
import type { LogicInfoPayload, LogicZooPayload, ScannedProjectsPayload } from '../data/types';
import { checkGrammarSync } from './links';

/** All repo ids that must be present as keys in every payload that uses repos. */
const EXPECTED_REPO_IDS = new Set<string>(REPO_IDS);

/**
 * Check that treeData, infoData, and zooData agree on repo ids.
 * Throws on any mismatch.
 */
export function validateRepoConsistency(
	treeData: ScannedProjectsPayload,
	infoData: LogicInfoPayload,
	zooData: LogicZooPayload
): void {
	// 1. treeData must have all expected repo keys
	const treeRepos = new Set(Object.keys(treeData.repos));
	for (const id of EXPECTED_REPO_IDS) {
		if (!treeRepos.has(id)) {
			throw new Error(
				`[cross-validation] treeData is missing repo "${id}". Expected all: [${REPO_IDS.join(', ')}]`
			);
		}
	}
	for (const repo of treeRepos) {
		if (!EXPECTED_REPO_IDS.has(repo)) {
			throw new Error(`[cross-validation] treeData has unexpected repo "${repo}"`);
		}
	}

	// 2. Every info logic's repos keys must be a subset of treeData repos
	for (const logic of infoData.logics) {
		for (const repo of Object.keys(logic.repos)) {
			if (!treeRepos.has(repo)) {
				throw new Error(
					`[cross-validation] info logic "${logic.id}" references repo "${repo}" not in treeData`
				);
			}
		}
	}

	// 3. Every zoo node's repos must be a subset of treeData repos
	for (const node of zooData.nodes) {
		for (const repo of node.repos) {
			if (!treeRepos.has(repo)) {
				throw new Error(
					`[cross-validation] zoo node "${node.id}" references repo "${repo}" not in treeData`
				);
			}
		}
	}
}

/**
 * Check that every matrix grammar link resolves to a declaration in the scan.
 */
export function validateInfoGrammarLinks(
	infoData: LogicInfoPayload,
	treeData: ScannedProjectsPayload,
	allowWarnings = false
): void {
	const failures: string[] = [];
	for (const logic of infoData.logics) {
		for (const repo of REPO_IDS) {
			for (const grammar of logic.repos[repo].grammars) {
				const result = checkGrammarSync(treeData, repo, grammar);
				if (!result.ok) {
					failures.push(
						`${logic.id}/${repo} ${grammar.label} (${grammar.file}:${grammar.line}, ${grammar.symbol}): ${result.reason}`
					);
				}
			}
		}
	}
	if (failures.length > 0) {
		const message = `[cross-validation] invalid matrix grammar links:\n${failures.join('\n')}`;
		if (allowWarnings) console.warn(message);
		else throw new Error(message);
	}
}

/**
 * Check that every zoo edge references existing zoo nodes.
 * Throws on dangling endpoints.
 */
export function validateZooEdgeEndpoints(zooData: LogicZooPayload): void {
	const nodeIds = new Set(zooData.nodes.map((n) => n.id));
	for (const edge of zooData.edges) {
		if (!nodeIds.has(edge.from)) {
			throw new Error(
				`[cross-validation] zoo edge "${edge.id}" has unknown from-node "${edge.from}"`
			);
		}
		if (!nodeIds.has(edge.to)) {
			throw new Error(`[cross-validation] zoo edge "${edge.id}" has unknown to-node "${edge.to}"`);
		}
	}
}

/**
 * Check that every zoo node id is unique.
 */
export function validateZooNodeUniqueness(zooData: LogicZooPayload): void {
	const seen = new Set<string>();
	for (const node of zooData.nodes) {
		if (seen.has(node.id)) {
			throw new Error(`[cross-validation] duplicate zoo node id "${node.id}"`);
		}
		seen.add(node.id);
	}
}

/**
 * Check that every zoo edge id is unique.
 */
export function validateZooEdgeUniqueness(zooData: LogicZooPayload): void {
	const seen = new Set<string>();
	for (const edge of zooData.edges) {
		if (seen.has(edge.id)) {
			throw new Error(`[cross-validation] duplicate zoo edge id "${edge.id}"`);
		}
		seen.add(edge.id);
	}
}

/**
 * Full cross-file validation. Call at app startup after schema assertion.
 * Throws on the first inconsistency found.
 */
export function validateAllCrossFile(
	treeData: ScannedProjectsPayload,
	infoData: LogicInfoPayload,
	zooData: LogicZooPayload,
	allowGrammarWarnings = false
): void {
	validateRepoConsistency(treeData, infoData, zooData);
	validateInfoGrammarLinks(infoData, treeData, allowGrammarWarnings);
	validateZooEdgeEndpoints(zooData);
	validateZooNodeUniqueness(zooData);
	validateZooEdgeUniqueness(zooData);
}
