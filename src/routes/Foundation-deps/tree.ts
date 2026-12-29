import type { DepEdge, DepNode } from './types';

export interface TreeRow {
	key: string;
	kind: 'dir' | 'file';
	name: string;
	path: string;
	prefix: string;
	depth: number;
	fileCount?: number;
	isCollapsed?: boolean;
	node?: DepNode;
}

export interface ArrowPath {
	id: string;
	from: string;
	to: string;
	fromRow: number;
	toRow: number;
	lane: number;
}

interface DirBucket {
	name: string;
	path: string;
	dirs: Map<string, DirBucket>;
	files: DepNode[];
	fileCount: number;
}

const makeDir = (name: string, path: string): DirBucket => ({
	name,
	path,
	dirs: new Map(),
	files: [],
	fileCount: 0
});

export const collectDirPaths = (nodes: readonly DepNode[]): string[] => {
	const dirs = new Set<string>();
	for (const node of nodes) {
		const parts = node.id.split('/');
		let acc = '';
		for (let i = 0; i < parts.length - 1; i++) {
			acc = acc ? `${acc}/${parts[i]}` : (parts[i] ?? '');
			dirs.add(acc);
		}
	}
	return [...dirs].sort();
};

export const buildTreeRows = (
	nodes: readonly DepNode[],
	collapsedDirs: ReadonlySet<string> = new Set()
): TreeRow[] => {
	const root = makeDir('', '');

	for (const node of nodes) {
		const parts = node.id.split('/');
		let cur = root;
		cur.fileCount += 1;
		for (let i = 0; i < parts.length - 1; i++) {
			const seg = parts[i] ?? '';
			const nextPath = cur.path ? `${cur.path}/${seg}` : seg;
			let child = cur.dirs.get(seg);
			if (!child) {
				child = makeDir(seg, nextPath);
				cur.dirs.set(seg, child);
			}
			cur = child;
			cur.fileCount += 1;
		}
		cur.files.push(node);
	}

	const rows: TreeRow[] = [];

	const visit = (bucket: DirBucket, ancestorPrefix: string, depth: number): void => {
		const sortedDirs = [...bucket.dirs.values()].sort((a, b) => a.name.localeCompare(b.name));
		const sortedFiles = [...bucket.files].sort((a, b) => a.id.localeCompare(b.id));
		const items: Array<{ kind: 'dir'; dir: DirBucket } | { kind: 'file'; node: DepNode }> = [
			...sortedDirs.map((dir) => ({ kind: 'dir' as const, dir })),
			...sortedFiles.map((node) => ({ kind: 'file' as const, node }))
		];

		items.forEach((item, idx) => {
			const isLast = idx === items.length - 1;
			const branch = isLast ? '└── ' : '├── ';
			const nextAncestor = `${ancestorPrefix}${isLast ? '    ' : '│   '}`;

			if (item.kind === 'dir') {
				const isCollapsed = collapsedDirs.has(item.dir.path);
				rows.push({
					key: `dir:${item.dir.path}`,
					kind: 'dir',
					name: `${item.dir.name}/`,
					path: item.dir.path,
					prefix: `${ancestorPrefix}${branch}`,
					depth,
					fileCount: item.dir.fileCount,
					isCollapsed
				});
				if (!isCollapsed) visit(item.dir, nextAncestor, depth + 1);
			} else {
				const name = item.node.id.split('/').pop() ?? item.node.id;
				rows.push({
					key: `file:${item.node.id}`,
					kind: 'file',
					name,
					path: item.node.id,
					prefix: `${ancestorPrefix}${branch}`,
					depth,
					node: item.node
				});
			}
		});
	};

	visit(root, '', 0);
	return rows;
};

export const buildArrowLayout = (
	rows: readonly TreeRow[],
	edges: readonly DepEdge[]
): { arrows: ArrowPath[]; laneCount: number } => {
	const rowIndexById = new Map<string, number>();
	rows.forEach((row, idx) => {
		if (row.kind === 'file' && row.node) rowIndexById.set(row.node.id, idx);
	});

	const candidates = edges
		.map((edge) => {
			const fromRow = rowIndexById.get(edge.from);
			const toRow = rowIndexById.get(edge.to);
			if (fromRow === undefined || toRow === undefined || fromRow === toRow) return null;
			return { ...edge, fromRow, toRow, span: Math.abs(fromRow - toRow) };
		})
		.filter((x): x is NonNullable<typeof x> => x !== null)
		.sort((a, b) => a.span - b.span || a.fromRow - b.fromRow);

	const lanes: Array<Array<[number, number]>> = [];

	const arrows: ArrowPath[] = candidates.map((c) => {
		const lo = Math.min(c.fromRow, c.toRow);
		const hi = Math.max(c.fromRow, c.toRow);
		let laneIdx = lanes.findIndex((ranges) => ranges.every(([a, b]) => hi < a || lo > b));
		if (laneIdx === -1) {
			laneIdx = lanes.length;
			lanes.push([]);
		}
		lanes[laneIdx]?.push([lo, hi]);
		return {
			id: `${c.from}->${c.to}`,
			from: c.from,
			to: c.to,
			fromRow: c.fromRow,
			toRow: c.toRow,
			lane: laneIdx
		};
	});

	return { arrows, laneCount: lanes.length };
};
