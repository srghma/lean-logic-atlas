/**
 * Shared graph utilities: UnionFind for equivalence classes and cycle detection.
 */
import { Graph, alg } from 'graphlib';

/**
 * Union-Find (Disjoint Set Union) with path compression and union by rank.
 * Used for computing equivalence classes from 'eq'/'equivalent' edges.
 */
export class UnionFind {
	private parent = new Map<string, string>();
	private rank = new Map<string, number>();

	add(x: string): void {
		if (!this.parent.has(x)) {
			this.parent.set(x, x);
			this.rank.set(x, 0);
		}
	}

	find(x: string): string {
		this.add(x);
		// Path compression
		if (this.parent.get(x) !== x) {
			this.parent.set(x, this.find(this.parent.get(x)!));
		}
		return this.parent.get(x)!;
	}

	union(x: string, y: string): void {
		const rootX = this.find(x);
		const rootY = this.find(y);
		if (rootX === rootY) return;
		// Union by rank
		const rankX = this.rank.get(rootX)!;
		const rankY = this.rank.get(rootY)!;
		if (rankX < rankY) {
			this.parent.set(rootX, rootY);
		} else if (rankX > rankY) {
			this.parent.set(rootY, rootX);
		} else {
			this.parent.set(rootY, rootX);
			this.rank.set(rootX, rankX + 1);
		}
	}

	connected(x: string, y: string): boolean {
		return this.find(x) === this.find(y);
	}

	/** Get all members of the equivalence class containing x */
	getMembers(x: string): string[] {
		const root = this.find(x);
		const members: string[] = [];
		for (const key of this.parent.keys()) {
			if (this.find(key) === root) members.push(key);
		}
		return members;
	}

	/** Get all unique representative roots */
	getRoots(): string[] {
		const roots = new Set<string>();
		for (const key of this.parent.keys()) {
			roots.add(this.find(key));
		}
		return [...roots];
	}
}

/**
 * Finds all cycles in a directed graph.
 * Returns an array of cycles, each being a list of node IDs.
 */
export function findCycles(
	nodes: string[],
	edges: Array<{ from: string; to: string }>
): string[][] {
	const g = new Graph({ directed: true });
	g.setNodes(nodes);
	for (const e of edges) {
		g.setEdge(e.from, e.to);
	}
	return alg.findCycles(g);
}
