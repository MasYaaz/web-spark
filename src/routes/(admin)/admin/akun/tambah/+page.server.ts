import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';
import bcrypt from 'bcryptjs';
import sql from '#lib/server/db.ts';

function getFormString(formData: FormData, key: string): string {
	const value = formData.get(key);
	return typeof value === 'string' ? value : '';
}

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		const username = getFormString(formData, 'username').trim();
		const password = getFormString(formData, 'password');
		const confirmPassword = getFormString(formData, 'confirm_password');

		if (!username || username.length < 3) {
			return fail(400, { username, error: 'Username minimal 3 karakter.' });
		}

		if (!password || password.length < 6) {
			return fail(400, { username, error: 'Password minimal 6 karakter.' });
		}

		if (password !== confirmPassword) {
			return fail(400, { username, error: 'Konfirmasi password tidak cocok.' });
		}

		try {
			const [existing] = await sql<{ id: string }[]>`
				SELECT id FROM admins WHERE username = ${username} LIMIT 1;
			`;
			if (existing) {
				return fail(400, { username, error: 'Username sudah terdaftar. Gunakan username lain.' });
			}

			const passwordHash = await bcrypt.hash(password, 10);

			await sql`
				INSERT INTO admins (username, password_hash)
				VALUES (${username}, ${passwordHash});
			`;
		} catch (error) {
			console.error('Gagal menambah akun admin:', error);
			return fail(500, { username, error: 'Terjadi kesalahan saat menyimpan akun admin.' });
		}

		redirect(303, '/admin/akun');
	}
};
