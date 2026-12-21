<script lang="ts">
	import { X, ExternalLink, FileCode, FolderOpen, AlertCircle } from '@lucide/svelte';
	import type {
		ImplStatus,
		LinkMode,
		LogicFamilyInfo,
		RepoId,
		ScannedProjectsPayload
	} from '#lib/data/types';
	import {
		REPO_ORDER,
		buildFileHref,
		buildGrammarHref,
		checkGrammarSync,
		REPO_LABELS,
		handleLocalLinkClick
	} from '#lib/utils/links';

	interface Props {
		logic: LogicFamilyInfo | null;
		focusRepo?: RepoId;
		treeData: ScannedProjectsPayload;
		linkMode: LinkMode;
		onClose: () => void;
	}

	let { logic, focusRepo, treeData, linkMode, onClose }: Props = $props();

	function badgeClass(status: ImplStatus | undefined): string {
		switch (status) {
			case 'partial':
			case 'unverified':
				return 'bg-amber-950/60 text-amber-300';
			case 'todo':
				return 'bg-orange-950/60 text-orange-300';
			case 'removed':
				return 'bg-rose-950/60 text-rose-300';
			case 'pedagogical':
				return 'bg-sky-950/60 text-sky-300';
			default:
				return 'bg-emerald-950/60 text-emerald-300';
		}
	}
</script>

{#if logic}
	<div class="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs">
		<div
			class="flex h-full w-full max-w-3xl flex-col border-l border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl"
		>
			<!-- Header -->
			<div class="flex items-start justify-between border-b border-zinc-800 px-6 py-4">
				<div>
					<div class="flex items-center gap-2">
						<h2 class="text-lg font-bold text-indigo-300">{logic.shortName}</h2>
						<span class="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300">
							{logic.fullName}
						</span>
					</div>
					<p class="mt-1 text-sm text-zinc-400">{logic.description}</p>
				</div>
				<button
					type="button"
					onclick={onClose}
					class="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
				>
					<X class="h-5 w-5" />
				</button>
			</div>

			<!-- Body -->
			<div class="flex-1 space-y-6 overflow-y-auto p-6">
				{#if logic.differences}
					<div class="rounded-xl border border-violet-800/40 bg-violet-950/20 p-4">
						<h3 class="text-xs font-semibold tracking-wider text-violet-300 uppercase">
							Cross-Repository Comparison & Architectural Differences
						</h3>
						<p class="mt-1.5 text-sm leading-relaxed text-zinc-200">{logic.differences}</p>
					</div>
				{/if}

				{#each REPO_ORDER as repoId (repoId)}
					{@const cell = logic.repos[repoId]}
					{@const repo = treeData.repos[repoId]}
					{@const cellFiles = cell?.files ?? []}
					<section
						class="rounded-xl border p-4 {focusRepo === repoId
							? 'border-indigo-500 bg-zinc-900/80'
							: 'border-zinc-800 bg-zinc-900/40'}"
					>
						<div class="flex flex-wrap items-center justify-between gap-2">
							<div class="flex items-center gap-2">
								<h4 class="text-sm font-semibold text-zinc-100">{REPO_LABELS[repoId]}</h4>
								{#if repo}
									<span class="font-mono text-xs text-zinc-500">
										{repo.branch}@{repo.commit}
									</span>
								{/if}
							</div>
							{#if cell?.present}
								<span class="rounded px-2 py-0.5 text-xs {badgeClass(cell?.status)}">
									{cell.status ?? 'present'} · {cell.grammars.length} core grammar link(s)
								</span>
							{:else if cell?.status === 'removed'}
								<span class="rounded bg-rose-950/60 px-2 py-0.5 text-xs text-rose-300">
									❌ removed
								</span>
							{:else}
								<span class="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-500">
									❌ Not implemented
								</span>
							{/if}
						</div>

						{#if cell?.note}
							<p class="mt-2 text-xs text-zinc-400">{cell.note}</p>
						{/if}

						{#if cell?.grammars.length}
							<div class="mt-3 space-y-2">
								{#each cell.grammars as grammar (grammar.file + ':' + grammar.line + ':' + grammar.symbol)}
									{@const sync = checkGrammarSync(treeData, repoId, grammar)}
									<div
										class="flex items-start justify-between gap-3 rounded-lg border border-zinc-800 bg-zinc-950 p-3"
									>
										<div class="min-w-0 flex-1">
											<div class="flex flex-wrap items-center gap-2">
												<span class="text-sm font-medium text-indigo-300">{grammar.label}</span>
												<code class="rounded bg-zinc-900 px-1.5 py-0.5 text-xs text-amber-300">
													{grammar.kind}
													{grammar.symbol}
												</code>
												{#if !sync.ok}
													<span
														class="inline-flex items-center gap-1 rounded bg-amber-950/70 px-1.5 py-0.5 text-[10px] text-amber-300"
													>
														<AlertCircle class="h-3 w-3" />
														{sync.reason}
													</span>
												{/if}
											</div>
											<p class="mt-1 text-xs text-zinc-300">{grammar.gist}</p>
											<p class="mt-1 font-mono text-[11px] text-zinc-500">
												{grammar.file}:{grammar.line}
											</p>
										</div>
										<a
											href={buildGrammarHref(repo, grammar, linkMode)}
											onclick={(event) => handleLocalLinkClick(event, linkMode)}
											target={linkMode === 'github' ? '_blank' : undefined}
											rel={linkMode === 'github' ? 'external noreferrer' : 'external'}
											class="inline-flex shrink-0 items-center gap-1 rounded-lg border border-indigo-600/50 bg-indigo-950/40 px-2.5 py-1.5 text-xs font-medium text-indigo-200 hover:bg-indigo-900/50"
										>
											Open L{grammar.line}
											<ExternalLink class="h-3.5 w-3.5" />
										</a>
									</div>
								{/each}
							</div>
						{/if}

						{#if cellFiles.length > 0}
							<details class="mt-3">
								<summary
									class="flex cursor-pointer items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-200"
								>
									<FolderOpen class="h-3.5 w-3.5" />
									Implementation files ({cellFiles.length} indexed)
								</summary>
								<div
									class="mt-2 max-h-48 space-y-1 overflow-y-auto rounded-lg border border-zinc-800 bg-zinc-950 p-2"
								>
									{#each cellFiles as f (f.relPath)}
										<div class="flex items-center justify-between gap-2 px-1.5 py-0.5 text-xs">
											<a
												href={buildFileHref(repo, f.relPath, f.decls[0]?.line ?? 1, linkMode)}
												onclick={(event) => handleLocalLinkClick(event, linkMode)}
												target={linkMode === 'github' ? '_blank' : undefined}
												rel={linkMode === 'github' ? 'external noreferrer' : 'external'}
												class="flex min-w-0 items-center gap-1.5 font-mono text-zinc-300 hover:text-indigo-300"
											>
												<FileCode class="h-3 w-3 shrink-0 text-zinc-500" />
												<span class="truncate">{f.relPath}</span>
											</a>
											<span class="shrink-0 text-[10px] text-zinc-500">
												{f.lineCount}L · {f.decls.length} decls
											</span>
										</div>
									{/each}
								</div>
							</details>
						{/if}
					</section>
				{/each}
			</div>
		</div>
	</div>
{/if}
