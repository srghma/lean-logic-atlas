import { precompile } from '@ark/aot/unplugin';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// SITE_BASE is set by `just publish` so the static build is served under
// https://srghma.github.io/lean-logic-atlas/. Local dev/builds leave it empty.
const siteBase = (process.env.SITE_BASE ?? '') as '' | `/${string}`;

export default defineConfig({
	plugins: [
		precompile.vite({ runtime: 'arktype' }),
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
				experimental: { async: true }
			},

			// Fully static output: every page is prerendered at build time with
			// the SQLite catalogue payload embedded, so the site can be served
			// from GitHub Pages (see `just publish`). The /open-local endpoint
			// spawns a local IDE and only exists on the dev server, so it is
			// intentionally left out of the static build.
			adapter: adapter({ strict: false }),
			paths: {
				base: siteBase
			},
			experimental: { remoteFunctions: true, forkPreloads: true }
		})
	]
});
