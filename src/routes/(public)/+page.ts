import { redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = () => {
	// di production pake 308 / 302
	redirect(308, '/beranda');
};
