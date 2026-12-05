import { error } from '@sveltejs/kit';
import { list, load_page } from '#lib/content.ts';
import type { EntryGenerator, PageLoad } from './$types';

// Tells the prerenderer which pages to build: one per markdown file.
export const entries: EntryGenerator = () => list('exhibitions').map(({ slug }) => ({ slug }));

export const load: PageLoad = async ({ params }) => {
	const entry = list('exhibitions').find((e) => e.slug === params.slug);
	if (!entry) error(404, 'Not found');
	return {
		title: entry.title,
		slug: entry.slug,
		Content: await load_page('exhibitions', entry.slug)
	};
};
