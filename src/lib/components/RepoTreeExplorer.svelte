<script lang="ts">
	import { Folder, FileCode, ExternalLink, CheckCircle2 } from '@lucide/svelte';
	import { SvelteMap } from 'svelte/reactivity';
	import type {
		DirNode,
		LinkMode,
		LogicInfoPayload,
		RepoId,
		ScannedProjectsPayload
	} from '#lib/data/types';
	import { REPO_ORDER, REPO_LABELS, buildFileHref, handleLocalLinkClick } from '#lib/utils/links';

	interface Props {
		treeData: ScannedProjectsPayload;
		infoData: LogicInfoPayload;
		linkMode: LinkMode;
	}

	let { treeData, infoData, linkMode }: Props = $props();
	let activeRepo = $state<RepoId>('cslib');
	let filter = $state('');

	const mappedFilesByRepo = $derived.by(() => {
		const map = new SvelteMap<RepoId, Set<string>>();
		for (const id of REPO_ORDER) map.set(id, new Set());
		for (const logic of infoData.logics) {
			for (const id of REPO_ORDER) {
				const cell = logic.repos[id];
				if (!cell) continue;
				for (const g of cell.grammars) map.get(id)?.add(g.file);
			}
		}
		return map;
	});

	const currentRepo = $derived(treeData.repos[activeRepo]);
	const currentMapped = $derived(mappedFilesByRepo.get(activeRepo) ?? new Set<string>());

	function matchesFilter(node: DirNode, q: string): boolean {
		if (!q) return true;
		if (node.relPath.toLowerCase().includes(q)) return true;
		if (
			node.files.some(
				(f) =>
					f.relPath.toLowerCase().includes(q) ||
					f.decls.some((d) => d.name.toLowerCase().includes(q))
			)
		) {
			return true;
		}
		return node.dirs.some((d) => matchesFilter(d, q));
	}
</script>

{#snippet dirTree(node: DirNode, depth: number)}
	{#if matchesFilter(node, filter.trim().toLowerCase())}
		<div class="space-y-1" style="padding-left: {depth * 14}px">
			<div class="flex items-center gap-2 py-1 text-xs font-semibold text-zinc-200">
				<Folder class="h-3.5 w-3.5 text-amber-400" />
				<span class="font-mono">{node.relPath}</span>
				<span class="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-normal text-zinc-400">
					{node.fileCount} files
				</span>
			</div>

			{#each node.files as file (file.relPath)}
				{@const isMapped = currentMapped.has(file.relPath)}
				<div class="ml-4 rounded-lg border border-zinc-800/80 bg-zinc-950/70 px-3 py-2">
					<div class="flex flex-wrap items-center justify-between gap-2">
						<a
							href={buildFileHref(currentRepo, file.relPath, file.decls[0]?.line ?? 1, linkMode)}
							onclick={(event) => handleLocalLinkClick(event, linkMode)}
							target={linkMode === 'github' ? '_blank' : undefined}
							rel={linkMode === 'github' ? 'external noreferrer' : 'external'}
							class="inline-flex items-center gap-1.5 font-mono text-xs text-indigo-300 hover:text-indigo-200"
						>
							<FileCode class="h-3.5 w-3.5" />
							{file.relPath}
							<ExternalLink class="h-3 w-3" />
						</a>
						<div class="flex items-center gap-2 text-[10px]">
							{#if isMapped}
								<span
									class="inline-flex items-center gap-1 rounded bg-emerald-950/60 px-1.5 py-0.5 text-emerald-300"
								>
									<CheckCircle2 class="h-2.5 w-2.5" />
									linked in matrix
								</span>
							{/if}
							<span class="text-zinc-500">{file.lineCount} lines</span>
						</div>
					</div>
					{#if file.decls.length > 0}
						<div class="mt-1.5 flex flex-wrap gap-1.5">
							{#each file.decls.slice(0, 8) as d (`${d.line}:${d.name}`)}
								<a
									href={buildFileHref(currentRepo, file.relPath, d.line, linkMode)}
									onclick={(event) => handleLocalLinkClick(event, linkMode)}
									target={linkMode === 'github' ? '_blank' : undefined}
									rel={linkMode === 'github' ? 'external noreferrer' : 'external'}
									class="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300 hover:border-indigo-500/60 hover:text-indigo-200"
								>
									{d.kind}
									{d.name} @ L{d.line}
								</a>
							{/each}
						</div>
					{/if}
				</div>
			{/each}

			{#each node.dirs as child (child.relPath)}
				{@render dirTree(child, depth + 1)}
			{/each}
		</div>
	{/if}
{/snippet}

<div class="space-y-4">
	<div class="flex flex-wrap items-center gap-2">
		{#each REPO_ORDER as repoId (repoId)}
			{@const repo = treeData.repos[repoId]}
			<button
				type="button"
				onclick={() => (activeRepo = repoId)}
				class="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors {activeRepo ===
				repoId
					? 'border-indigo-500 bg-indigo-950/50 text-indigo-200'
					: 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200'}"
			>
				{REPO_LABELS[repoId]}
				{#if repo}
					<span class="ml-1 text-[10px] opacity-75">({repo.logicFileCount})</span>
				{/if}
			</button>
		{/each}

		<input
			type="search"
			bind:value={filter}
			placeholder="Filter scanned paths or Lean declarations..."
			class="ml-auto min-w-[240px] rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs text-zinc-100 placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
		/>
	</div>

	{#if currentRepo}
		<div class="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
			<div
				class="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3 text-xs text-zinc-400"
			>
				<div>
					<strong class="text-zinc-100">{currentRepo.id}</strong> ·
					<span class="font-mono">{currentRepo.branch}@{currentRepo.commit}</span> ·
					{currentRepo.logicFileCount} logic files / {currentRepo.totalLeanFiles} total `.lean` files
				</div>
				<span class="font-mono text-[11px] text-zinc-500">{currentRepo.remoteUrl}</span>
			</div>

			<div class="space-y-4">
				{#each currentRepo.logicRoots as rootNode (rootNode.relPath + rootNode.name)}
					{@render dirTree(rootNode, 0)}
				{/each}
			</div>
		</div>
	{/if}
</div>
