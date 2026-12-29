import { CORE_NOTES } from './core';
import { FIRST_ORDER_ARITH_NOTES } from './first-order-arith';
import { FIRST_ORDER_CORE_NOTES } from './first-order-core';
import { FIRST_ORDER_META_NOTES } from './first-order-meta';
import { PROPOSITIONAL_NOTES } from './propositional';
import { PROVABILITY_NOTES } from './provability';
import { SECOND_ORDER_NOTES } from './second-order';
import type { FileNote } from './types';

export const ALL_FILE_NOTES: Readonly<Record<string, FileNote>> = {
	...CORE_NOTES,
	...PROPOSITIONAL_NOTES,
	...FIRST_ORDER_CORE_NOTES,
	...FIRST_ORDER_ARITH_NOTES,
	...FIRST_ORDER_META_NOTES,
	...SECOND_ORDER_NOTES,
	...PROVABILITY_NOTES
};

export const requireFileNote = (id: string): FileNote => {
	const note = ALL_FILE_NOTES[id];
	if (!note) {
		throw new Error(
			`Missing explanation/ELI5 for "${id}". Add an entry under src/routes/Foundation-deps/notes/.`
		);
	}
	if (!note.idea.trim() || !note.eli5.trim()) {
		throw new Error(`Empty idea or eli5 note for "${id}". Both fields must be non-empty.`);
	}
	return note;
};
