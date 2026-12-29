<script lang="ts">
	import {
		ExternalLink,
		Info,
		X,
		AlertTriangle,
		Archive,
		BookOpen,
		CheckCircle2,
		Clock,
		FileCode
	} from '@lucide/svelte';
	import type {
		CategoryMeta,
		LinkMode,
		LogicFamilyInfo,
		RepoId,
		RepoLogicCell,
		ScannedProjectsPayload
	} from '#lib/data/types';
	import {
		handleLocalLinkClick,
		REPO_LABELS,
		REPO_ORDER,
		buildFileHref,
		buildGrammarHref
	} from '#lib/utils/links';
	import { createFuzzySearch, applyFilters, when } from '#lib/utils/search';

	interface Props {
		logics: LogicFamilyInfo[];
		categories: CategoryMeta[];
		treeData: ScannedProjectsPayload;
		linkMode: LinkMode;
		onSelectLogic: (logic: LogicFamilyInfo, focusRepo?: RepoId) => void;
	}

	let { logics, categories, treeData, linkMode, onSelectLogic }: Props = $props();

	let search = $state('');
	let selectedCategory = $state<string>('all');
	let onlyOverlapping = $state(false);
	let hiddenRepos = $state<RepoId[]>([]);
	let hideDescription = $state(false);

	const visibleRepos = $derived(REPO_ORDER.filter((id) => !hiddenRepos.includes(id)));

	function toggleRepoColumn(id: RepoId) {
		if (hiddenRepos.includes(id)) {
			hiddenRepos = hiddenRepos.filter((r) => r !== id);
		} else {
			hiddenRepos = [...hiddenRepos, id];
		}
	}

	function showAllColumns() {
		hiddenRepos = [];
		hideDescription = false;
	}

	const categoryMap = $derived(new Map(categories.map((cat) => [cat.id, cat.label])));

	// Build flattened search index for fuzzy search
	const searchIndex = $derived(
		logics.map((logic) => ({
			id: logic.id,
			shortName: logic.shortName,
			fullName: logic.fullName,
			description: logic.description,
			differences: logic.differences,
			repoText: REPO_ORDER.flatMap((r) => {
				const cell = logic.repos[r];
				if (!cell) return [];
				return [
					cell.note ?? '',
					...cell.files.map((f) => f.relPath),
					...cell.grammars.flatMap((g) => [g.label, g.symbol, g.file, g.gist])
				];
			}).join(' ')
		}))
	);

	const fuzzySearch = $derived(
		createFuzzySearch({
			items: searchIndex,
			keys: [
				{ name: 'shortName', weight: 3 },
				{ name: 'fullName', weight: 2 },
				{ name: 'description', weight: 1 },
				{ name: 'differences', weight: 1 },
				{ name: 'repoText', weight: 1 }
			],
			threshold: 0.3
		})
	);

	const filteredLogics = $derived.by(() => {
		const matchedIds = fuzzySearch.searchIds(search);
		const candidates = logics.filter((l) => matchedIds.has(l.id));

		return applyFilters(
			candidates,
			when(selectedCategory !== 'all', (l: LogicFamilyInfo) => l.family === selectedCategory),
			when(onlyOverlapping, (l: LogicFamilyInfo) => {
				const count = REPO_ORDER.filter((r) => l.repos[r]?.present).length;
				return count >= 2;
			})
		);
	});

	function countPresent(logic: LogicFamilyInfo): number {
		return REPO_ORDER.filter((r) => logic.repos[r]?.present).length;
	}

	function statusBadgeClass(cell: RepoLogicCell): string {
		switch (cell.status) {
			case 'partial':
			case 'unverified':
				return 'border-amber-700/60 bg-amber-950/50 text-amber-300';
			case 'todo':
				return 'border-orange-700/60 bg-orange-950/50 text-orange-300';
			case 'removed':
				return 'border-rose-700/60 bg-rose-950/50 text-rose-300';
			case 'pedagogical':
				return 'border-sky-700/60 bg-sky-950/50 text-sky-300';
			default:
				return 'border-emerald-700/50 bg-emerald-950/40 text-emerald-300';
		}
	}
