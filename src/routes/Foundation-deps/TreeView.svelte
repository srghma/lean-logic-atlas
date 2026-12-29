<script lang="ts">
	import { GROUP_BY_ID } from './groups';
	import type { TreeRow } from './tree';

	interface Props {
		rows: readonly TreeRow[];
		rowHeight: number;
		activeId: string | null;
		selectedId: string | null;
		relatedIds: ReadonlySet<string>;
		onToggleDir: (path: string) => void;
		onSelectFile: (id: string) => void;
		onHoverFile: (id: string | null) => void;
	}

	let {
		rows,
		rowHeight,
		activeId,
		selectedId,
		relatedIds,
		onToggleDir,
		onSelectFile,
		onHoverFile
	}: Props = $props();
</script>

<div class="shrink-0 font-mono text-xs">
	{#each rows as row (row.key)}
		{#if row.kind === 'dir'}
			<button
				type="button"
				onclick={() => onToggleDir(row.path)}
				class="flex w-full items-center px-3 text-left whitespace-pre text-slate-300 hover:bg-slate-800/50"
				style="height: {rowHeight}px;"
			>
				<span class="text-slate-600">{row.prefix}</span><span
					class="mr-1.5 text-[10px] text-slate-500"
				>
					{row.isCollapsed ? '▸' : '▾'}
				</span><span class="font-semibold">{row.name}</span><span
					class="ml-2 text-[10px] text-slate-500"
				>
					({row.fileCount})
				</span>
			</button>
		{:else if row.node}
			{@const node = row.node}
			{@const meta = GROUP_BY_ID[node.group]}
			{@const isSelected = selectedId === node.id}
			{@const isDimmed = activeId !== null && !relatedIds.has(node.id)}
			<button
				type="button"
				onclick={() => onSelectFile(node.id)}
				onmouseenter={() => onHoverFile(node.id)}
				onmouseleave={() => onHoverFile(null)}
				class="flex w-full items-center gap-2 px-3 text-left whitespace-nowrap transition {isSelected
					? 'bg-slate-800/90'
					: 'hover:bg-slate-800/50'} {isDimmed ? 'opacity-30' : 'opacity-100'}"
				style="height: {rowHeight}px;"
			>
				<span class="whitespace-pre text-slate-600">{row.prefix}</span>
				<span class="h-2 w-2 shrink-0 rounded-full" style="background: {meta.color};"></span>
				<span class="font-medium" style="color: {meta.color};">{row.name}</span>
				<span
					class="rounded border px-1 py-0 text-[10px] leading-4"
					style="border-color: {meta.border}; background: {meta.bg}; color: {meta.color};"
				>
					{meta.label}
				</span>
				<span class="ml-auto flex items-center gap-2.5 pl-4 text-[10px] text-slate-400">
					{#if node.summary}
						<span class="max-w-[340px] truncate text-slate-300">{node.summary}</span>
					{/if}
					<span class="text-slate-500">{node.lines}L</span>
					<span class="text-slate-500">ext {node.externalImports.length}</span>
					<span class="text-sky-400">→{node.imports.length}</span>
					<span class="text-amber-400">←{node.importedBy.length}</span>
				</span>
			</button>
		{/if}
	{/each}
</div>
