<script lang="ts">
	import type { ArrowPath } from './tree';

	interface Props {
		arrows: readonly ArrowPath[];
		laneCount: number;
		rowCount: number;
		rowHeight: number;
		activeId: string | null;
		direction: 'both' | 'out' | 'in';
		showIdle: boolean;
	}

	const LANE_GAP = 10;
	const LEFT_PAD = 10;
	const RIGHT_PAD = 16;

	let { arrows, laneCount, rowCount, rowHeight, activeId, direction, showIdle }: Props = $props();

	const width = $derived(Math.max(120, LEFT_PAD + Math.min(laneCount, 48) * LANE_GAP + RIGHT_PAD));
	const height = $derived(Math.max(rowHeight, rowCount * rowHeight));

	const kindOf = (from: string, to: string): 'out' | 'in' | 'idle' => {
		if (!activeId) return 'idle';
		if (from === activeId && (direction === 'both' || direction === 'out')) return 'out';
		if (to === activeId && (direction === 'both' || direction === 'in')) return 'in';
		return 'idle';
	};

	const pathFor = (fromRow: number, toRow: number, lane: number): string => {
		const y1 = fromRow * rowHeight + rowHeight / 2;
		const y2 = toRow * rowHeight + rowHeight / 2;
		const clamped = lane % 48;
		const x = LEFT_PAD + clamped * LANE_GAP + 6;
		const dir = y2 > y1 ? 1 : -1;
		const r = Math.min(8, Math.abs(y2 - y1) / 2);
		return `M 2 ${y1} L ${x - r} ${y1} Q ${x} ${y1} ${x} ${y1 + dir * r} L ${x} ${y2 - dir * r} Q ${x} ${y2} ${x - r} ${y2} L 5 ${y2}`;
	};
</script>

<div class="shrink-0 border-l border-slate-800/80 bg-slate-950/40">
	<svg {width} {height} viewBox="0 0 {width} {height}" class="block" aria-label="Import arrows">
		<defs>
			<marker id="arrow-out" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
				<path d="M 0 0 L 6 3 L 0 6 z" fill="#38bdf8" />
			</marker>
			<marker id="arrow-in" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
				<path d="M 0 0 L 6 3 L 0 6 z" fill="#fbbf24" />
			</marker>
			<marker id="arrow-idle" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
				<path d="M 0 0 L 5 2.5 L 0 5 z" fill="rgba(148,163,184,0.3)" />
			</marker>
		</defs>

		{#if showIdle}
			{#each arrows as arrow (arrow.id)}
				{#if kindOf(arrow.from, arrow.to) === 'idle'}
					<path
						d={pathFor(arrow.fromRow, arrow.toRow, arrow.lane)}
						fill="none"
						stroke="rgba(148, 163, 184, 0.18)"
						stroke-width="1"
						opacity={activeId ? 0.12 : 0.65}
						marker-end="url(#arrow-idle)"
					/>
				{/if}
			{/each}
		{/if}

		{#each arrows as arrow (arrow.id)}
			{@const kind = kindOf(arrow.from, arrow.to)}
			{#if kind !== 'idle'}
				<path
					d={pathFor(arrow.fromRow, arrow.toRow, arrow.lane)}
					fill="none"
					stroke={kind === 'out' ? '#38bdf8' : '#fbbf24'}
					stroke-width="2"
					marker-end={kind === 'out' ? 'url(#arrow-out)' : 'url(#arrow-in)'}
				/>
			{/if}
		{/each}
	</svg>
</div>
