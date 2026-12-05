// Finds the markdown entries for Projects and Exhibitions.
//
// Each entry is a folder with an index.md and its images:
//   src/content/projects/<slug>/index.md
//   src/content/exhibitions/<slug>/index.md
// The folder name becomes the URL: /projects/<slug>.

import type { Component } from 'svelte';

export type Collection = 'projects' | 'exhibitions';

export interface Entry {
	slug: string;
	title: string;
	/** optional, from the frontmatter; entries are sorted by it, highest first */
	order: number;
}

// Frontmatter only (the ?data query parses the markdown without rendering it).
const data = {
	projects: import.meta.glob<{ metadata?: Record<string, unknown> }>(
		'/src/content/projects/*/index.md',
		{ query: '?data', eager: true }
	),
	exhibitions: import.meta.glob<{ metadata?: Record<string, unknown> }>(
		'/src/content/exhibitions/*/index.md',
		{ query: '?data', eager: true }
	)
};

// The rendered pages, loaded only when a page is opened.
const pages = {
	projects: import.meta.glob<Component>('/src/content/projects/*/index.md', { import: 'default' }),
	exhibitions: import.meta.glob<Component>('/src/content/exhibitions/*/index.md', {
		import: 'default'
	})
};

const slug_of = (path: string) => path.split('/').at(-2)!;

export function list(collection: Collection): Entry[] {
	return Object.entries(data[collection])
		.map(([path, { metadata }]) => ({
			slug: slug_of(path),
			title: String(metadata?.title ?? slug_of(path)),
			order: Number(metadata?.order ?? 0)
		}))
		.sort((a, b) => b.order - a.order || a.title.localeCompare(b.title));
}

export async function load_page(collection: Collection, slug: string) {
	const loader = pages[collection][`/src/content/${collection}/${slug}/index.md`];
	return loader ? await loader() : undefined;
}
