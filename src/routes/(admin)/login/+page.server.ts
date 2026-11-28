import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import bcrypt from 'bcryptjs';
import sql from '#lib/server/db.ts';

interface AdminAuthRow {
	id: string;
	username: string;
	password_hash: string;
}

function getFormString(formData: FormData, key: string): string {
	const value = formData.get(key);
	return typeof value === 'string' ? value : '';
}

export const load: PageServerLoad = ({ cookies }) => {
	const session = cookies.get('spark_admin_session');
	if (session) {
		redirect(303, '/admin');
	}
};

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const formData = await request.formData();
		const username = getFormString(formData, 'username').trim();
		const password = getFormString(formData, 'password');
		const rememberMe = formData.get('remember') === 'on';

		if (!username || !password) {
			return fail(400, {
				username,
				error: 'Username dan password wajib diisi.'
			});
		}

		try {
			const [admin] = await sql<AdminAuthRow[]>`
				SELECT id, username, password_hash
				FROM admins
				WHERE username = ${username}
				LIMIT 1;
			`;

			if (!admin) {
				return fail(401, {
					username,
					error: 'Username atau password salah.'
				});
			}

			const isPasswordValid = await bcrypt.compare(password, admin.password_hash);
			if (!isPasswordValid) {
				return fail(401, {
					username,
					error: 'Username atau password salah.'
				});
			}

			cookies.set('spark_admin_session', String(admin.id), {
				path: '/',
				httpOnly: true,
				sameSite: 'lax',
				secure: process.env.NODE_ENV === 'production',
				maxAge: rememberMe ? 60 * 60 * 24 * 30 : 60 * 60 * 8
			});
		} catch (error) {
			console.error('Login error:', error);
			return fail(500, {
				username,
				error: 'Terjadi kesalahan pada server. Coba lagi nanti.'
			});
		}

		redirect(303, '/admin');
	}
};
