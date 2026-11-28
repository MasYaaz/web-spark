import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import bcrypt from 'bcryptjs';
import sql from '#lib/server/db.ts';

function getFormString(formData: FormData, key: string): string {
	const value = formData.get(key);
	return typeof value === 'string' ? value : '';
}

export const load: PageServerLoad = async ({ params }) => {
	try {
		const [admin] = await sql<{ username: string }[]>`
			SELECT username
			FROM admins
			WHERE id = ${params.id}
			LIMIT 1;
		`;

		if (!admin) {
			error(404, 'Akun admin tidak ditemukan.');
		}

		return { targetAdmin: admin };
	} catch (err) {
		if (err && typeof err === 'object' && 'status' in err) throw err;
		console.error('Gagal memuat akun admin:', err);
		error(500, 'Gagal memuat data akun admin.');
	}
};

export const actions: Actions = {
	default: async ({ request, params }) => {
		const formData = await request.formData();
		const username = getFormString(formData, 'username').trim();
		const newPassword = getFormString(formData, 'password');
		const confirmPassword = getFormString(formData, 'confirm_password');

		if (!username || username.length < 3) {
			return fail(400, { error: 'Username minimal 3 karakter.' });
		}

		if (newPassword && newPassword.length < 6) {
			return fail(400, { error: 'Password baru minimal 6 karakter.' });
		}

		if (newPassword && newPassword !== confirmPassword) {
			return fail(400, { error: 'Konfirmasi password baru tidak cocok.' });
		}

		try {
			const [duplicate] = await sql<{ id: string }[]>`
				SELECT id FROM admins WHERE username = ${username} AND id != ${params.id} LIMIT 1;
			`;
			if (duplicate) {
				return fail(400, { error: 'Username sudah dipakai admin lain.' });
			}

			if (newPassword) {
				const passwordHash = await bcrypt.hash(newPassword, 10);
				await sql`
					UPDATE admins
					SET username = ${username}, password_hash = ${passwordHash}
					WHERE id = ${params.id};
				`;
			} else {
				await sql`
					UPDATE admins
					SET username = ${username}
					WHERE id = ${params.id};
				`;
			}
		} catch (err) {
			console.error('Gagal memperbarui akun admin:', err);
			return fail(500, { error: 'Terjadi kesalahan saat memperbarui akun.' });
		}

		redirect(303, '/admin/akun');
	}
};
