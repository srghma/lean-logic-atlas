<script lang="ts">
	import { GROUPS } from './groups';
	import type { GroupId } from './types';

	interface Props {
		enabledGroups: ReadonlySet<GroupId>;
		onFocusOnly: (id: GroupId) => void;
	}

	let { enabledGroups, onFocusOnly }: Props = $props();
</script>

<section>
	<div class="mb-3 flex flex-wrap items-baseline justify-between gap-2">
		<h2 class="text-sm font-semibold text-slate-200">
			Logic Concepts Guide (9 categories · click any card to isolate)
		</h2>
		<span class="text-[11px] text-slate-400">
			Syntax → Entailment / Logic / Calculus → Semantics / Interpretation → Theories / Coding →
			Metatheorems
		</span>
	</div>
	<div class="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
		{#each GROUPS as meta (meta.id)}
			{@const isolated = enabledGroups.size === 1 && enabledGroups.has(meta.id)}
			<button
				type="button"
				onclick={() => onFocusOnly(meta.id)}
				class="flex flex-col gap-1.5 rounded-lg border p-3.5 text-left text-xs transition hover:bg-slate-900/80"
				style="border-color: {isolated ? meta.color : meta.border}; background: {isolated
					? meta.bg
					: 'rgba(15, 23, 42, 0.55)'};"
			>
				<div class="flex items-center justify-between gap-2">
					<span class="flex items-center gap-2 font-semibold" style="color: {meta.color};">
						<span class="h-2.5 w-2.5 rounded-full" style="background: {meta.color};"></span>
						{meta.label}
					</span>
					<span class="text-[10px] text-slate-400">{meta.question}</span>
				</div>
				<p class="leading-relaxed text-slate-200">{meta.description}</p>
				<p class="leading-relaxed text-slate-400">
					<span class="font-semibold text-slate-300">Key distinction:</span>
					{meta.diff}
				</p>
			</button>
		{/each}
	</div>
</section>
