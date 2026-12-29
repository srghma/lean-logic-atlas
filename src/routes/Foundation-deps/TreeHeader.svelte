<script lang="ts">
	import { GROUPS } from './groups';
	import type { GroupId } from './types';

	interface Props {
		visibleCount: number;
		totalCount: number;
		edgeCount: number;
		search: string;
		direction: 'both' | 'out' | 'in';
		showAllArrows: boolean;
		selectedId: string | null;
		enabledGroups: ReadonlySet<GroupId>;
		onSearch: (value: string) => void;
		onDirection: (mode: 'both' | 'out' | 'in') => void;
		onToggleArrows: () => void;
		onExpandAll: () => void;
		onCollapseAll: () => void;
		onClearSelection: () => void;
		onToggleGroup: (id: GroupId) => void;
		onResetGroups: () => void;
	}

	let {
		visibleCount,
		totalCount,
		edgeCount,
		search,
		direction,
		showAllArrows,
		selectedId,
		enabledGroups,
		onSearch,
		onDirection,
		onToggleArrows,
		onExpandAll,
		onCollapseAll,
		onClearSelection,
		onToggleGroup,
		onResetGroups
	}: Props = $props();
</script>

<header class="border-b border-slate-800 bg-slate-900/70 px-6 py-4 backdrop-blur">
	<div class="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4">
		<div>
			<div class="flex items-center gap-3">
				<a
					href="/"
					class="rounded border border-slate-700 px-2 py-0.5 text-xs text-slate-300 hover:bg-slate-800"
				>
					← Matrix
				</a>
				<h1 class="text-lg font-semibold tracking-tight">Foundation Full Import Tree</h1>
			</div>
			<p class="mt-1 text-xs text-slate-400">
				{visibleCount} / {totalCount} files · {edgeCount} internal imports · refresh with
				<code class="rounded bg-slate-800 px-1.5 py-0.5 text-sky-300">
					bun src/routes/Foundation-deps/scan-deps.ts
				</code>
			</p>
		</div>

		<div class="flex flex-wrap items-center gap-2">
			<input
				type="search"
				value={search}
				oninput={(e) => onSearch(e.currentTarget.value)}
				placeholder="Filter path, group, info, external…"
				class="w-60 rounded border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none"
			/>
			<div class="flex overflow-hidden rounded border border-slate-700 text-xs">
				{#each ['both', 'out', 'in'] as mode (mode)}
					<button
						type="button"
						onclick={() => onDirection(mode as 'both' | 'out' | 'in')}
						class="px-2.5 py-1.5 transition {direction === mode
							? 'bg-sky-600 text-white'
							: 'bg-slate-900 text-slate-300 hover:bg-slate-800'}"
					>
						{mode === 'both' ? 'Both' : mode === 'out' ? 'Imports →' : '← Used by'}
					</button>
				{/each}
			</div>
			<button
				type="button"
				onclick={onToggleArrows}
				class="rounded border px-2.5 py-1.5 text-xs transition {showAllArrows
					? 'border-sky-500/60 bg-sky-500/15 text-sky-300'
					: 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'}"
			>
				{showAllArrows ? 'Arrows: All' : 'Arrows: Active'}
			</button>
			<button
				type="button"
				onclick={onExpandAll}
				class="rounded border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-800"
			>
				Expand
			</button>
			<button
				type="button"
				onclick={onCollapseAll}
				class="rounded border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-800"
			>
				Collapse
			</button>
			{#if selectedId}
				<button
					type="button"
					onclick={onClearSelection}
					class="rounded border border-amber-500/40 bg-amber-500/10 px-2.5 py-1.5 text-xs text-amber-300 hover:bg-amber-500/20"
				>
					Clear
				</button>
			{/if}
		</div>
	</div>

	<div class="mx-auto mt-3 flex max-w-[1600px] flex-wrap items-center gap-1.5">
		{#each GROUPS as group (group.id)}
			{@const enabled = enabledGroups.has(group.id)}
			<button
				type="button"
				title={group.description}
				onclick={() => onToggleGroup(group.id)}
				class="flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs transition"
				style="border-color: {enabled ? group.border : '#334155'}; background: {enabled
					? group.bg
					: 'transparent'}; color: {enabled ? group.color : '#64748b'};"
			>
				<span class="h-2 w-2 rounded-full" style="background: {enabled ? group.color : '#475569'};"
				></span>
				{group.label}
			</button>
		{/each}
		{#if enabledGroups.size !== GROUPS.length}
			<button
				type="button"
				onclick={onResetGroups}
				class="ml-1 text-xs text-slate-400 underline hover:text-slate-200"
			>
				Show all
			</button>
		{/if}
	</div>
</header>
