import { beritaList } from '#lib/data/berita.ts';

export const prerender = 'auto';

export function entries() {
        return beritaList.map((item) => ({ slug: item.slug }));
}

