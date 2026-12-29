<script lang="ts">
	import { onMount } from 'svelte';
	import { SvelteMap, SvelteSet } from 'svelte/reactivity';
	import { colord } from 'colord';
	import dagre from 'dagre';
	import { drag } from 'd3-drag';
	import { select } from 'd3-selection';
	import type {
		Implementation,
		LogicCatalog,
		LogicZooEdge,
		LogicZooNode,
		LogicZooPayload,
		RepoId,
		ScannedProjectsPayload,
		LinkMode
	} from '#lib/data/types';
	import { REPO_LABELS, REPO_ORDER, buildFileHref, handleLocalLinkClick } from '#lib/utils/links';
	import { createFuzzySearch, applyFilters, when } from '#lib/utils/search';

	interface Props {
		zooData: LogicZooPayload;
		treeData: ScannedProjectsPayload;
		linkMode: LinkMode;
		catalog: LogicCatalog;
		/** Called when a node is clicked, so the page can open its notes. */
		onOpenNotes?: (label: string, subtitle?: string) => void;
	}

	let { zooData, treeData, linkMode, catalog, onOpenNotes }: Props = $props();

	let graphContainer: HTMLDivElement;
	let repoMenuContainer: HTMLDivElement;

	// State
	let selectedCluster = $state<string>('all');
	let selectedRepos = $state<RepoId[]>([...REPO_ORDER]);
	let repoMenuOpen = $state(false);
	let selectedNodeId = $state<string | null>(null);
	let search = $state('');
	let showLeanVerified = $state(true);
	let showPartial = $state(true);
	let showLiteratureOnly = $state(true);
	let showUnverified = $state(true);
	let draggedPositions = $state<Record<string, { x: number; y: number }>>({});
	let isGraphFullscreen = $state(false);

	const REPO_COLORS: Record<RepoId, string> = {
		Foundation: '#1e3a8a',
		'Foundation-pre-855': '#312e81',
		cslib: '#065f46',
		'cslib-frontier': '#0f766e',
		CSwL: '#78350f',
		'unity-of-logic': '#701a75',
		manyvalued: '#831843',
		alc: '#4c1d95'
	};

	/** Visual style for each edge type */
	function edgeStyle(type: string): {
		color: string;
		highlight: string;
		dashed: boolean;
		width: number;
	} {
		switch (type) {
			case 'eq':
				return { color: '#64748b', highlight: '#a5b4fc', dashed: false, width: 2 };
			case 'sub':
				return { color: '#64748b', highlight: '#a5b4fc', dashed: true, width: 1.5 };
			case 'ssub':
				return { color: '#64748b', highlight: '#a5b4fc', dashed: false, width: 1.5 };
			case 'translation':
				return { color: '#0284c7', highlight: '#7dd3fc', dashed: true, width: 1.5 };
			case 'glivenko-translation':
				return { color: '#0369a1', highlight: '#bae6fd', dashed: true, width: 2 };
			case 'conservative-extension':
				return { color: '#059669', highlight: '#6ee7b7', dashed: true, width: 1.5 };
			case 'axiomatic-extension':
				return { color: '#047857', highlight: '#a7f3d0', dashed: true, width: 1.5 };
			case 'interpretation':
				return { color: '#7c3aed', highlight: '#c4b5fd', dashed: true, width: 1.5 };
			case 'formulated-in':
				return { color: '#0891b2', highlight: '#67e8f9', dashed: true, width: 1.5 };
			case 'specialization':
				return { color: '#ea580c', highlight: '#fdba74', dashed: true, width: 1.5 };
			case 'fragment-of':
				return { color: '#db2777', highlight: '#f9a8d4', dashed: true, width: 1.5 };
			case 'proof-calculus-for':
				return { color: '#65a30d', highlight: '#bef264', dashed: true, width: 1.5 };
			case 'p-simulates':
				return { color: '#dc2626', highlight: '#fca5a5', dashed: false, width: 2 };
			case 'separates':
				return { color: '#dc2626', highlight: '#fca5a5', dashed: true, width: 2 };
			case 'provability-logic-of':
				return { color: '#9333ea', highlight: '#d8b4fe', dashed: true, width: 2 };
			case 'assertion-language':
				return { color: '#0d9488', highlight: '#5eead4', dashed: true, width: 1.5 };
			case 'algebraic-classification':
				return { color: '#be185d', highlight: '#fbcfe8', dashed: true, width: 1.5 };
			case 'uses-predicates-over':
				return { color: '#4d7c0f', highlight: '#d9f99d', dashed: true, width: 1.5 };
			default:
				return { color: '#64748b', highlight: '#a5b4fc', dashed: false, width: 1.5 };
		}
	}

	/** Apply alpha (0-1) to a hex color, returning rgba color */
	function withAlpha(color: string, alpha: number): string {
		return colord(color).alpha(alpha).toRgbString();
	}

	const CLUSTERS = [
		{ id: 'all', label: 'All' },
		{ id: 'arithmetic', label: 'Arithmetic' },
		{ id: 'propositional-linear', label: 'Propositional/Linear' },
		{ id: 'fol-sol-hol', label: 'FOL/SOL' },
		{ id: 'modal-provability', label: 'Modal/Provability' },
		{ id: 'temporal-manyvalued', label: 'Temporal/Many-valued' }
	];

	const allReposSelected = $derived(REPO_ORDER.every((repo) => selectedRepos.includes(repo)));
	const repoFilterLabel = $derived(
		allReposSelected
			? 'All repositories'
			: selectedRepos.length === 0
				? 'No repositories'
				: selectedRepos.length === 1 && selectedRepos[0]
					? REPO_LABELS[selectedRepos[0]]
					: `${selectedRepos.length} repositories`
	);

	// Build fuzzy search
	const fuzzySearch = $derived(
		createFuzzySearch({
			items: zooData.nodes,
			keys: [
				{ name: 'label', weight: 3 },
				{ name: 'subtitle', weight: 2 },
				{ name: 'id', weight: 1 }
			],
			threshold: 0.3
		})
	);

	// Filter nodes and edges based on state
	const filteredData = $derived.by(() => {
		const matchedIds = fuzzySearch.searchIds(search);
		const candidateNodes = zooData.nodes.filter((n) => matchedIds.has(n.id));

		const visibleNodes = applyFilters(
			candidateNodes,
			when(selectedCluster !== 'all', (n) => n.cluster === selectedCluster),
			when(!allReposSelected, (n) => n.repos.some((repo) => selectedRepos.includes(repo)))
		);
		const visibleNodeIds = new SvelteSet(visibleNodes.map((n) => n.id));

		const visibleEdges = zooData.edges.filter(
			(e) =>
				visibleNodeIds.has(e.from) &&
				visibleNodeIds.has(e.to) &&
				(e.status === 'lean-verified' ? showLeanVerified : true) &&
				(e.status === 'partial' ? showPartial : true) &&
				(e.status === 'literature-only' ? showLiteratureOnly : true) &&
				(e.status === 'unverified' ? showUnverified : true)
		);

		return { nodes: visibleNodes, edges: visibleEdges };
	});

	interface PositionedNode {
		node: LogicZooNode;
		x: number;
		y: number;
		width: number;
		height: number;
		lines: string[];
	}

	interface PositionedEdge {
		edge: LogicZooEdge;
		path: string;
		labelX: number;
		labelY: number;
	}

	interface TreeLayout {
		nodes: PositionedNode[];
		edges: PositionedEdge[];
		width: number;
		height: number;
	}

	const LABEL_MAX_CHARS = 24;
	const LABEL_MAX_LINES = 3;
	const LABEL_LINE_HEIGHT = 17;
	const GRAPH_PADDING = 36;

	/** Wrap labels for SVG without letting long identifiers overflow their boxes. */
	function wrapLabel(label: string): string[] {
		const words = label.trim().split(/\s+/).filter(Boolean);
		const lines: string[] = [];
		let current = '';

		for (const word of words) {
			if (word.length > LABEL_MAX_CHARS) {
				if (current) {
					lines.push(current);
					current = '';
				}
				for (let i = 0; i < word.length; i += LABEL_MAX_CHARS) {
					lines.push(word.slice(i, i + LABEL_MAX_CHARS));
				}
				continue;
			}

			const candidate = current ? `${current} ${word}` : word;
			if (candidate.length <= LABEL_MAX_CHARS) {
				current = candidate;
			} else {
				if (current) lines.push(current);
				current = word;
			}
		}
		if (current) lines.push(current);
		if (lines.length === 0) return [''];
		if (lines.length <= LABEL_MAX_LINES) return lines;

		const visible = lines.slice(0, LABEL_MAX_LINES);
		const last = visible[LABEL_MAX_LINES - 1];
		visible[LABEL_MAX_LINES - 1] = `${last.slice(0, LABEL_MAX_CHARS - 1)}…`;
		return visible;
	}

	function nodeSize(node: LogicZooNode): { lines: string[]; width: number; height: number } {
		const lines = wrapLabel(node.label);
		const longest = Math.max(1, ...lines.map((line) => line.length));
		return {
			lines,
			width: Math.max(150, Math.min(260, longest * 8 + 30)),
			height: Math.max(48, lines.length * LABEL_LINE_HEIGHT + 20)
		};
	}

	interface ComponentLayout {
		nodes: PositionedNode[];
		width: number;
		height: number;
	}

	interface PackedRow {
		items: { component: ComponentLayout; x: number }[];
		width: number;
		height: number;
	}

	function relationGeometry(
		edge: LogicZooEdge,
		nodes: Map<string, PositionedNode>
	): { path: string; labelX: number; labelY: number } | null {
		const source = nodes.get(edge.from);
		const target = nodes.get(edge.to);
		if (!source || !target) return null;

		const format = (point: { x: number; y: number }) =>
			`${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
		const pointOnCurve = (
			t: number,
			start: { x: number; y: number },
			control1: { x: number; y: number },
			control2: { x: number; y: number },
			end: { x: number; y: number }
		) => {
			const u = 1 - t;
			return {
				x:
					u ** 3 * start.x +
					3 * u ** 2 * t * control1.x +
					3 * u * t ** 2 * control2.x +
					t ** 3 * end.x,
				y:
					u ** 3 * start.y +
					3 * u ** 2 * t * control1.y +
					3 * u * t ** 2 * control2.y +
					t ** 3 * end.y
			};
		};
		let hash = 0;
		for (const char of edge.id) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
		const labelT = [0.4, 0.5, 0.6][hash % 3];
		const labelOffset = ((hash % 5) - 2) * 8;
		const dx = target.x - source.x;
		const dy = target.y - source.y;

		if (Math.abs(dy) > 24) {
			const direction = Math.sign(dy);
			const start = { x: source.x, y: source.y + (direction * source.height) / 2 };
			const end = { x: target.x, y: target.y - (direction * target.height) / 2 };
			const midY = (start.y + end.y) / 2;
			const control1 = { x: start.x, y: midY };
			const control2 = { x: end.x, y: midY };
			const label = pointOnCurve(labelT, start, control1, control2, end);
			return {
				path: `M ${format(start)} C ${format(control1)}, ${format(control2)}, ${format(end)}`,
				labelX: label.x + labelOffset,
				labelY: label.y
			};
		}

		const direction = Math.sign(dx) || 1;
		const start = { x: source.x + (direction * source.width) / 2, y: source.y };
		const end = { x: target.x - (direction * target.width) / 2, y: target.y };
		const midX = (start.x + end.x) / 2;
		const control1 = { x: midX, y: start.y };
		const control2 = { x: midX, y: end.y };
		const label = pointOnCurve(labelT, start, control1, control2, end);
		return {
			path: `M ${format(start)} C ${format(control1)}, ${format(control2)}, ${format(end)}`,
			labelX: label.x,
			labelY: label.y + labelOffset
		};
	}

	/** One deterministic top-down forest layout, packed into compact rows. */
	const treeLayout = $derived.by((): TreeLayout => {
		const nodes = filteredData.nodes;
		const edges = filteredData.edges;
		if (nodes.length === 0) return { nodes: [], edges: [], width: 900, height: 500 };

		const nodeMap = new SvelteMap(nodes.map((node) => [node.id, node]));
		const sizes = new SvelteMap<string, ReturnType<typeof nodeSize>>();
		for (const node of nodes) sizes.set(node.id, nodeSize(node));

		const outgoing = new SvelteMap<string, string[]>();
		const incoming = new SvelteMap<string, string[]>();
		const indegree = new SvelteMap<string, number>();
		for (const node of nodes) {
			outgoing.set(node.id, []);
			incoming.set(node.id, []);
			indegree.set(node.id, 0);
		}
		for (const edge of edges) {
			if (edge.type !== 'sub' && edge.type !== 'ssub') continue;
			if (!nodeMap.has(edge.from) || !nodeMap.has(edge.to) || edge.from === edge.to) continue;
			outgoing.get(edge.from)!.push(edge.to);
			incoming.get(edge.to)!.push(edge.from);
			indegree.set(edge.to, indegree.get(edge.to)! + 1);
		}
		for (const list of [...outgoing.values(), ...incoming.values()]) list.sort();

		// Longest-path ranks choose a strong parent without reversing any strength edge.
		const rank = new SvelteMap(nodes.map((node) => [node.id, 0]));
		const remaining = new SvelteMap(indegree);
		const queue = nodes
			.filter((node) => indegree.get(node.id) === 0)
			.map((node) => node.id)
			.sort();
		while (queue.length > 0) {
			const current = queue.shift()!;
			for (const next of outgoing.get(current) ?? []) {
				rank.set(next, Math.max(rank.get(next) ?? 0, (rank.get(current) ?? 0) + 1));
				remaining.set(next, remaining.get(next)! - 1);
				if (remaining.get(next) === 0) {
					queue.push(next);
					queue.sort();
				}
			}
		}

		const undirected = new SvelteMap<string, string[]>();
		for (const node of nodes) undirected.set(node.id, []);
		for (const edge of edges) {
			if (edge.type !== 'sub' && edge.type !== 'ssub') continue;
			if (!nodeMap.has(edge.from) || !nodeMap.has(edge.to) || edge.from === edge.to) continue;
			undirected.get(edge.from)!.push(edge.to);
			undirected.get(edge.to)!.push(edge.from);
		}
		for (const list of undirected.values()) list.sort();

		// Pack complete strength components, so no strength edge is split across rows.
		const fullComponents: string[][] = [];
		const seen = new SvelteSet<string>();
		for (const node of nodes) {
			if (seen.has(node.id)) continue;
			const component: string[] = [];
			const queue = [node.id];
			seen.add(node.id);
			while (queue.length > 0) {
				const current = queue.shift()!;
				component.push(current);
				for (const next of undirected.get(current) ?? []) {
					if (seen.has(next)) continue;
					seen.add(next);
					queue.push(next);
				}
			}
			fullComponents.push(component);
		}

		const componentData: ComponentLayout[] = fullComponents
			.map((ids) => {
				const idSet = new SvelteSet(ids);
				const graph = new dagre.graphlib.Graph();
				graph.setGraph({
					rankdir: 'TB',
					nodesep: 24,
					edgesep: 12,
					ranksep: 72,
					marginx: 20,
					marginy: 20
				});
				graph.setDefaultEdgeLabel(() => ({}));
				for (const id of ids) {
					const size = sizes.get(id)!;
					graph.setNode(id, { width: size.width, height: size.height });
				}
				for (const id of ids) {
					const parents = (incoming.get(id) ?? []).filter((parent) => idSet.has(parent));
					if (parents.length === 0) continue;
					const parent = [...parents].sort(
						(a, b) => (rank.get(b) ?? 0) - (rank.get(a) ?? 0) || a.localeCompare(b)
					)[0];
					graph.setEdge(parent, id, {});
				}
				dagre.layout(graph);

				let minX = Infinity;
				let minY = Infinity;
				let maxX = -Infinity;
				let maxY = -Infinity;
				for (const id of ids) {
					const point = graph.node(id);
					const size = sizes.get(id)!;
					minX = Math.min(minX, point.x - size.width / 2);
					minY = Math.min(minY, point.y - size.height / 2);
					maxX = Math.max(maxX, point.x + size.width / 2);
					maxY = Math.max(maxY, point.y + size.height / 2);
				}
				const padding = 20;
				return {
					nodes: ids.map((id) => {
						const point = graph.node(id);
						const size = sizes.get(id)!;
						return {
							node: nodeMap.get(id)!,
							x: point.x - minX + padding,
							y: point.y - minY + padding,
							width: size.width,
							height: size.height,
							lines: size.lines
						};
					}),
					width: maxX - minX + padding * 2,
					height: maxY - minY + padding * 2
				};
			})
			.sort((a, b) => b.nodes.length - a.nodes.length || b.width - a.width);

		const componentGap = 36;
		const rowGap = 42;
		const maxComponentWidth = Math.max(...componentData.map((component) => component.width), 1);
		const targetWidth = Math.max(1800, Math.min(3000, maxComponentWidth * 1.5));
		const rows: PackedRow[] = [];
		let currentRow: PackedRow = { items: [], width: 0, height: 0 };
		for (const component of componentData) {
			if (
				currentRow.items.length > 0 &&
				currentRow.width + componentGap + component.width > targetWidth
			) {
				rows.push(currentRow);
				currentRow = { items: [], width: 0, height: 0 };
			}
			const x = currentRow.items.length === 0 ? 0 : currentRow.width + componentGap;
			currentRow.items.push({ component, x });
			currentRow.width = x + component.width;
			currentRow.height = Math.max(currentRow.height, component.height);
		}
		if (currentRow.items.length > 0) rows.push(currentRow);

		const contentWidth = Math.max(
			targetWidth,
			...rows.map((row) => row.width),
			...componentData.map((component) => component.width)
		);
		const finalPositions = new SvelteMap<string, { x: number; y: number }>();
		let rowY = GRAPH_PADDING;
		for (const row of rows) {
			const rowX = GRAPH_PADDING + (contentWidth - row.width) / 2;
			for (const item of row.items) {
				for (const node of item.component.nodes) {
					finalPositions.set(node.node.id, {
						x: node.x + rowX + item.x,
						y: node.y + rowY
					});
				}
			}
			rowY += row.height + rowGap;
		}

		const positionedNodes = nodes.map((node) => {
			const size = sizes.get(node.id)!;
			const position = finalPositions.get(node.id)!;
			return { node, ...position, ...size };
		});
		const positionedNodeMap = new SvelteMap(positionedNodes.map((node) => [node.node.id, node]));
		const positionedEdges = edges.flatMap((edge) => {
			const geometry = relationGeometry(edge, positionedNodeMap);
			return geometry ? [{ edge, ...geometry }] : [];
		});

		return {
			nodes: positionedNodes,
			edges: positionedEdges,
			width: Math.ceil(contentWidth + GRAPH_PADDING * 2),
			height: Math.ceil(rowY - rowGap + GRAPH_PADDING)
		};
	});

	const displayLayout = $derived.by((): TreeLayout => {
		const nodes = treeLayout.nodes.map((node) => {
			const dragged = draggedPositions[node.node.id];
			return dragged ? { ...node, ...dragged } : node;
		});
		const nodeMap = new SvelteMap(nodes.map((node) => [node.node.id, node]));
		const edges = treeLayout.edges.flatMap((item) => {
			const geometry = relationGeometry(item.edge, nodeMap);
			return geometry ? [{ edge: item.edge, ...geometry }] : [];
		});
		return { ...treeLayout, nodes, edges };
	});

	function draggable(element: SVGGElement, nodeId: string) {
		const behavior = drag<SVGGElement, undefined, { x: number; y: number }>()
			.subject(() => {
				const current = displayLayout.nodes.find((item) => item.node.id === nodeId);
				return current ? { x: current.x, y: current.y } : { x: 0, y: 0 };
			})
			.on('start', () => {
				selectedNodeId = nodeId;
			})
			.on('drag', (event: { x: number; y: number }) => {
				const current = displayLayout.nodes.find((item) => item.node.id === nodeId);
				if (!current) return;
				const minX = current.width / 2 + GRAPH_PADDING;
				const maxX = Math.max(minX, displayLayout.width - current.width / 2 - GRAPH_PADDING);
				const minY = current.height / 2 + GRAPH_PADDING;
				const maxY = Math.max(minY, displayLayout.height - current.height / 2 - GRAPH_PADDING);
				draggedPositions = {
					...draggedPositions,
					[nodeId]: {
						x: Math.max(minX, Math.min(maxX, event.x)),
						y: Math.max(minY, Math.min(maxY, event.y))
					}
				};
			});
		const selection = select<SVGGElement, undefined>(element);
		selection.call(behavior);
		return {
			destroy() {
				selection.on('.drag', null);
			}
		};
	}

	function isMetaNode(node: LogicZooNode): boolean {
		return node.kind === 'framework' || node.kind === 'tool' || node.kind === 'pedagogical';
	}

	// Middle-click drag pans the graph by scrolling its container.
	let panning = $state(false);
	let panStart: { x: number; y: number; left: number; top: number } | null = null;

	function startPan(event: MouseEvent) {
		if (event.button !== 1 || !graphContainer) return;
		// Prevent the browser's middle-click autoscroll mode.
		event.preventDefault();
		panStart = {
			x: event.clientX,
			y: event.clientY,
			left: graphContainer.scrollLeft,
			top: graphContainer.scrollTop
		};
		panning = true;
	}

	function movePan(event: MouseEvent) {
		if (!panStart || !graphContainer) return;
		event.preventDefault();
		graphContainer.scrollLeft = panStart.left - (event.clientX - panStart.x);
		graphContainer.scrollTop = panStart.top - (event.clientY - panStart.y);
	}

	function endPan() {
		panStart = null;
		panning = false;
	}

	function preventMiddleAuxClick(event: MouseEvent) {
		if (event.button === 1) event.preventDefault();
	}

	function nodeAccent(node: LogicZooNode): string {
		if (isMetaNode(node)) return '#71717a';
		return node.repos[0] ? REPO_COLORS[node.repos[0]] : '#818cf8';
	}

	function edgeColor(edge: LogicZooEdge): string {
		if (edge.status === 'unverified') return '#52525b';
		if (edge.status === 'literature-only') return '#b45309';
		if (edge.status === 'partial') return '#0284c7';
		return edgeStyle(edge.type).color;
	}

	function edgeDashed(edge: LogicZooEdge): boolean {
		return edge.status !== 'lean-verified' || edgeStyle(edge.type).dashed;
	}

	function edgeOpacity(edge: LogicZooEdge): number {
		if (!selectedNodeId) {
			if (edge.status === 'unverified') return 0.2;
			return edge.type === 'sub' || edge.type === 'ssub' ? 0.55 : 0.28;
		}
		return edge.from === selectedNodeId || edge.to === selectedNodeId ? 0.9 : 0.08;
	}

	function edgeWidth(edge: LogicZooEdge): number {
		if (selectedNodeId && (edge.from === selectedNodeId || edge.to === selectedNodeId)) return 4;
		return edge.status === 'lean-verified' ? 2.5 : 2;
	}

	function edgeLabelOpacity(edge: LogicZooEdge): number {
		if (selectedNodeId) return edgeOpacity(edge);
		return edge.status === 'unverified' ? 0.45 : 0.85;
	}

	function centerGraph(): void {
		if (!graphContainer) return;
		graphContainer.scrollLeft = Math.max(
			0,
			(graphContainer.scrollWidth - graphContainer.clientWidth) / 2
		);
		graphContainer.scrollTop = 0;
	}

	function resetLayout(): void {
		draggedPositions = {};
		centerGraph();
	}

	function focusNode(nodeId: string): void {
		selectedNodeId = nodeId;
		requestAnimationFrame(() => {
			if (!graphContainer) return;
			const element = [...graphContainer.querySelectorAll<SVGGElement>('g[data-node-id]')].find(
				(candidate) => candidate.dataset.nodeId === nodeId
			);
			if (!element) return;
			const containerRect = graphContainer.getBoundingClientRect();
			const nodeRect = element.getBoundingClientRect();
			graphContainer.scrollLeft +=
				nodeRect.left - containerRect.left - (containerRect.width - nodeRect.width) / 2;
			graphContainer.scrollTop +=
				nodeRect.top - containerRect.top - (containerRect.height - nodeRect.height) / 2;
		});
	}

	function toggleRepo(repo: RepoId): void {
		selectedRepos = selectedRepos.includes(repo)
			? selectedRepos.filter((selected) => selected !== repo)
			: [...selectedRepos, repo];
	}

	function selectAllRepos(): void {
		selectedRepos = [...REPO_ORDER];
	}

	function clearFilters(): void {
		selectedCluster = 'all';
		selectAllRepos();
		search = '';
		showLeanVerified = true;
		showPartial = true;
		showLiteratureOnly = true;
		showUnverified = true;
	}

	$effect(() => {
		// A new filter/layout starts from the automatic dagre positions.
		void filteredData.nodes;
		void filteredData.edges;
		draggedPositions = {};
	});

	$effect(() => {
		if (typeof document === 'undefined') return;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = isGraphFullscreen ? 'hidden' : previousOverflow;
		return () => {
			document.body.style.overflow = previousOverflow;
		};
	});

	onMount(() => {
		centerGraph();
	});

	const selectedNode = $derived(
		selectedNodeId ? zooData.nodes.find((n) => n.id === selectedNodeId) : null
	);

	const selectedNodeEdges = $derived.by(() => {
		if (!selectedNode) return [];
		return zooData.edges.filter((e) => e.from === selectedNode.id || e.to === selectedNode.id);
	});

	const selectedCatalogNode = $derived(
		selectedNode ? (catalog.nodes.find((node) => node.id === selectedNode.id) ?? null) : null
	);

	const implementationGroups = $derived.by(() => {
		const groups = new SvelteMap<RepoId, Implementation[]>();
		for (const implementation of selectedCatalogNode?.implementations ?? []) {
			const group = groups.get(implementation.repo) ?? [];
			group.push(implementation);
			groups.set(implementation.repo, group);
		}
		return [...groups.entries()].map(([repo, implementations]) => ({ repo, implementations }));
	});

	const relationGroups = $derived.by(() => {
		const groups = new SvelteMap<LogicZooEdge['type'], LogicZooEdge[]>();
		for (const edge of selectedNodeEdges) {
			const group = groups.get(edge.type) ?? [];
			group.push(edge);
			groups.set(edge.type, group);
		}
		return [...groups.entries()]
			.map(([type, edges]) => ({ type, edges }))
			.sort((a, b) => a.type.localeCompare(b.type));
	});

	const relatedByType = $derived.by(() => {
		if (!selectedNode) return [];
		return zooData.nodes.filter(
			(node) => node.id !== selectedNode.id && node.kind === selectedNode.kind
		);
	});

	const relatedByRepo = $derived.by(() => {
		if (!selectedNode || selectedNode.repos.length === 0) return [];
		return zooData.nodes.filter(
			(node) =>
				node.id !== selectedNode.id && node.repos.some((repo) => selectedNode.repos.includes(repo))
		);
	});
</script>

<svelte:window
	onkeydown={(event: KeyboardEvent) => {
		if (event.key !== 'Escape') return;
		if (repoMenuOpen) {
			repoMenuOpen = false;
			return;
		}
		if (isGraphFullscreen) isGraphFullscreen = false;
	}}
	onclick={(event: MouseEvent) => {
		if (!repoMenuOpen || !repoMenuContainer) return;
		const target = event.target;
		if (target instanceof Node && !repoMenuContainer.contains(target)) repoMenuOpen = false;
	}}
	onmousemove={movePan}
	onmouseup={endPan}
/>

<div
	class={isGraphFullscreen
		? 'fixed inset-0 z-50 flex flex-col gap-4 overflow-hidden bg-zinc-950 p-4'
		: 'space-y-4'}
>
	<div class="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
		<div class="flex flex-wrap items-center gap-3">
			<!-- Cluster filter -->
			<div class="flex flex-wrap gap-1">
				{#each CLUSTERS as cluster (cluster.id)}
					<button
						type="button"
						onclick={() => (selectedCluster = cluster.id)}
						class="rounded-lg px-2.5 py-1 text-xs font-medium transition-colors {selectedCluster ===
						cluster.id
							? 'bg-indigo-600 text-white'
							: 'bg-zinc-950 text-zinc-400 hover:bg-zinc-800'}"
					>
						{cluster.label}
					</button>
				{/each}
			</div>

			<!-- Repo filter -->
			<div class="relative" bind:this={repoMenuContainer}>
				<button
					type="button"
					aria-haspopup="true"
					aria-expanded={repoMenuOpen}
					aria-label="Filter repositories"
					onclick={() => (repoMenuOpen = !repoMenuOpen)}
					class="flex min-w-44 items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-200 hover:border-zinc-700"
				>
					<span class="truncate">{repoFilterLabel}</span>
					<span aria-hidden="true" class="text-zinc-500">▾</span>
				</button>
				{#if repoMenuOpen}
					<div
						role="group"
						aria-label="Repository filters"
						class="absolute left-0 z-40 mt-1 w-64 rounded-lg border border-zinc-700 bg-zinc-950 p-2 shadow-2xl"
					>
						<div
							class="mb-1 flex items-center justify-between gap-2 border-b border-zinc-800 px-1 pb-2"
						>
							<span class="text-[10px] font-semibold text-zinc-500 uppercase">Repositories</span>
							<div class="flex gap-1">
								<button
									type="button"
									onclick={selectAllRepos}
									class="rounded px-1.5 py-0.5 text-[10px] text-indigo-300 hover:bg-zinc-800"
								>
									All
								</button>
								<button
									type="button"
									onclick={() => (selectedRepos = [])}
									class="rounded px-1.5 py-0.5 text-[10px] text-zinc-400 hover:bg-zinc-800"
								>
									None
								</button>
							</div>
						</div>
						{#each REPO_ORDER as repo (repo)}
							<label
								class="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-xs text-zinc-300 hover:bg-zinc-800"
							>
								<input
									type="checkbox"
									checked={selectedRepos.includes(repo)}
									onchange={() => toggleRepo(repo)}
									class="accent-indigo-500"
								/>
								<span>{REPO_LABELS[repo]}</span>
							</label>
						{/each}
					</div>
				{/if}
			</div>

			<!-- Search -->
			<input
				type="text"
				bind:value={search}
				placeholder="Search..."
				class="w-40 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-100"
			/>

			<!-- Edge status toggles -->
			<div class="flex gap-2 text-[10px]">
				<label class="flex cursor-pointer items-center gap-1">
					<input type="checkbox" bind:checked={showLeanVerified} class="accent-indigo-500" />
					<span class="text-zinc-300">verified</span>
				</label>
				<label class="flex cursor-pointer items-center gap-1">
					<input type="checkbox" bind:checked={showPartial} class="accent-sky-500" />
					<span class="text-sky-400">partial</span>
				</label>
				<label class="flex cursor-pointer items-center gap-1">
					<input type="checkbox" bind:checked={showLiteratureOnly} class="accent-amber-500" />
					<span class="text-amber-400">literature</span>
				</label>
				<label class="flex cursor-pointer items-center gap-1">
					<input type="checkbox" bind:checked={showUnverified} class="accent-zinc-500" />
					<span class="text-zinc-400">unverified</span>
				</label>
			</div>

			<span class="text-[10px] text-zinc-400">
				Top-down tree · weaker at top · middle-drag to pan
			</span>
			<button
				type="button"
				onclick={centerGraph}
				class="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-[10px] text-zinc-300 hover:border-zinc-700"
			>
				Center graph
			</button>
			<button
				type="button"
				onclick={resetLayout}
				class="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-[10px] text-zinc-300 hover:border-zinc-700"
			>
				Reset layout
			</button>
			<button
				type="button"
				onclick={() => (isGraphFullscreen = !isGraphFullscreen)}
				aria-pressed={isGraphFullscreen}
				class="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-[10px] text-zinc-300 hover:border-zinc-700"
			>
				{isGraphFullscreen ? 'Exit full screen' : 'Full screen'}
			</button>
		</div>

		<div class="mt-2 text-[11px] text-zinc-500">
			{filteredData.nodes.length} nodes · {filteredData.edges.length} edges
		</div>
	</div>

	<!-- Graph + Inspector -->
	<div
		class={isGraphFullscreen
			? 'flex min-h-0 flex-1 flex-col gap-4 lg:flex-row'
			: `grid gap-4 ${selectedNode ? 'lg:grid-cols-[1fr_380px]' : ''}`}
	>
		<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
		<div
			bind:this={graphContainer}
			onmousedown={startPan}
			onauxclick={preventMiddleAuxClick}
			role="application"
			aria-label="Logic zoo graph canvas — middle-drag to pan"
			class:cursor-grabbing={panning}
			class={isGraphFullscreen
				? 'min-h-0 min-w-0 flex-1 overflow-auto overscroll-contain rounded-xl border border-zinc-800 bg-zinc-950'
				: 'max-h-[80vh] min-h-[500px] overflow-auto rounded-xl border border-zinc-800 bg-zinc-950'}
		>
			<svg
				width={displayLayout.width}
				height={displayLayout.height}
				viewBox="0 0 {displayLayout.width} {displayLayout.height}"
				class="block max-w-none"
				aria-label="Logic zoo top-down tree, weaker logics at the top"
			>
				<defs>
					<marker
						id="logic-arrow"
						markerWidth="7"
						markerHeight="7"
						refX="6.5"
						refY="3.5"
						orient="auto"
						markerUnits="userSpaceOnUse"
					>
						<path d="M 0 0 L 7 3.5 L 0 7 z" fill="#94a3b8" />
					</marker>
				</defs>

				{#each displayLayout.edges as item (item.edge.id)}
					{@const edge = item.edge}
					<path
						data-edge-id={edge.id}
						data-kind={edge.type}
						data-from={edge.from}
						data-to={edge.to}
						d={item.path}
						fill="none"
						stroke={edgeColor(edge)}
						stroke-width={edgeWidth(edge)}
						stroke-dasharray={edgeDashed(edge) ? '5 4' : undefined}
						stroke-linecap="round"
						stroke-linejoin="round"
						opacity={edgeOpacity(edge)}
						marker-end={edge.type === 'eq' ? undefined : 'url(#logic-arrow)'}
					>
						<title>{edge.label}: {edge.from} → {edge.to} ({edge.status})</title>
					</path>
					<text
						data-edge-label={edge.id}
						x={item.labelX}
						y={item.labelY}
						text-anchor="middle"
						dominant-baseline="central"
						fill="#e4e4e7"
						stroke="#09090b"
						stroke-width="4"
						paint-order="stroke"
						stroke-linejoin="round"
						font-size="10"
						font-weight="500"
						font-family="system-ui, sans-serif"
						pointer-events="none"
						opacity={edgeLabelOpacity(edge)}
					>
						{edge.label}
					</text>
				{/each}

				{#each displayLayout.nodes as item (item.node.id)}
					{@const node = item.node}
					{@const selected = selectedNodeId === node.id}
					<g
						data-node-id={node.id}
						data-dragged={draggedPositions[node.id] ? 'true' : 'false'}
						use:draggable={node.id}
						role="button"
						tabindex="0"
						aria-label={`Select ${node.label}`}
						onclick={() => {
							selectedNodeId = node.id;
						}}
						onkeydown={(event) => {
							if (event.key === 'Enter' || event.key === ' ') {
								event.preventDefault();
								selectedNodeId = node.id;
							}
						}}
						class="cursor-grab outline-none active:cursor-grabbing"
						style="touch-action: none"
					>
						<title>{node.label} — {node.subtitle}</title>
						<rect
							x={item.x - item.width / 2}
							y={item.y - item.height / 2}
							width={item.width}
							height={item.height}
							rx="10"
							fill={selected ? '#1e1b4b' : '#18181b'}
							stroke={selected ? '#c7d2fe' : nodeAccent(node)}
							stroke-width={selected ? 3 : 2}
						/>
						<text
							x={item.x}
							y={item.y - ((item.lines.length - 1) * 17) / 2 + 4}
							text-anchor="middle"
							fill={isMetaNode(node) ? '#d4d4d8' : '#f4f4f5'}
							font-size="13"
							font-weight="600"
							font-family="system-ui, sans-serif"
							pointer-events="none"
						>
							{#each item.lines as line, index (index)}
								<tspan x={item.x} dy={index === 0 ? 0 : 17}>{line}</tspan>
							{/each}
						</text>
					</g>
					{#if selected}
						<!-- Notes badge on the selected node: second click opens the modal. -->
						<g
							class="cursor-pointer"
							role="button"
							tabindex="0"
							aria-label={`Open notes for ${node.label}`}
							onclick={(event) => {
								event.stopPropagation();
								onOpenNotes?.(node.label, node.subtitle);
							}}
							onkeydown={(event) => {
								if (event.key === 'Enter' || event.key === ' ') {
									event.preventDefault();
									event.stopPropagation();
									onOpenNotes?.(node.label, node.subtitle);
								}
							}}
						>
							<title>Open notes</title>
							<circle
								cx={item.x + item.width / 2}
								cy={item.y - item.height / 2}
								r="10"
								fill="#4f46e5"
								stroke="#c7d2fe"
								stroke-width="1.5"
							/>
							<text
								x={item.x + item.width / 2}
								y={item.y - item.height / 2}
								text-anchor="middle"
								dominant-baseline="central"
								fill="#ffffff"
								font-size="11"
								pointer-events="none"
							>
								✎
							</text>
						</g>
					{/if}
				{/each}
			</svg>
		</div>

		{#if selectedNode}
			<aside
				class={isGraphFullscreen
					? 'max-h-[45%] min-h-0 overflow-y-auto overscroll-contain rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 lg:max-h-none lg:w-[380px] lg:shrink-0'
					: 'max-h-[80vh] overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-900/70 p-4'}
			>
				<div class="flex items-start justify-between gap-2">
					<div class="min-w-0">
						<h3 class="text-base font-bold text-indigo-300">{selectedNode.label}</h3>
						{#if selectedNode.subtitle}
							<p class="mt-0.5 text-xs text-zinc-400">{selectedNode.subtitle}</p>
						{/if}
						<p class="mt-1 font-mono text-[10px] break-all text-zinc-500">{selectedNode.id}</p>
					</div>
					<button
						type="button"
						aria-label="Close inspector"
						onclick={() => (selectedNodeId = null)}
						class="rounded p-1 text-zinc-400 hover:bg-zinc-800"
					>
						✕
					</button>
				</div>

				<div class="mt-3 flex flex-wrap gap-1">
					<button
						type="button"
						onclick={() => onOpenNotes?.(selectedNode.label, selectedNode.subtitle)}
						class="rounded-lg border border-indigo-600/50 bg-indigo-950/40 px-2 py-1 text-[10px] font-medium text-indigo-200 hover:border-indigo-500"
					>
						Notes
					</button>
					<button
						type="button"
						onclick={() => focusNode(selectedNode.id)}
						class="rounded-lg border border-zinc-800 px-2 py-1 text-[10px] text-zinc-300 hover:border-indigo-500"
					>
						Center node
					</button>
					<button
						type="button"
						onclick={() => (selectedCluster = selectedNode.cluster)}
						class="rounded-lg border border-zinc-800 px-2 py-1 text-[10px] text-zinc-300 hover:border-indigo-500"
					>
						Cluster only
					</button>
					<button
						type="button"
						disabled={selectedNode.repos.length === 0}
						onclick={() => (selectedRepos = [...selectedNode.repos])}
						class="rounded-lg border border-zinc-800 px-2 py-1 text-[10px] text-zinc-300 hover:border-indigo-500 disabled:opacity-40"
					>
						Repos only
					</button>
					<button
						type="button"
						onclick={clearFilters}
						class="rounded-lg border border-zinc-800 px-2 py-1 text-[10px] text-zinc-300 hover:border-indigo-500"
					>
						Clear filters
					</button>
				</div>

				<dl class="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-[11px]">
					<div>
						<dt class="text-zinc-500">Type</dt>
						<dd class="text-zinc-300">{selectedNode.kind}</dd>
					</div>
					<div>
						<dt class="text-zinc-500">Language</dt>
						<dd class="text-zinc-300">{selectedCatalogNode?.language ?? '—'}</dd>
					</div>
					<div>
						<dt class="text-zinc-500">Family</dt>
						<dd class="text-zinc-300">{selectedNode.family}</dd>
					</div>
					<div>
						<dt class="text-zinc-500">Cluster</dt>
						<dd class="text-zinc-300">{selectedNode.cluster}</dd>
					</div>
					<div class="col-span-2">
						<dt class="text-zinc-500">Source note</dt>
						<dd class="break-words text-zinc-400">{selectedNode.sourceNote || '—'}</dd>
					</div>
					{#if selectedCatalogNode?.essentiallyUndecidable !== undefined}
						<div>
							<dt class="text-zinc-500">Essentially undecidable</dt>
							<dd class="text-zinc-300">
								{selectedCatalogNode?.essentiallyUndecidable ? 'yes' : 'no'}
							</dd>
						</div>
					{/if}
					{#if selectedCatalogNode && selectedCatalogNode.g1Status !== 'not-applicable'}
						<div>
							<dt class="text-zinc-500">G1</dt>
							<dd class="text-zinc-300">{selectedCatalogNode.g1Status}</dd>
						</div>
					{/if}
					{#if selectedCatalogNode && selectedCatalogNode.g2Status !== 'not-applicable'}
						<div>
							<dt class="text-zinc-500">G2</dt>
							<dd class="text-zinc-300">{selectedCatalogNode.g2Status}</dd>
						</div>
					{/if}
					{#if selectedNode.noLeanImplementation}
						<div class="col-span-2">
							<dt class="text-zinc-500">Implementation</dt>
							<dd class="text-amber-300">Literature-only node</dd>
						</div>
					{/if}
				</dl>

				<div class="mt-4">
					<div class="text-[11px] font-semibold text-zinc-400 uppercase">Repositories</div>
					<div class="mt-1 flex flex-wrap gap-1">
						{#each selectedNode.repos as repo (repo)}
							<button
								type="button"
								onclick={() => (selectedRepos = [repo])}
								class="rounded px-2 py-0.5 text-[11px] hover:ring-1 hover:ring-indigo-400"
								style="background: {withAlpha(REPO_COLORS[repo], 0.27)}; color: #e4e4e7"
							>
								{REPO_LABELS[repo]}
							</button>
						{/each}
						{#if selectedNode.repos.length === 0}
							<span class="text-[11px] text-zinc-500">No repository recorded</span>
						{/if}
					</div>
				</div>

				<div class="mt-4">
					<div class="text-[11px] font-semibold text-zinc-400 uppercase">
						Implementations by repository
					</div>
					{#if implementationGroups.length === 0}
						<p class="mt-1 text-[11px] text-zinc-500">No Lean implementation recorded.</p>
					{/if}
					<div class="mt-2 space-y-2">
						{#each implementationGroups as group (group.repo)}
							<div class="rounded-lg border border-zinc-800 p-2">
								<div class="flex items-center justify-between gap-2">
									<span class="text-[11px] font-medium text-zinc-300">
										{REPO_LABELS[group.repo]}
									</span>
									<span class="text-[10px] text-zinc-500">{group.implementations.length}</span>
								</div>
								<div class="mt-1 space-y-1">
									{#each group.implementations as implementation, index (index)}
										<div class="rounded bg-zinc-950 p-1.5">
											<a
												href={buildFileHref(
													treeData.repos[implementation.repo],
													implementation.file,
													implementation.line,
													linkMode
												)}
												onclick={(event) => handleLocalLinkClick(event, linkMode)}
												class="block font-mono text-[10px] break-all text-indigo-300 hover:underline"
											>
												{implementation.file}:{implementation.line}
											</a>
											<div class="mt-0.5 flex flex-wrap gap-1 text-[10px]">
												<span class="rounded bg-zinc-800 px-1 text-zinc-400">
													{implementation.status}
												</span>
												{#if implementation.note}
													<span class="text-zinc-500">{implementation.note}</span>
												{/if}
											</div>
										</div>
									{/each}
								</div>
							</div>
						{/each}
					</div>
				</div>

				<div class="mt-4 space-y-2">
					<details class="rounded-lg border border-zinc-800 p-2">
						<summary class="cursor-pointer text-[11px] font-semibold text-zinc-400">
							Same node type ({relatedByType.length})
						</summary>
						<div class="mt-2 flex max-h-40 flex-wrap gap-1 overflow-y-auto">
							{#each relatedByType as node (node.id)}
								<button
									type="button"
									onclick={() => focusNode(node.id)}
									class="rounded bg-zinc-950 px-2 py-1 text-left text-[10px] text-zinc-300 hover:text-indigo-300"
								>
									<span class="block">{node.label}</span>
									<span class="text-zinc-500">{node.kind}</span>
								</button>
							{/each}
						</div>
					</details>
					<details class="rounded-lg border border-zinc-800 p-2">
						<summary class="cursor-pointer text-[11px] font-semibold text-zinc-400">
							Same repository ({relatedByRepo.length})
						</summary>
						<div class="mt-2 flex max-h-40 flex-wrap gap-1 overflow-y-auto">
							{#each relatedByRepo as node (node.id)}
								<button
									type="button"
									onclick={() => focusNode(node.id)}
									class="rounded bg-zinc-950 px-2 py-1 text-left text-[10px] text-zinc-300 hover:text-indigo-300"
								>
									<span class="block">{node.label}</span>
									<span class="text-zinc-500">
										{node.repos.map((repo) => REPO_LABELS[repo]).join(', ')}
									</span>
								</button>
							{/each}
						</div>
					</details>
				</div>

				<div class="mt-4">
					<div class="text-[11px] font-semibold text-zinc-400 uppercase">
						Relations ({selectedNodeEdges.length})
					</div>
					<div class="mt-2 space-y-2">
						{#each relationGroups as group (group.type)}
							<details open={group.edges.length <= 2} class="rounded-lg border border-zinc-800">
								<summary class="cursor-pointer px-2 py-1.5 text-[11px] font-semibold text-zinc-400">
									{group.type} <span class="font-normal text-zinc-500">({group.edges.length})</span>
								</summary>
								<div class="space-y-1 px-2 pb-2">
									{#each group.edges as edge (edge.id)}
										{@const otherId = edge.from === selectedNode.id ? edge.to : edge.from}
										{@const other = zooData.nodes.find((node) => node.id === otherId)}
										{#if other}
											<div class="rounded border border-zinc-800 bg-zinc-950 p-2 text-xs">
												<div class="flex items-start justify-between gap-2">
													<button
														type="button"
														onclick={() => focusNode(other.id)}
														class="flex min-w-0 items-center gap-1 text-left hover:text-indigo-400"
													>
														<span class="text-zinc-500">
															{edge.from === selectedNode.id ? '→' : '←'}
														</span>
														<span class="truncate text-zinc-200">{other.label}</span>
													</button>
													<span class="shrink-0 rounded bg-zinc-800 px-1 text-[10px] text-zinc-400">
														{edge.status}
													</span>
												</div>
												<p class="mt-1 text-[11px] leading-relaxed text-zinc-400">{edge.note}</p>
												<div class="mt-1 flex flex-wrap gap-1">
													{#if edge.strictStatus}
														<span class="rounded bg-purple-950 px-1 text-[10px] text-purple-300">
															strict: {edge.strictStatus === 'literature-only'
																? 'literature'
																: edge.strictStatus}
														</span>
													{/if}
													{#if edge.type === 'ssub'}
														<span class="rounded bg-indigo-950 px-1 text-[10px] text-indigo-300">
															strict inclusion
														</span>
													{/if}
												</div>
												{#if edge.evidence.length > 0}
													<div class="mt-1 space-y-0.5">
														{#each edge.evidence as evidence, index (index)}
															{@const evidenceRepo = treeData.repos[evidence.repo]}
															<a
																href={buildFileHref(
																	evidenceRepo,
																	evidence.file,
																	evidence.line,
																	linkMode
																)}
																onclick={(event) => handleLocalLinkClick(event, linkMode)}
																class="block font-mono text-[10px] break-all text-zinc-500 hover:text-indigo-400 hover:underline"
															>
																{evidence.repo}/{evidence.file}:{evidence.line}{evidence.definitionOnly
																	? ' · definition only'
																	: ''}
															</a>
														{/each}
													</div>
												{/if}
												{#if edge.reference}
													<div class="mt-1 text-[10px] text-amber-500/70">{edge.reference}</div>
												{/if}
												{#if edge.strictCitation}
													<div class="mt-1 text-[10px] text-purple-400/80">
														strict: {edge.strictCitation.author}, {edge.strictCitation.work} ({edge
															.strictCitation.year})
													</div>
												{/if}
											</div>
										{/if}
									{/each}
								</div>
							</details>
						{/each}
					</div>
				</div>
			</aside>
		{/if}
	</div>
</div>
