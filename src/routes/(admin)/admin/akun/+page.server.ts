import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import sql from '#lib/server/db.ts';

interface AdminListRow {
	id: string;
	username: string;
	created_at: Date;
}

function getFormString(formData: FormData, key: string): string {
	const value = formData.get(key);
	return typeof value === 'string' ? value : '';
}

export const load: PageServerLoad = async ({ cookies }) => {
	const currentAdminId = cookies.get('spark_admin_session') ?? '';
	try {
		const admins = await sql<AdminListRow[]>`
			SELECT id, username, created_at
			FROM admins
			ORDER BY created_at ASC;
		`;
		return { admins, currentAdminId };
	} catch (error) {
		console.error('Gagal memuat akun admin:', error);
		return { admins: [], currentAdminId };
	}
};

export const actions: Actions = {
	delete: async ({ request, cookies }) => {
		const formData = await request.formData();
		const targetId = getFormString(formData, 'id').trim();
		const currentAdminId = cookies.get('spark_admin_session');

		if (!targetId) {
			return fail(400, { error: 'ID akun admin tidak valid.' });
		}

		if (targetId === currentAdminId) {
			return fail(400, { error: 'Kamu tidak dapat menghapus akun yang sedang digunakan login.' });
		}

		try {
			await sql`DELETE FROM admins WHERE id = ${targetId};`;
			return { success: true };
		} catch (error) {
			console.error('Gagal menghapus akun admin:', error);
			return fail(500, { error: 'Gagal menghapus akun admin.' });
		}
	}
};
