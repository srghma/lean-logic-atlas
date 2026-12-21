/**
 * Partitions an array into two groups based on a predicate.
 */
export function partition<T>(items: T[], predicate: (item: T) => boolean): [T[], T[]] {
	const yes: T[] = [];
	const no: T[] = [];
	for (const item of items) {
		if (predicate(item)) yes.push(item);
		else no.push(item);
	}
	return [yes, no];
}

/**
 * Applies a filter and a map in one pass.
 */
export function filterMap<T, U>(
	items: T[],
	predicate: (item: T) => boolean,
	mapper: (item: T) => U
): U[] {
	return items.filter(predicate).map(mapper);
}
