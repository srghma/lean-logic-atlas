import snapshot from './deps-data.json';
import type { DepsSnapshot } from './types';

export const load = () => ({
	snapshot: snapshot as DepsSnapshot
});
