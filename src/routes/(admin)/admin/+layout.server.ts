import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ locals }) => {
	if (!locals.admin) {
		redirect(303, '/login');
	}

	return {
		admin: locals.admin
	};
};
