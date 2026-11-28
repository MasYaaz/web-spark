import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import sql from '#lib/server/db.ts';

interface ArticleListRow {
	id: string;
	title: string;
	slug: string;
	status: 'published' | 'draft';
	published_at: Date | null;
	created_at: Date;
	category_name: string | null;
	author_name: string | null;
}

function getFormString(formData: FormData, key: string): string {
	const value = formData.get(key);
	return typeof value === 'string' ? value : '';
}

export const load: PageServerLoad = async () => {
	try {
		const articles = await sql<ArticleListRow[]>`
			SELECT
				a.id,
				a.title,
				a.slug,
				a.status,
				a.published_at,
				a.created_at,
				c.name AS category_name,
				ad.username AS author_name
			FROM articles a
			LEFT JOIN categories c ON a.category_id = c.id
			LEFT JOIN admins ad ON a.author_id = ad.id
			ORDER BY a.created_at DESC;
		`;

		return { articles };
	} catch (error) {
		console.error('Gagal memuat daftar agenda:', error);
		return { articles: [] };
	}
};

export const actions: Actions = {
	delete: async ({ request }) => {
		const formData = await request.formData();
		const id = getFormString(formData, 'id').trim();

		if (!id) {
			return fail(400, { error: 'ID agenda tidak valid.' });
		}

		try {
			await sql`DELETE FROM articles WHERE id = ${id};`;
			return { success: true };
		} catch (error) {
			console.error('Gagal menghapus agenda:', error);
			return fail(500, { error: 'Gagal menghapus agenda dari database.' });
		}
	}
};
