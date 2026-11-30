import { beritaList } from '#lib/data/berita.ts';

export const prerender = true;

export function entries() {
	return beritaList.map((item) => ({ slug: item.slug }));
}
