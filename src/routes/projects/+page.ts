// /projects shows the first project in the list.
import { list, load_page } from '#lib/content.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	const first = list('projects')[0];
	return {
		title: first?.title ?? 'Projects',
		slug: first?.slug,
		Content: first ? await load_page('projects', first.slug) : undefined
	};
};
