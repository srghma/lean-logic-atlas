<script lang="ts">
	import { SvelteSet } from 'svelte/reactivity';
	import type { PageProps } from './$types';
	import { GROUP_BY_ID, GROUPS, type GroupId } from './groups';
	import { buildArrowLayout, buildTreeRows, collectDirPaths } from './tree';
	import TreeHeader from './TreeHeader.svelte';
	import InspectorBar from './InspectorBar.svelte';
	import TreeView from './TreeView.svelte';
	import ArrowCanvas from './ArrowCanvas.svelte';
	import ArchitectureTracks from './ArchitectureTracks.svelte';
	import LayerGuide from './LayerGuide.svelte';

	const ROW_H = 30;
	const ALL_GROUP_IDS = GROUPS.map((g) => g.id);

	let { data }: PageProps = $props();

	let search = $state('');
	let selectedId = $state<string | null>(null);
	let hoveredId = $state<string | null>(null);
	let direction = $state<'both' | 'out' | 'in'>('both');
	let showAllArrows = $state(false);
	let enabledGroups = new SvelteSet<GroupId>(ALL_GROUP_IDS);
	let collapsedDirs = new SvelteSet<string>(['FirstOrder', 'ProvabilityLogic']);

	const activeId = $derived(hoveredId ?? selectedId);
	const nodeById = $derived(new Map(data.snapshot.nodes.map((n) => [n.id, n])));

	const visibleNodes = $derived.by(() => {
		const q = search.trim().toLowerCase();
		return data.snapshot.nodes.filter((n) => {
			if (!enabledGroups.has(n.group)) return false;
			if (!q) return true;
			return (
				n.id.toLowerCase().includes(q) ||
				n.summary.toLowerCase().includes(q) ||
				n.eli5.toLowerCase().includes(q) ||
				n.externalImports.some((e) => e.toLowerCase().includes(q)) ||
				GROUP_BY_ID[n.group].label.toLowerCase().includes(q)
			);
		});
	});

	const visibleIds = $derived(new Set(visibleNodes.map((n) => n.id)));
	const visibleEdges = $derived(
		data.snapshot.edges.filter((e) => visibleIds.has(e.from) && visibleIds.has(e.to))
	);

	const effectiveCollapsed = $derived(
		search.trim() || enabledGroups.size === 1 ? new SvelteSet<string>() : collapsedDirs
	);

	const rows = $derived(buildTreeRows(visibleNodes, effectiveCollapsed));
	const arrowLayout = $derived(buildArrowLayout(rows, visibleEdges));
	const activeNode = $derived(activeId ? (nodeById.get(activeId) ?? null) : null);

	const relatedIds = $derived.by(() => {
		const ids = new SvelteSet<string>();
		if (!activeId) return ids;
		ids.add(activeId);
		const n = nodeById.get(activeId);
		if (!n) return ids;
		if (direction === 'both' || direction === 'out') {
			for (const t of n.imports) ids.add(t);
		}
		if (direction === 'both' || direction === 'in') {
			for (const s of n.importedBy) ids.add(s);
		}
		return ids;
	});

	const toggleDir = (path: string) => {
		if (collapsedDirs.has(path)) collapsedDirs.delete(path);
		else collapsedDirs.add(path);
	};

	const collapseAll = () => {
		collapsedDirs.clear();
		for (const p of collectDirPaths(data.snapshot.nodes)) collapsedDirs.add(p);
	};

	const expandAll = () => {
		collapsedDirs.clear();
	};

	const toggleGroup = (id: GroupId) => {
		if (enabledGroups.has(id)) enabledGroups.delete(id);
		else enabledGroups.add(id);
	};

	const resetGroups = () => {
		enabledGroups.clear();
		for (const id of ALL_GROUP_IDS) enabledGroups.add(id);
	};

	const focusOnlyGroup = (id: GroupId) => {
		if (enabledGroups.size === 1 && enabledGroups.has(id)) {
			resetGroups();
		} else {
			enabledGroups.clear();
			enabledGroups.add(id);
		}
	};
</script>

<svelte:head>
	<title>Foundation · Full Import Tree</title>
</svelte:head>

<div class="min-h-screen bg-slate-950 text-slate-100">
	<TreeHeader
		visibleCount={visibleNodes.length}
		totalCount={data.snapshot.nodes.length}
		edgeCount={visibleEdges.length}
		{search}
		{direction}
		{showAllArrows}
		{selectedId}
		{enabledGroups}
		onSearch={(v: string) => {
			search = v;
		}}
		onDirection={(m: 'both' | 'out' | 'in') => {
			direction = m;
		}}
		onToggleArrows={() => (showAllArrows = !showAllArrows)}
		onExpandAll={expandAll}
		onCollapseAll={collapseAll}
		onClearSelection={() => (selectedId = null)}
		onToggleGroup={toggleGroup}
		onResetGroups={resetGroups}
	/>

	<InspectorBar node={activeNode} />

	<main class="mx-auto max-w-[1600px] space-y-6 px-6 py-4">
		<div class="overflow-x-auto">
			<div class="inline-flex min-w-full rounded-lg border border-slate-800 bg-slate-900/40">
				<TreeView
					{rows}
					rowHeight={ROW_H}
					{activeId}
					{selectedId}
					{relatedIds}
					onToggleDir={toggleDir}
					onSelectFile={(id: string) => {
						selectedId = selectedId === id ? null : id;
					}}
					onHoverFile={(id: string | null) => {
						hoveredId = id;
					}}
				/>

				<ArrowCanvas
					arrows={arrowLayout.arrows}
					laneCount={arrowLayout.laneCount}
					rowCount={rows.length}
					rowHeight={ROW_H}
					{activeId}
					{direction}
					showIdle={showAllArrows}
				/>
			</div>
		</div>

		<ArchitectureTracks />
		<LayerGuide {enabledGroups} onFocusOnly={focusOnlyGroup} />
	</main>
</div>
