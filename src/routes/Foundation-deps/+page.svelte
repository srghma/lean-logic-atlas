<script lang="ts">
	import type { PageProps } from './$types';
	import { GROUP_BY_ID, GROUPS, type GroupId } from './types';
	import { buildArrowLayout, buildTreeRows } from './tree';

	const ROW_H = 32;
	const LANE_GAP = 12;
	const LEFT_PAD = 10;
	const RIGHT_PAD = 16;

	const LAYER_GUIDE: ReadonlyArray<{
		id: GroupId;
		question: string;
		meaning: string;
		diff: string;
		files: string;
	}> = [
		{
			id: 'syntax',
			question: 'What are the well-formed sentences?',
			meaning:
				'Pure data structures (ASTs) for formulas and syntactic operations like complexity, substitution, and subformulas. No notion of truth or proof exists here yet.',
			diff: 'Two ASTs live here: Formula α (general, with →) and NNFormula α (negation pushed to atoms, for one-sided LK/Tait proofs).',
			files: 'Formula/Basic.lean, Formula/NNFormula.lean'
		},
		{
			id: 'entailment',
			question: 'What abstract deduction laws must a system satisfy?',
			meaning:
				'Typeclasses stating inference rules and axiom schemas without committing to a specific formula syntax or proof object. Forms a strict chain: Minimal ⊂ Int ⊂ Cl.',
			diff: 'Unlike Calculus, Entailment gives no concrete proof tree — it is an interface (e.g. ModusPonens, HasAxiomEFQ, HasAxiomDNE) implemented by Hilbert, LK, and theories.',
			files: 'Entailment/Minimal.lean → Int.lean → Cl.lean'
		},
		{
			id: 'logic',
			question: 'What is the set of valid theorems?',
			meaning:
				'A Logic α packages a set of formulas (its theorems) closed under the chosen deductive rules, plus notions like consistency, triviality, and extensions (ExtensionOf).',
			diff: 'Logic treats a logic extensionally (which formulas are provable), whereas Calculus treats it intensionally (how proofs are built step-by-step).',
			files: 'Logic/Basic.lean'
		},
		{
			id: 'calculus',
			question: 'How do you actually construct a proof?',
			meaning:
				'Concrete inductive proof objects / derivation trees with explicit inference rules: Hilbert (axioms + Modus Ponens), LK (one-sided sequent calculus on NNF), and Tait (completeness bridge).',
			diff: 'Hilbert works on Formula α and builds a Logic α. LK works on NNFormula α and defines sequent derivations. Boolean/Tait links LK provability with Boolean NNF semantics.',
			files: 'Hilbert/Basic.lean, LK/Basic.lean, Boolean/Tait.lean'
		},
		{
			id: 'semantics',
			question: 'When is a formula true in a model?',
			meaning:
				'Assigns mathematical meaning to syntax: classical truth tables (Tarski.Valuation : α → Prop), Boolean algebra valuations on NNF, or Heyting algebra models for intuitionistic logic.',
			diff: 'Semantics talks about truth (⊧) in models; Entailment and Calculus talk about provability (⊢). Soundness/completeness theorems bridge the two.',
			files: 'Boolean/Basic.lean, Boolean/NNFormula.lean, Heyting/Semantics.lean'
		},
		{
			id: 'interpretation',
			question: 'How else can a formula be read or translated?',
			meaning:
				'Non-standard readings of formulas — here Gödel’s Dialectica interpretation, framed as a two-player game between Witness (ℰ) and Counter (𝒜) with Realizable and Valid.',
			diff: 'Unlike standard Boolean/Heyting model semantics, an interpretation translates a formula into a richer computational/game-theoretic structure.',
			files: 'Dialectica/Basic.lean'
		}
	];

	let { data }: PageProps = $props();

	let search = $state('');
	let selectedId = $state<string | null>(null);
	let hoveredId = $state<string | null>(null);
	let direction = $state<'both' | 'out' | 'in'>('both');
	let enabledGroups = $state<Set<GroupId>>(new Set(GROUPS.map((g) => g.id)));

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
				n.externalImports.some((e) => e.toLowerCase().includes(q)) ||
				GROUP_BY_ID[n.group].label.toLowerCase().includes(q)
			);
		});
	});

	const visibleIds = $derived(new Set(visibleNodes.map((n) => n.id)));

	const visibleEdges = $derived(
		data.snapshot.edges.filter((e) => visibleIds.has(e.from) && visibleIds.has(e.to))
	);

	const rows = $derived(buildTreeRows(visibleNodes));

	const arrowLayout = $derived(buildArrowLayout(rows, visibleEdges));

	const svgWidth = $derived(Math.max(120, LEFT_PAD + arrowLayout.laneCount * LANE_GAP + RIGHT_PAD));
	const svgHeight = $derived(Math.max(ROW_H, rows.length * ROW_H));

	const activeNode = $derived(activeId ? (nodeById.get(activeId) ?? null) : null);

	const relatedIds = $derived.by(() => {
		const ids = new Set<string>();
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

	const toggleGroup = (id: GroupId) => {
		const next = new Set(enabledGroups);
		if (next.has(id)) {
			next.delete(id);
		} else {
			next.add(id);
		}
		enabledGroups = next;
	};

	const focusOnlyGroup = (id: GroupId) => {
		if (enabledGroups.size === 1 && enabledGroups.has(id)) {
			enabledGroups = new Set(GROUPS.map((g) => g.id));
		} else {
			enabledGroups = new Set([id]);
		}
	};

	const resetGroups = () => {
		enabledGroups = new Set(GROUPS.map((g) => g.id));
	};

	const arrowPath = (fromRow: number, toRow: number, lane: number): string => {
		const y1 = fromRow * ROW_H + ROW_H / 2;
		const y2 = toRow * ROW_H + ROW_H / 2;
		const x = LEFT_PAD + lane * LANE_GAP + 6;
		const dir = y2 > y1 ? 1 : -1;
		const r = Math.min(8, Math.abs(y2 - y1) / 2);
		return `M 2 ${y1} L ${x - r} ${y1} Q ${x} ${y1} ${x} ${y1 + dir * r} L ${x} ${y2 - dir * r} Q ${x} ${y2} ${x - r} ${y2} L 5 ${y2}`;
	};

	const arrowKind = (from: string, to: string): 'out' | 'in' | 'idle' => {
		if (!activeId) return 'idle';
		if (from === activeId && (direction === 'both' || direction === 'out')) return 'out';
		if (to === activeId && (direction === 'both' || direction === 'in')) return 'in';
		return 'idle';
	};
</script>

<svelte:head>
	<title>Foundation/Propositional · Import Tree</title>
</svelte:head>

<div class="min-h-screen bg-slate-950 text-slate-100">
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
					<h1 class="text-lg font-semibold tracking-tight">Foundation/Propositional Imports</h1>
				</div>
				<p class="mt-1 text-xs text-slate-400">
					{visibleNodes.length} / {data.snapshot.nodes.length} files · {visibleEdges.length} internal
					imports · refresh with
					<code class="rounded bg-slate-800 px-1.5 py-0.5 text-sky-300"
						>bun src/routes/Foundation-Propositional-deps/scan-deps.ts</code
					>
				</p>
			</div>

			<div class="flex flex-wrap items-center gap-2">
				<input
					type="search"
					bind:value={search}
					placeholder="Filter file, group, info, external…"
					class="w-64 rounded border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none"
				/>
				<div class="flex overflow-hidden rounded border border-slate-700 text-xs">
					{#each ['both', 'out', 'in'] as mode (mode)}
						<button
							type="button"
							onclick={() => (direction = mode as 'both' | 'out' | 'in')}
							class="px-2.5 py-1.5 transition {direction === mode
								? 'bg-sky-600 text-white'
								: 'bg-slate-900 text-slate-300 hover:bg-slate-800'}"
						>
							{mode === 'both' ? 'Both' : mode === 'out' ? 'Imports →' : '← Used by'}
						</button>
					{/each}
				</div>
				{#if selectedId}
					<button
						type="button"
						onclick={() => (selectedId = null)}
						class="rounded border border-amber-500/40 bg-amber-500/10 px-2.5 py-1.5 text-xs text-amber-300 hover:bg-amber-500/20"
					>
						Clear selection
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
					onclick={() => toggleGroup(group.id)}
					class="flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs transition"
					style="border-color: {enabled ? group.border : '#334155'}; background: {enabled
						? group.bg
						: 'transparent'}; color: {enabled ? group.color : '#64748b'};"
				>
					<span
						class="h-2 w-2 rounded-full"
						style="background: {enabled ? group.color : '#475569'};"
					></span>
					{group.label}
				</button>
			{/each}
			{#if enabledGroups.size !== GROUPS.length}
				<button
					type="button"
					onclick={resetGroups}
					class="ml-1 text-xs text-slate-400 underline hover:text-slate-200"
				>
					Show all
				</button>
			{/if}
		</div>
	</header>

	<!-- Fixed-height inspector bar so hovering rows never shifts the page -->
	<div class="h-[92px] overflow-y-auto border-b border-slate-800 bg-slate-900/50 px-6 py-2.5 text-xs">
		<div class="mx-auto flex h-full max-w-[1600px] flex-col justify-center gap-1.5">
			{#if activeNode}
				{@const meta = GROUP_BY_ID[activeNode.group]}
				<div class="flex flex-wrap items-center gap-2">
					<span class="font-mono font-semibold" style="color: {meta.color};">{activeNode.id}</span>
					<span
						class="rounded border px-1.5 py-0 text-[10px]"
						style="border-color: {meta.border}; background: {meta.bg}; color: {meta.color};"
					>
						{meta.label}
					</span>
					<span class="text-slate-400">({activeNode.lines} lines)</span>
					{#if activeNode.summary}
						<span class="text-slate-300">— {activeNode.summary}</span>
					{/if}
				</div>
				<div class="flex flex-wrap gap-x-6 gap-y-1">
					<div>
						<span class="font-semibold text-sky-400">Imports ({activeNode.imports.length}):</span>
						<span class="ml-1 font-mono text-slate-300">
							{activeNode.imports.length ? activeNode.imports.join(', ') : 'none'}
						</span>
					</div>
					<div>
						<span class="font-semibold text-amber-400">
							Imported by ({activeNode.importedBy.length}):
						</span>
						<span class="ml-1 font-mono text-slate-300">
							{activeNode.importedBy.length ? activeNode.importedBy.join(', ') : 'none'}
						</span>
					</div>
					{#if activeNode.externalImports.length}
						<div>
							<span class="font-semibold text-slate-400">
								External ({activeNode.externalImports.length}):
							</span>
							<span class="ml-1 font-mono text-slate-400">
								{activeNode.externalImports.join(', ')}
							</span>
						</div>
					{/if}
				</div>
			{:else}
				<div class="text-slate-400">
					Hover any file row to highlight its <span class="text-sky-400">outgoing imports →</span> and
					<span class="text-amber-400">← incoming dependents</span>. Click a row to pin it.
				</div>
			{/if}
		</div>
	</div>

	<main class="mx-auto max-w-[1600px] space-y-6 px-6 py-4">
		<div class="overflow-x-auto">
			<div class="inline-flex min-w-full rounded-lg border border-slate-800 bg-slate-900/40">
				<div class="shrink-0 font-mono text-xs">
					{#each rows as row (row.key)}
						{#if row.kind === 'dir'}
							<div
								class="flex items-center whitespace-pre px-3 text-slate-400"
								style="height: {ROW_H}px;"
							>
								<span class="text-slate-600">{row.prefix}</span><span class="font-semibold"
									>{row.name}</span
								>
							</div>
						{:else if row.node}
							{@const node = row.node}
							{@const meta = GROUP_BY_ID[node.group]}
							{@const isSelected = selectedId === node.id}
							{@const isDimmed = activeId !== null && !relatedIds.has(node.id)}
							<button
								type="button"
								onclick={() => (selectedId = isSelected ? null : node.id)}
								onmouseenter={() => (hoveredId = node.id)}
								onmouseleave={() => (hoveredId = null)}
								class="flex w-full items-center gap-2 whitespace-nowrap px-3 text-left transition {isSelected
									? 'bg-slate-800/90'
									: 'hover:bg-slate-800/50'} {isDimmed ? 'opacity-30' : 'opacity-100'}"
								style="height: {ROW_H}px;"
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
										<span class="max-w-[380px] truncate text-slate-300">{node.summary}</span>
									{/if}
									<span class="text-slate-500" title="Lines of code">{node.lines}L</span>
									<span class="text-slate-500" title="External imports"
										>ext {node.externalImports.length}</span
									>
									<span class="text-sky-400" title="Outgoing internal imports"
										>→{node.imports.length}</span
									>
									<span class="text-amber-400" title="Incoming internal imports"
										>←{node.importedBy.length}</span
									>
								</span>
							</button>
						{/if}
					{/each}
				</div>

				<div class="shrink-0 border-l border-slate-800/80 bg-slate-950/40">
					<svg
						width={svgWidth}
						height={svgHeight}
						viewBox="0 0 {svgWidth} {svgHeight}"
						class="block"
						aria-label="Import dependency arrows"
					>
						<defs>
							<marker
								id="arrow-out"
								markerWidth="6"
								markerHeight="6"
								refX="5"
								refY="3"
								orient="auto"
							>
								<path d="M 0 0 L 6 3 L 0 6 z" fill="#38bdf8" />
							</marker>
							<marker
								id="arrow-in"
								markerWidth="6"
								markerHeight="6"
								refX="5"
								refY="3"
								orient="auto"
							>
								<path d="M 0 0 L 6 3 L 0 6 z" fill="#fbbf24" />
							</marker>
							<marker
								id="arrow-idle"
								markerWidth="5"
								markerHeight="5"
								refX="4"
								refY="2.5"
								orient="auto"
							>
								<path d="M 0 0 L 5 2.5 L 0 5 z" fill="rgba(148,163,184,0.35)" />
							</marker>
						</defs>

						{#each arrowLayout.arrows as arrow (arrow.id)}
							{@const kind = arrowKind(arrow.from, arrow.to)}
							{#if kind === 'idle'}
								<path
									d={arrowPath(arrow.fromRow, arrow.toRow, arrow.lane)}
									fill="none"
									stroke="rgba(148, 163, 184, 0.25)"
									stroke-width="1"
									opacity={activeId ? 0.15 : 0.75}
									marker-end="url(#arrow-idle)"
								/>
							{/if}
						{/each}

						{#each arrowLayout.arrows as arrow (arrow.id)}
							{@const kind = arrowKind(arrow.from, arrow.to)}
							{#if kind !== 'idle'}
								<path
									d={arrowPath(arrow.fromRow, arrow.toRow, arrow.lane)}
									fill="none"
									stroke={kind === 'out' ? '#38bdf8' : '#fbbf24'}
									stroke-width="2"
									marker-end={kind === 'out' ? 'url(#arrow-out)' : 'url(#arrow-in)'}
								/>
							{/if}
						{/each}
					</svg>
				</div>
			</div>
		</div>

		<!-- Two parallel tracks inside Foundation/Propositional -->
		<section class="rounded-lg border border-slate-800 bg-slate-900/40 p-4 text-xs">
			<h2 class="text-sm font-semibold text-slate-200">
				How the two tracks fit together inside <code class="text-sky-300"
					>Foundation/Propositional</code
				>
			</h2>
			<div class="mt-3 grid gap-3 md:grid-cols-2">
				<div class="rounded border border-slate-800 bg-slate-950/60 p-3">
					<div class="font-semibold text-teal-300">Track A · General Formula (→, ⋏, ⋎, ⊥)</div>
					<div class="mt-1.5 font-mono leading-6 text-slate-300">
						<span class="text-teal-300">Formula/Basic</span>
						<span class="text-slate-500"> → </span>
						<span class="text-green-300">Boolean/Basic</span>
						<span class="text-slate-500"> (Tarski truth)</span><br />
						<span class="text-purple-300">Entailment/Minimal → Int → Cl</span>
						<span class="text-slate-500"> → </span>
						<span class="text-yellow-300">Logic/Basic</span><br />
						<span class="text-teal-300">Formula/Basic</span> +
						<span class="text-purple-300">Entailment/Cl</span> +
						<span class="text-yellow-300">Logic/Basic</span>
						<span class="text-slate-500"> → </span>
						<span class="text-pink-300">Hilbert/Basic</span><br />
						<span class="text-pink-300">Hilbert/Basic</span>
						<span class="text-slate-500"> → </span>
						<span class="text-green-300">Heyting/Semantics</span> &amp;
						<span class="text-orange-300">Dialectica/Basic</span>
					</div>
				</div>
				<div class="rounded border border-slate-800 bg-slate-950/60 p-3">
					<div class="font-semibold text-teal-300">
						Track B · Negation Normal Form (negation only at atoms)
					</div>
					<div class="mt-1.5 font-mono leading-6 text-slate-300">
						<span class="text-teal-300">Formula/NNFormula</span>
						<span class="text-slate-500"> → </span>
						<span class="text-pink-300">LK/Basic</span>
						<span class="text-slate-500"> (one-sided sequent calculus)</span><br />
						<span class="text-teal-300">Formula/NNFormula</span> +
						<span class="text-green-300">Boolean/Basic</span>
						<span class="text-slate-500"> → </span>
						<span class="text-green-300">Boolean/NNFormula</span><br />
						<span class="text-green-300">Boolean/NNFormula</span> +
						<span class="text-pink-300">LK/Basic</span>
						<span class="text-slate-500"> → </span>
						<span class="text-pink-300">Boolean/Tait</span>
						<span class="text-slate-500"> (completeness bridge)</span>
					</div>
				</div>
			</div>
		</section>

		<!-- Layer definitions & distinctions -->
		<section>
			<div class="mb-3 flex flex-wrap items-baseline justify-between gap-2">
				<h2 class="text-sm font-semibold text-slate-200">
					Syntax vs Semantics vs Entailment vs Logic vs Calculus vs Interpretation
				</h2>
				<span class="text-[11px] text-slate-400">Click any card to isolate that group above</span>
			</div>
			<div class="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
				{#each LAYER_GUIDE as item (item.id)}
					{@const meta = GROUP_BY_ID[item.id]}
					{@const isolated = enabledGroups.size === 1 && enabledGroups.has(item.id)}
					<button
						type="button"
						onclick={() => focusOnlyGroup(item.id)}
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
							<span class="text-[10px] text-slate-400">{item.question}</span>
						</div>
						<p class="leading-relaxed text-slate-200">{item.meaning}</p>
						<p class="leading-relaxed text-slate-400">
							<span class="font-semibold text-slate-300">Key distinction:</span>
							{item.diff}
						</p>
						<div class="mt-auto pt-1 font-mono text-[10px] text-slate-400">{item.files}</div>
					</button>
				{/each}
			</div>
		</section>
	</main>
</div>
