<script lang="ts">
	import { format } from 'date-fns';
	import {
		Layers,
		FolderTree,
		GitBranch,
		Network,
		Code2,
		ExternalLink,
		RefreshCw
	} from '@lucide/svelte';
	import type { PageProps } from './$types';
	import { schemaModule } from '#lib/utils/schemas';
	import { validateAllCrossFile } from '#lib/utils/cross-validation';
	import type { LinkMode, LogicFamilyInfo, RepoId } from '#lib/data/types';
	import { REPO_ORDER } from '#lib/utils/links';
	import LogicMatrixTable from '#lib/components/LogicMatrixTable.svelte';
	import LogicDetailDrawer from '#lib/components/LogicDetailDrawer.svelte';
	import LogicNotesModal from '#lib/components/LogicNotesModal.svelte';
	import RepoTreeExplorer from '#lib/components/RepoTreeExplorer.svelte';
	import LogicZooGraphVis from '#lib/components/LogicZooGraphVis.svelte';

	let { data }: PageProps = $props();

	// Runtime validation of SQLite-backed payloads using arktype. Invalid grammar
	// references remain visible as warnings in the detail drawer.
	const payload = $derived.by(() => {
		const treeData = schemaModule.ScannedProjectsPayload.assert(data.treeData);
		const infoData = schemaModule.LogicInfoPayload.assert(data.infoData);
		const zooData = schemaModule.LogicZooPayload.assert(data.zooData);
		validateAllCrossFile(treeData, infoData, zooData, true);
		return { treeData, infoData, zooData, catalog: data.catalog };
	});
	const treeData = $derived(payload.treeData);
	const infoData = $derived(payload.infoData);
	const zooData = $derived(payload.zooData);
	const catalog = $derived(payload.catalog);

	// Catalog statistics derived from the zoo graph (which is catalog-driven)
	const catalogStats = $derived({
		totalNodes: zooData.nodes.length,
		activeEdges: zooData.edges.length,
		verifiedEdges: zooData.edges.filter((e) => e.status === 'lean-verified').length,
		knownEdges: zooData.edges.filter((e) => e.status === 'literature-only').length,
		unverifiedEdges: zooData.edges.filter((e) => e.status === 'unverified').length
	});

	let activeTab = $state<'matrix' | 'differences' | 'tree' | 'zoo'>('matrix');
	let linkMode = $state<LinkMode>('github');
	// The published static build has no dev server — GitHub links only.
	const published = !import.meta.env.DEV;
	let selectedLogic = $state<LogicFamilyInfo | null>(null);
	let selectedRepo = $state<RepoId | undefined>(undefined);
	let notesTarget = $state<{
		label: string;
		title: string;
		subtitle?: string;
		logic: LogicFamilyInfo | null;
		focusRepo?: RepoId;
	} | null>(null);

	const totalLogicFiles = $derived(
		REPO_ORDER.reduce((sum, id) => sum + (treeData.repos[id]?.logicFileCount ?? 0), 0)
	);
	const totalLeanFiles = $derived(
		REPO_ORDER.reduce((sum, id) => sum + (treeData.repos[id]?.totalLeanFiles ?? 0), 0)
	);
	const overlappingLogics = $derived(
		infoData.logics.filter((l) => REPO_ORDER.filter((r) => l.repos[r]?.present).length > 1)
	);

	function openLogic(logic: LogicFamilyInfo, focusRepo?: RepoId) {
		selectedLogic = logic;
		selectedRepo = focusRepo;
	}

	// Clicking a logic opens its markdown notes (data/logics-rules); the
	// cross-repository drawer stays reachable from the notes modal.
	function openNotes(logic: LogicFamilyInfo, focusRepo?: RepoId) {
		notesTarget = {
			label: logic.shortName,
			title: logic.shortName,
			subtitle: logic.fullName,
			logic,
			focusRepo
		};
	}

	function openGraphNotes(label: string, subtitle?: string) {
		notesTarget = { label, title: label, subtitle, logic: null };
	}

	function openDetailsFromNotes() {
		if (!notesTarget?.logic) return;
		selectedLogic = notesTarget.logic;
		selectedRepo = notesTarget.focusRepo;
		notesTarget = null;
	}
</script>

