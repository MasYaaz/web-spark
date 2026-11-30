import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { getBelajarBySlug } from '#lib/data/belajar.ts';

export const load: PageLoad = ({ params }) => {
	const modul = getBelajarBySlug(params.slug);

	if (!modul) {
		error(404, 'Modul pembelajaran tidak ditemukan');
	}

	return {
		modul
	};
};
