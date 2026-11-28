import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import sql from '#lib/server/db.ts';

interface CategoryRow {
	id: string;
	name: string;
}

function getFormString(formData: FormData, key: string): string {
	const value = formData.get(key);
	return typeof value === 'string' ? value : '';
}

function slugify(text: string): string {
	return text
		.toLowerCase()
		.trim()
		.replace(/[^\w\s-]/g, '')
		.replace(/[\s_-]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export const load: PageServerLoad = async () => {
	try {
		const categories = await sql<CategoryRow[]>`SELECT id, name FROM categories ORDER BY name ASC;`;
		return { categories };
	} catch (error) {
		console.error('Gagal memuat kategori:', error);
		return { categories: [] };
	}
};

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const formData = await request.formData();
		const title = getFormString(formData, 'title').trim();
		const categoryId = getFormString(formData, 'category_id').trim() || null;
		const excerpt = getFormString(formData, 'excerpt').trim();
		const content = getFormString(formData, 'content').trim();
		const coverImageUrl = getFormString(formData, 'cover_image_url').trim() || null;
		const status = getFormString(formData, 'status') === 'published' ? 'published' : 'draft';
		const publishedAtInput = getFormString(formData, 'published_at').trim();

		if (!title || !content) {
			return fail(400, {
				error: 'Judul dan isi konten agenda wajib diisi.',
				values: { title, categoryId, excerpt, content, coverImageUrl, status, publishedAtInput }
			});
		}

		const baseSlug = slugify(title);
		const slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
		const authorId = cookies.get('spark_admin_session') || null;
		const publishedAt =
			status === 'published'
				? publishedAtInput
					? new Date(publishedAtInput)
					: new Date()
				: publishedAtInput
					? new Date(publishedAtInput)
					: null;

		try {
			await sql`
				INSERT INTO articles (
					title,
					slug,
					excerpt,
					content,
					cover_image_url,
					category_id,
					author_id,
					status,
					published_at
				) VALUES (
					${title},
					${slug},
					${excerpt || null},
					${content},
					${coverImageUrl},
					${categoryId},
					${authorId},
					${status},
					${publishedAt}
				);
			`;
		} catch (error) {
			console.error('Gagal menyimpan agenda baru:', error);
			return fail(500, {
				error: 'Terjadi kesalahan saat menyimpan agenda ke database.',
				values: { title, categoryId, excerpt, content, coverImageUrl, status, publishedAtInput }
			});
		}

		redirect(303, '/admin/agenda');
	}
};
