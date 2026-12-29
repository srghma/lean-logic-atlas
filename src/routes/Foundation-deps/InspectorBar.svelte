<script lang="ts">
	import { GROUP_BY_ID } from './groups';
	import type { DepNode } from './types';

	interface Props {
		node: DepNode | null;
	}

	let { node }: Props = $props();
</script>

<div
	class="h-[124px] overflow-y-auto border-b border-slate-800 bg-slate-900/50 px-6 py-2.5 text-xs"
>
	<div class="mx-auto flex h-full max-w-[1600px] flex-col justify-center gap-1">
		{#if node}
			{@const meta = GROUP_BY_ID[node.group]}
			<div class="flex flex-wrap items-center gap-2">
				<span class="font-mono font-semibold" style="color: {meta.color};">{node.id}</span>
				<span
					class="rounded border px-1.5 py-0 text-[10px]"
					style="border-color: {meta.border}; background: {meta.bg}; color: {meta.color};"
				>
					{meta.label}
				</span>
				<span class="text-slate-400">({node.lines} lines)</span>
			</div>
			<div class="text-slate-200">
				<span class="font-semibold text-slate-400">Idea:</span>
				{node.summary}
			</div>
			<div class="text-emerald-300/90">
				<span class="font-semibold text-emerald-400">ELI5:</span>
				{node.eli5}
			</div>
			<div class="flex flex-wrap gap-x-6 gap-y-0.5 text-[11px]">
				<div>
					<span class="font-semibold text-sky-400">Imports ({node.imports.length}):</span>
					<span class="ml-1 font-mono text-slate-300">
						{node.imports.length ? node.imports.join(', ') : 'none'}
					</span>
				</div>
				<div>
					<span class="font-semibold text-amber-400">
						Imported by ({node.importedBy.length}):
					</span>
					<span class="ml-1 font-mono text-slate-300">
						{node.importedBy.length ? node.importedBy.join(', ') : 'none'}
					</span>
				</div>
				{#if node.externalImports.length}
					<div>
						<span class="font-semibold text-slate-400">
							External ({node.externalImports.length}):
						</span>
						<span class="ml-1 font-mono text-slate-400">
							{node.externalImports.join(', ')}
						</span>
					</div>
				{/if}
			</div>
		{:else}
			<div class="text-slate-400">
				Hover any file row to see its <span class="text-slate-200">Idea</span>,
				<span class="text-emerald-300">ELI5</span>,
				<span class="text-sky-400">outgoing imports →</span>, and
				<span class="text-amber-400">← incoming dependents</span>. Click a directory to expand or
				collapse it; click a file to pin it.
			</div>
		{/if}
	</div>
</div>
