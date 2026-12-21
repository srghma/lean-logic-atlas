import { marked } from 'marked';
import katex from 'katex';

// Block math: $$ ... $$ where the delimiters may share a line with content
// (the notes in data/logics-rules use both styles).
const mathBlock = {
	name: 'mathBlock',
	level: 'block' as const,
	start(src: string) {
		const index = src.indexOf('$$');
		return index === -1 ? undefined : index;
	},
	tokenizer(src: string) {
		const match = /^\$\$([\s\S]+?)\$\$/.exec(src);
		if (match) {
			return { type: 'mathBlock', raw: match[0], text: match[1] };
		}
		return undefined;
	},
	renderer(token: { text: string }) {
		const html = katex.renderToString(token.text, {
			displayMode: true,
			throwOnError: false,
			// The notes mix Unicode symbols (ʔ, ⮕, ⅋, …) into math; don't warn.
			strict: 'ignore'
		});
		return `<div class="math-block">${html}</div>\n`;
	}
};

// Inline math: $ ... $ — escaped characters (e.g. \$) are allowed inside.
const mathInline = {
	name: 'mathInline',
	level: 'inline' as const,
	start(src: string) {
		const index = src.indexOf('$');
		return index === -1 ? undefined : index;
	},
	tokenizer(src: string) {
		const match = /^\$((?:[^$\\\n]|\\[\s\S])+?)\$/.exec(src);
		if (match) {
			return { type: 'mathInline', raw: match[0], text: match[1] };
		}
		return undefined;
	},
	renderer(token: { text: string }) {
		return katex.renderToString(token.text, {
			displayMode: false,
			throwOnError: false,
			strict: 'ignore'
		});
	}
};

marked.use({ gfm: true, breaks: false });
// Shared with the Markdown LaTeX validator so both use the same math tokens.
export const markdownMathExtensions = [mathBlock, mathInline];

marked.use({ extensions: markdownMathExtensions });

export function renderMarkdown(md: string): string {
	return marked.parse<string, string>(md, { async: false });
}

export function renderInlineMarkdown(md: string): string {
	return marked.parseInline<string, string>(md, { async: false });
}
