import type { FileNote } from './types';

export const SECOND_ORDER_NOTES: Readonly<Record<string, FileNote>> = {
	'SecondOrder/Arithmetic/ACA0.lean': {
		idea: 'Arithmetical Comprehension Axiom (ACA₀) in second-order arithmetic.',
		eli5: 'Lets you form sets of numbers defined by normal first-order formulas.'
	},
	'SecondOrder/Arithmetic/Z2.lean': {
		idea: 'Full second-order arithmetic Z₂ with unrestricted comprehension.',
		eli5: 'Arithmetic where you can quantify over arbitrary sets of natural numbers.'
	},
	'SecondOrder/LK/Basic.lean': {
		idea: 'One-sided sequent calculus LK for second-order logic.',
		eli5: 'Gentzen proof rules upgraded to handle "for all sets X".'
	},
	'SecondOrder/LK/RestrictedComprehension.lean': {
		idea: 'LK proof rules for comprehension restricted to a formula class.',
		eli5: 'Carefully limits which formulas are allowed to define new sets.'
	},
	'SecondOrder/Syntax/BinderNotation.lean': {
		idea: 'Pretty binder notations for second-order quantifiers over objects and sets.',
		eli5: 'Nice math shorthand for writing ∀X and ∃X.'
	},
	'SecondOrder/Syntax/Formula.lean': {
		idea: 'Second-order formula AST supporting both element and set variables.',
		eli5: 'Formulas that can talk about both numbers and sets of numbers.'
	},
	'SecondOrder/Syntax/Rew.lean': {
		idea: 'Variable substitution and rewriting for second-order formulas.',
		eli5: 'Safe find-and-replace for both number variables and set variables.'
	},
	'SecondOrder/Tarski/Basic.lean': {
		idea: 'Standard Tarski semantics for second-order structures (full powerset).',
		eli5: 'Checks truth by letting set variables range over all subsets.'
	}
};