<div class="min-h-screen bg-zinc-950 text-zinc-100">
	<header class="border-b border-zinc-800 bg-zinc-900/50">
		<div class="w-full px-4 py-5 sm:px-6">
			<div class="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h1 class="text-xl font-bold tracking-tight text-zinc-100 sm:text-2xl">
						Lean 4 Logic Formalizations Matrix
					</h1>
					<p class="mt-1 text-sm text-zinc-400">
						Cross-repository comparison of implemented logics, core grammars/datastructures, and
						architectural differences across 8 repository snapshots ({totalLogicFiles} logic files out
						of
						{totalLeanFiles.toLocaleString()} total).
					</p>
					<p class="mt-1 text-xs text-zinc-500">
						Catalog: {catalogStats.totalNodes} nodes · {catalogStats.verifiedEdges} verified ·
						{catalogStats.knownEdges} known · {catalogStats.activeEdges} total relations
					</p>
				</div>

				<!-- Link Target Mode (dev server only: the published static site
					always uses GitHub links) -->
				{#if !published}
					<div
						class="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 p-1 text-xs"
					>
						<span class="px-2 text-zinc-500">Links open:</span>
						<button
							type="button"
							onclick={() => (linkMode = 'github')}
							class="inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition-colors {linkMode ===
							'github'
								? 'bg-indigo-600 text-white'
								: 'text-zinc-400 hover:text-zinc-200'}"
						>
							<ExternalLink class="h-3 w-3" />
							GitHub #L
						</button>
						<button
							type="button"
							onclick={() => (linkMode = 'antigravity')}
							class="inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition-colors {linkMode ===
							'antigravity'
								? 'bg-indigo-600 text-white'
								: 'text-zinc-400 hover:text-zinc-200'}"
						>
							<Code2 class="h-3 w-3" />
							Antigravity IDE local
						</button>
					</div>
				{/if}
			</div>

			<!-- Repo Sync Pills & Tabs -->
			<div class="mt-4 flex flex-wrap items-center justify-between gap-3">
				<div class="flex flex-wrap items-center gap-1.5">
					<button
						type="button"
						onclick={() => (activeTab = 'matrix')}
						class="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors {activeTab ===
						'matrix'
							? 'bg-zinc-800 text-zinc-100'
							: 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'}"
					>
						<Layers class="h-3.5 w-3.5" />
						Comparison Matrix ({infoData.logics.length})
					</button>
					<button
						type="button"
						onclick={() => (activeTab = 'differences')}
						class="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors {activeTab ===
						'differences'
							? 'bg-zinc-800 text-zinc-100'
							: 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'}"
					>
						<GitBranch class="h-3.5 w-3.5" />
						Overlapping Logic Differences ({overlappingLogics.length})
					</button>
					<button
						type="button"
						onclick={() => (activeTab = 'tree')}
						class="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors {activeTab ===
						'tree'
							? 'bg-zinc-800 text-zinc-100'
							: 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'}"
					>
						<FolderTree class="h-3.5 w-3.5" />
						Scanned Tree Explorer
					</button>
					<button
						type="button"
						onclick={() => (activeTab = 'zoo')}
						class="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors {activeTab ===
						'zoo'
							? 'bg-zinc-800 text-zinc-100'
							: 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'}"
					>
						<Network class="h-3.5 w-3.5" />
						Logic Zoo Graph ({zooData.nodes.length})
					</button>
				</div>

				<div class="flex items-center gap-2 text-[11px] text-zinc-500">
					<RefreshCw class="h-3 w-3" />
					<span>Sync via</span>
					<code class="rounded bg-zinc-900 px-1.5 py-0.5 text-zinc-300"> just catalogue </code>
					<span>· {format(new Date(treeData.generatedAt), 'yyyy-MM-dd')}</span>
				</div>
			</div>
		</div>
	</header>

	<main class="w-full px-4 py-6 sm:px-6">
		{#if activeTab === 'matrix'}
			<LogicMatrixTable
				logics={infoData.logics}
				categories={infoData.categories}
				{treeData}
				{linkMode}
				onSelectLogic={openNotes}
			/>
		{:else if activeTab === 'differences'}
			<div class="grid gap-4 md:grid-cols-2">
				{#each overlappingLogics as logic (logic.id)}
					<div class="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
						<div class="flex items-start justify-between gap-2">
							<div>
								<h2 class="text-base font-bold text-indigo-300">{logic.shortName}</h2>
								<p class="text-xs text-zinc-400">{logic.fullName}</p>
							</div>
							<button
								type="button"
								onclick={() => openLogic(logic)}
								class="rounded-md border border-zinc-700 px-2 py-1 text-xs text-zinc-300 hover:bg-zinc-800"
							>
								Inspect grammars
							</button>
						</div>
						<p class="mt-3 text-sm leading-relaxed text-zinc-200">{logic.differences}</p>
						<div class="mt-3 flex flex-wrap gap-1.5">
							{#each REPO_ORDER as r (r)}
								{#if logic.repos[r]?.present}
									<span
										class="rounded border border-emerald-700/40 bg-emerald-950/40 px-2 py-0.5 text-[11px] text-emerald-300"
									>
										{r} ({logic.repos[r].grammars.length} links)
									</span>
								{/if}
							{/each}
						</div>
					</div>
				{/each}
			</div>
		{:else if activeTab === 'tree'}
			<RepoTreeExplorer {treeData} {infoData} {linkMode} />
		{:else}
			<LogicZooGraphVis {zooData} {treeData} {linkMode} {catalog} onOpenNotes={openGraphNotes} />
		{/if}
	</main>

	{#if notesTarget}
		<LogicNotesModal
			label={notesTarget.label}
			title={notesTarget.title}
			subtitle={notesTarget.subtitle}
			onClose={() => (notesTarget = null)}
			onOpenDetails={notesTarget.logic ? openDetailsFromNotes : undefined}
		/>
	{/if}

	<LogicDetailDrawer
		logic={selectedLogic}
		focusRepo={selectedRepo}
		{treeData}
		{linkMode}
		onClose={() => {
			selectedLogic = null;
			selectedRepo = undefined;
		}}
	/>
</div>
