// /exhibitions shows the first exhibition in the list.
import { list, load_page } from '#lib/content.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	const first = list('exhibitions')[0];
	return {
		title: first?.title ?? 'Exhibitions',
		slug: first?.slug,
		Content: first ? await load_page('exhibitions', first.slug) : undefined
	};
};
