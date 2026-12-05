import { page_data } from '@mdsvex/plugin-page-data';
import { external_links } from '@mdsvex/plugin-external-links';
import { toc } from '@mdsvex/plugin-toc';
import { anchors } from '@mdsvex/plugin-anchors';
import { figures } from '@mdsvex/plugin-figures';
import { code_blocks } from '@mdsvex/plugin-code-blocks';
import { mdsvex } from 'mdsvex';
import { enhancedImages } from '@sveltejs/enhanced-img';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		mdsvex({
			extensions: ['.md', '.svx'],
			heading_ids: true,
			unwrap_images: true,
			plugins: [
				code_blocks(),
				figures(),
				anchors(),
				toc(),
				external_links(),
				page_data(),
				// :::intro and :::images blocks for project and exhibition pages,
				// rendered by the components in src/lib/markdown/directives.ts
				{
					name: 'entry-layout',
					module: '#lib/markdown/directives.ts',
					directives: { intro: {}, images: {} }
				}
			]
		}),
		enhancedImages(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// Static site: every page is prerendered to plain HTML in /build.
			adapter: adapter({ fallback: '404.html' }),
			paths: {
				// GitHub Pages serves a project repo at username.github.io/<repo-name>.
				// The deploy workflow sets BASE_PATH; leave it empty for local dev or a custom domain.
				base: (process.env.BASE_PATH ?? '') as '' | `/${string}`
			}
		})
	]
});
