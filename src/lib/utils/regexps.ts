/**
 * Shared regular expressions for parsing Lean source files.
 */

/**
 * Matches Lean declaration names including Unicode subscript/superscript chars.
 * [A-Za-z0-9_.'] covers ASCII; \u2070-\u209F covers sub/superscripts;
 * \u1D62 is Latin subscript small letter i (used in Semiformulaᵢ etc.)
 *
 * Matches: inductive, structure, class, abbrev, def, theorem, lemma,
 * instance, partial, opaque, axiom
 * Also handles: @[attrs], private, protected, noncomputable prefixes
 */
export const LEAN_DECL_RE =
	/^(?:@\[[^\]]+\]\s*)*(?:private\s+|protected\s+|noncomputable\s+|partial\s+)*(inductive|structure|class|abbrev|def|theorem|lemma|instance|opaque|axiom)\s+([A-Za-z0-9_.'\u2070-\u209F\u1D62-\u1D7F]+)/;

/** Matches anonymous instances such as `instance [C] : T` and `instance : T`.
 * The typeclass bracket may contain nested brackets (for example `V↓[ℒ]`), so
 * consume through the final colon on the declaration line rather than stopping
 * at the first `]`. */
export const LEAN_ANON_INSTANCE_RE =
	/^(?:@\[[^\]]+\]\s*)*(?:private\s+|protected\s+|noncomputable\s+|partial\s+)*instance(?=\s*(?:\[|:)).*:/;

/** Matches namespace declarations: namespace Foo.Bar */
export const LEAN_NAMESPACE_RE = /^namespace\s+([A-Za-z0-9_.]+)/;

/** Matches end declarations: end or end Foo */
export const LEAN_END_RE = /^end\b/;