</script>

<div class="space-y-4">
	<!-- Controls -->
	<div
		class="flex flex-wrap items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/70 p-3"
	>
		<input
			type="search"
			bind:value={search}
			placeholder="Filter by logic, grammar symbol (e.g. CLL.Proposition, LK.Derivation), file path..."
			class="min-w-[260px] flex-1 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
		/>

		<select
			bind:value={selectedCategory}
			class="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-sm text-zinc-200 focus:border-indigo-500 focus:outline-none"
		>
			<option value="all">All families ({logics.length})</option>
			{#each categories as cat (cat.id)}
				<option value={cat.id}>{cat.label}</option>
			{/each}
		</select>

		<label class="flex cursor-pointer items-center gap-2 text-xs text-zinc-300 select-none">
			<input
				type="checkbox"
				bind:checked={onlyOverlapping}
				class="rounded border-zinc-700 bg-zinc-950 text-indigo-500 focus:ring-indigo-500"
			/>
			Overlapping (2+ repos)
		</label>

		<span class="ml-auto text-xs text-zinc-400">
			Showing <strong class="text-zinc-200">{filteredLogics.length}</strong> / {logics.length} logics
		</span>
	</div>

	<!-- Column visibility toggles -->
	<div
		class="flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-800/80 bg-zinc-900/50 px-3 py-2 text-xs"
	>
		<span class="mr-1 text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
			Columns:
		</span>
		{#each REPO_ORDER as repoId (repoId)}
			{@const hidden = hiddenRepos.includes(repoId)}
			<button
				type="button"
				onclick={() => toggleRepoColumn(repoId)}
				class="rounded-md border px-2 py-0.5 text-[11px] transition-colors {hidden
					? 'border-zinc-800 bg-zinc-950 text-zinc-500 line-through hover:border-zinc-700 hover:text-zinc-300'
					: 'border-indigo-500/40 bg-indigo-950/40 text-indigo-200 hover:bg-indigo-950/60'}"
			>
				{REPO_LABELS[repoId]}
			</button>
		{/each}
		<button
			type="button"
			onclick={() => (hideDescription = !hideDescription)}
			class="rounded-md border px-2 py-0.5 text-[11px] transition-colors {hideDescription
				? 'border-zinc-800 bg-zinc-950 text-zinc-500 line-through hover:border-zinc-700 hover:text-zinc-300'
				: 'border-indigo-500/40 bg-indigo-950/40 text-indigo-200 hover:bg-indigo-950/60'}"
		>
			Description
		</button>
		{#if hiddenRepos.length > 0 || hideDescription}
			<button
				type="button"
				onclick={showAllColumns}
				class="ml-auto text-[11px] text-indigo-400 hover:text-indigo-300"
			>
				Show all
			</button>
		{/if}
	</div>

	<!-- Matrix Table: viewport-height scroll container so the horizontal
	     scrollbar stays visible at the bottom of the viewport instead of
	     sitting at the bottom of the full 193-row table. -->
	<div
		class="max-h-[calc(100vh-12rem)] overflow-auto rounded-xl border border-zinc-800 bg-zinc-900/40 shadow-xl"
	>
		<table class="w-full min-w-[1280px] border-collapse text-left text-xs">
			<thead
				class="sticky top-0 z-10 bg-zinc-900/95 text-[11px] tracking-wider text-zinc-400 uppercase backdrop-blur"
			>
				<tr class="border-b border-zinc-800">
					<th class="px-3 py-3 font-semibold">Logic Short</th>
					<th class="px-3 py-3 font-semibold">Full Name</th>
					{#each visibleRepos as repoId (repoId)}
						{@const repo = treeData.repos[repoId]}
						<th class="px-3 py-3 font-semibold">
							<div class="flex flex-col gap-0.5">
								<span class="text-zinc-100">{REPO_LABELS[repoId]}</span>
								{#if repo}
									<span class="font-mono text-[10px] font-normal text-zinc-500 lowercase">
										{repo.branch}@{repo.commit.slice(0, 7)} ({repo.logicFileCount}f)
									</span>
								{/if}
							</div>
						</th>
					{/each}
					{#if !hideDescription}
						<th class="min-w-[240px] px-3 py-3 font-semibold">Description</th>
					{/if}
				</tr>
			</thead>
			<tbody class="divide-y divide-zinc-800/80">
				{#each filteredLogics as logic (logic.id)}
					{@const overlapCount = countPresent(logic)}
					<tr class="align-top transition-colors hover:bg-zinc-900/70">
						<!-- Short Name -->
						<td class="px-3 py-3">
							<button
								type="button"
								onclick={() => onSelectLogic(logic)}
								class="group flex flex-col items-start gap-1 text-left"
							>
								<span
									class="inline-flex items-center gap-1.5 font-semibold text-indigo-300 group-hover:text-indigo-200"
								>
									{logic.shortName}
									<Info class="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" />
								</span>
								<span class="rounded bg-zinc-800/80 px-1.5 py-0.5 text-[10px] text-zinc-400">
									{categoryMap.get(logic.family) ?? logic.family}
								</span>
								{#if overlapCount > 1}
									<span
										class="rounded border border-violet-700/40 bg-violet-950/40 px-1.5 py-0.5 text-[10px] text-violet-300"
									>
										{overlapCount} repos
									</span>
								{/if}
							</button>
						</td>

						<!-- Full Name -->
						<td class="px-3 py-3 font-medium text-zinc-200">
							{logic.fullName}
						</td>

						<!-- 6 Repo Columns -->
						{#each visibleRepos as repoId (repoId)}
							{@const cell = logic.repos[repoId]}
							{@const repo = treeData.repos[repoId]}
							<td class="max-w-[230px] px-2.5 py-3">
								{#if cell?.present}
									<div class="flex flex-col gap-1.5">
										<div class="flex flex-wrap items-center gap-1">
											<span
												class="inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-medium {statusBadgeClass(
													cell
												)}"
											>
												{#if cell.status === 'pedagogical'}
													<BookOpen class="h-2.5 w-2.5" />
												{:else if cell.status === 'partial' || cell.status === 'unverified'}
													<AlertTriangle class="h-2.5 w-2.5" />
												{:else if cell.status === 'todo'}
													<Clock class="h-2.5 w-2.5" />
												{:else if cell.status === 'removed'}
													<Archive class="h-2.5 w-2.5" />
												{:else}
													<CheckCircle2 class="h-2.5 w-2.5" />
												{/if}
												{cell.status ?? 'present'}
											</span>
											<button
												type="button"
												onclick={() => onSelectLogic(logic, repoId)}
												class="rounded px-1 py-0.5 text-[10px] text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
												title="Inspect directory & declarations"
											>
												details
											</button>
										</div>

										<!-- Grammar / Core Datastructure Links -->
										<div class="flex flex-col gap-1">
											{#each cell.grammars as grammar (grammar.file + ':' + grammar.line + ':' + grammar.symbol)}
												{@const href = buildGrammarHref(repo, grammar, linkMode)}
												<a
													{href}
													onclick={(event) => handleLocalLinkClick(event, linkMode)}
													target={linkMode === 'github' ? '_blank' : undefined}
													rel={linkMode === 'github' ? 'external noreferrer' : 'external'}
													title={`${grammar.kind} ${grammar.symbol} — ${grammar.gist} (${grammar.file}:${grammar.line})`}
													class="group flex items-start justify-between gap-1.5 rounded-md border border-zinc-800 bg-zinc-950/80 px-2 py-1 text-[11px] text-zinc-200 transition-colors hover:border-indigo-500/60 hover:bg-indigo-950/30"
												>
													<div class="min-w-0 flex-1">
														<div
															class="flex items-center gap-1 font-medium text-indigo-300 group-hover:text-indigo-200"
														>
															<span class="truncate">{grammar.label}</span>
															{#if grammar.status === 'todo'}
																<Clock class="h-3 w-3 shrink-0 text-amber-400" />
															{/if}
														</div>
														<div class="truncate font-mono text-[10px] text-zinc-400">
															{grammar.kind}
															{grammar.symbol} · L{grammar.line}
														</div>
													</div>
													<ExternalLink
														class="mt-0.5 h-3 w-3 shrink-0 text-zinc-500 group-hover:text-indigo-300"
													/>
												</a>
											{/each}
										</div>

										<!-- Implementation file links -->
										{#if cell.files.length > 0}
											<div class="flex flex-col gap-1">
												{#each cell.files as f (f.relPath)}
													{@const href = buildFileHref(
														repo,
														f.relPath,
														f.decls[0]?.line ?? 1,
														linkMode
													)}
													<a
														{href}
														onclick={(event) => handleLocalLinkClick(event, linkMode)}
														target={linkMode === 'github' ? '_blank' : undefined}
														rel={linkMode === 'github' ? 'external noreferrer' : 'external'}
														title={`${f.relPath} — ${f.lineCount} lines, ${f.decls.length} declarations`}
														class="group flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-950/80 px-2 py-1 text-[11px] text-zinc-200 transition-colors hover:border-indigo-500/60 hover:bg-indigo-950/30"
													>
														<FileCode
															class="h-3 w-3 shrink-0 text-zinc-500 group-hover:text-indigo-300"
														/>
														<span class="truncate font-mono text-[10px]">
															{f.relPath.split('/').pop()}
														</span>
														<span class="shrink-0 text-[10px] text-zinc-500">
															L{f.decls[0]?.line ?? 1}
														</span>
														<ExternalLink
															class="ml-auto h-3 w-3 shrink-0 text-zinc-500 group-hover:text-indigo-300"
														/>
													</a>
												{/each}
											</div>
										{/if}

										{#if cell.note}
											<p class="text-[10px] leading-snug text-zinc-400">{cell.note}</p>
										{/if}
									</div>
								{:else if cell?.status === 'removed'}
									<div class="flex flex-col gap-1">
										<span
											class="inline-flex w-fit items-center gap-1 rounded border border-rose-800/50 bg-rose-950/40 px-1.5 py-0.5 text-[10px] text-rose-300"
											title={cell.note}
										>
											<Archive class="h-2.5 w-2.5" />
											❌ removed
										</span>
										{#if cell.note}
											<span class="text-[10px] leading-tight text-zinc-500">{cell.note}</span>
										{/if}
									</div>
								{:else}
									<div class="flex flex-col gap-1">
										<span
											class="inline-flex w-fit items-center gap-1 rounded border border-zinc-800/80 bg-zinc-950/40 px-1.5 py-0.5 text-[11px] text-zinc-600"
										>
											<X class="h-3 w-3 text-rose-500/70" />
											❌
										</span>
										{#if cell?.note}
											<span class="text-[10px] leading-tight text-zinc-500">{cell.note}</span>
										{/if}
									</div>
								{/if}
							</td>
						{/each}

						<!-- Description & Cross-repo differences -->
						{#if !hideDescription}
							<td class="px-3 py-3 text-zinc-300">
								<p class="leading-relaxed">{logic.description}</p>
								{#if overlapCount > 1}
									<p class="mt-1.5 border-l-2 border-violet-600/50 pl-2 text-[11px] text-zinc-400">
										<strong class="text-violet-300">Diff:</strong>
										{logic.differences}
									</p>
								{/if}
							</td>
						{/if}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</div>
