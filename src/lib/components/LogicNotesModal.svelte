<script lang="ts">
	import { BookOpenText, Rows3, X } from '@lucide/svelte';
	import 'katex/dist/katex.min.css';
	import { getLogicNotes } from '#lib/utils/logics-rules';
	import { renderMarkdown } from '#lib/utils/markdown';

	interface Props {
		/** Logic label used to locate the notes file (data/logics-rules). */
		label: string;
		title: string;
		subtitle?: string;
		onClose: () => void;
		/** Open the cross-repository detail drawer for this logic, if available. */
		onOpenDetails?: () => void;
	}

	let { label, title, subtitle, onClose, onOpenDetails }: Props = $props();

	const notes = $derived(getLogicNotes(label));
	const html = $derived(notes ? renderMarkdown(notes.markdown) : '');

	function onKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') onClose();
	}
</script>

<svelte:window onkeydown={onKeydown} />

<div
	class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
	role="dialog"
	aria-modal="true"
	aria-label={title}
>
	<div
		class="flex max-h-[85vh] w-full max-w-4xl flex-col rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl"
	>
		<!-- Header -->
		<div class="flex items-start justify-between gap-4 border-b border-zinc-800 px-6 py-4">
			<div class="min-w-0">
				<div class="flex items-center gap-2">
					<BookOpenText class="h-5 w-5 shrink-0 text-indigo-300" />
					<h2 class="truncate text-lg font-bold text-indigo-300">{title}</h2>
				</div>
				{#if subtitle}
					<p class="mt-0.5 truncate text-sm text-zinc-400">{subtitle}</p>
				{/if}
			</div>
			<button
				type="button"
				onclick={onClose}
				aria-label="Close notes"
				class="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
			>
				<X class="h-5 w-5" />
			</button>
		</div>

		<!-- Body -->
		<div class="notes-body flex-1 overflow-y-auto px-6 py-4">
			{#if notes}
				<div class="prose prose-invert max-w-none">
					{@html html}
				</div>
			{:else}
				<p class="py-8 text-center text-sm text-zinc-500">
					No notes file for “{label}” yet — add
					<code class="rounded bg-zinc-800 px-1.5 py-0.5 text-xs">
						data/logics-rules/{label.replace(/[^\p{L}\p{N}-]/gu, '_')}.md
					</code>
				</p>
			{/if}
		</div>

		<!-- Footer -->
		<div
			class="flex items-center justify-between gap-3 border-t border-zinc-800 px-6 py-3 text-xs text-zinc-500"
		>
			<span class="truncate font-mono">
				{notes ? notes.file : 'no notes file'}
			</span>
			<div class="flex shrink-0 items-center gap-2">
				{#if onOpenDetails}
					<button
						type="button"
						onclick={onOpenDetails}
						class="inline-flex items-center gap-1.5 rounded-lg border border-indigo-600/50 bg-indigo-950/40 px-2.5 py-1.5 font-medium text-indigo-200 hover:bg-indigo-900/50"
					>
						<Rows3 class="h-3.5 w-3.5" />
						Cross-repo details
					</button>
				{/if}
				<button
					type="button"
					onclick={onClose}
					class="rounded-lg border border-zinc-700 px-2.5 py-1.5 font-medium text-zinc-300 hover:bg-zinc-800"
				>
					Close
				</button>
			</div>
		</div>
	</div>
</div>

<style>
	/* Wide display equations scroll horizontally inside the modal. */
	.notes-body :global(.katex-display) {
		overflow-x: auto;
		overflow-y: hidden;
		padding: 0.25rem 0;
	}

	.notes-body :global(.math-block) {
		overflow-x: auto;
	}
</style>
