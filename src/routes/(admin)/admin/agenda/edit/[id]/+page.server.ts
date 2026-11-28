import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import sql from '#lib/server/db.ts';

interface ArticleEditRow {
	title: string;
	excerpt: string | null;
	content: string;
	cover_image_url: string | null;
	category_id: string | null;
	status: 'published' | 'draft';
	published_at: Date | null;
}

interface CategoryRow {
	id: string;
	name: string;
}

function getFormString(formData: FormData, key: string): string {
	const value = formData.get(key);
	return typeof value === 'string' ? value : '';
}

export const load: PageServerLoad = async ({ params }) => {
	try {
		const [[article], categories] = await Promise.all([
			sql<ArticleEditRow[]>`
				SELECT title, excerpt, content, cover_image_url, category_id, status, published_at
				FROM articles
				WHERE id = ${params.id}
				LIMIT 1;
			`,
			sql<CategoryRow[]>`SELECT id, name FROM categories ORDER BY name ASC;`
		]);

		if (!article) {
			error(404, 'Agenda tidak ditemukan.');
		}

		return { article, categories };
	} catch (err) {
		if (err && typeof err === 'object' && 'status' in err) throw err;
		console.error('Gagal memuat detail edit agenda:', err);
		error(500, 'Gagal memuat data agenda.');
	}
};

export const actions: Actions = {
	default: async ({ request, params }) => {
		const formData = await request.formData();
		const title = getFormString(formData, 'title').trim();
		const categoryId = getFormString(formData, 'category_id').trim() || null;
		const excerpt = getFormString(formData, 'excerpt').trim();
		const content = getFormString(formData, 'content').trim();
		const coverImageUrl = getFormString(formData, 'cover_image_url').trim() || null;
		const status = getFormString(formData, 'status') === 'published' ? 'published' : 'draft';
		const publishedAtInput = getFormString(formData, 'published_at').trim();

		if (!title || !content) {
			return fail(400, { error: 'Judul dan isi konten agenda wajib diisi.' });
		}

		const publishedAt = publishedAtInput
			? new Date(publishedAtInput)
			: status === 'published'
				? new Date()
				: null;

		try {
			await sql`
				UPDATE articles
				SET
					title = ${title},
					category_id = ${categoryId},
					excerpt = ${excerpt || null},
					content = ${content},
					cover_image_url = ${coverImageUrl},
					status = ${status},
					published_at = ${publishedAt},
					updated_at = NOW()
				WHERE id = ${params.id};
			`;
		} catch (err) {
			console.error('Gagal memperbarui agenda:', err);
			return fail(500, { error: 'Gagal menyimpan perubahan agenda.' });
		}

		redirect(303, '/admin/agenda');
	}
};
