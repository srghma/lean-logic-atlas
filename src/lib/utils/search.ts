/**
 * Generic search and filtering utilities.
 * Provides reusable fuzzy search and filter chain building.
 */
import Fuse from 'fuse.js';

// ─────────────────────────────────────────────────────────────────────────────
// Fuzzy search
// ─────────────────────────────────────────────────────────────────────────────

interface SearchableItem {
	id: string;
}

interface FuzzySearchConfig<T extends SearchableItem> {
	items: T[];
	keys: Array<{ name: string; weight?: number } | string>;
	threshold?: number;
}

/**
 * Creates a fuzzy search instance for a collection of items.
 */
export function createFuzzySearch<T extends SearchableItem>(config: FuzzySearchConfig<T>) {
	const fuse = new Fuse(config.items, {
		keys: config.keys,
		threshold: config.threshold ?? 0.3,
		includeScore: true,
		ignoreLocation: true
	});

	return {
		/** Search and return matching item IDs */
		searchIds(query: string): Set<string> {
			if (!query.trim()) return new Set(config.items.map((i) => i.id));
			const results = fuse.search(query.trim());
			return new Set(results.map((r) => r.item.id));
		},

		/** Search and return matching items */
		search(query: string): T[] {
			if (!query.trim()) return config.items;
			const results = fuse.search(query.trim());
			return results.map((r) => r.item);
		},

		/** Filter items by search query, returning only matches */
		filter(query: string): T[] {
			const ids = this.searchIds(query);
			return config.items.filter((item) => ids.has(item.id));
		}
	};
}

// ─────────────────────────────────────────────────────────────────────────────
// Filter chain building
// ─────────────────────────────────────────────────────────────────────────────

type FilterFn<T> = (item: T) => boolean;

/**
 * Combines multiple filter functions with AND logic.
 * Filters are applied in order; an item passes only if all filters pass.
 */
function andFilters<T>(...filters: FilterFn<T>[]): FilterFn<T> {
	return (item) => filters.every((f) => f(item));
}

/**
 * Creates a conditional filter that only applies when the condition is true.
 */
export function when<T>(condition: boolean, filter: FilterFn<T>): FilterFn<T> {
	return condition ? filter : () => true;
}

/**
 * Applies a series of filters to an array.
 */
export function applyFilters<T>(items: T[], ...filters: FilterFn<T>[]): T[] {
	return items.filter(andFilters(...filters));
}
