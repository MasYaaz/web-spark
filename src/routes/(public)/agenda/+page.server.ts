// import sql from '#lib/server/db.ts';
// import type { PageServerLoad } from './$types';

// export const load: PageServerLoad = async () => {
// 	try {
// 		const [articles, categories] = await Promise.all([
// 			sql`
// 				SELECT
// 					a.id,
// 					a.title,
// 					a.slug,
// 					a.excerpt,
// 					a.content,
// 					a.cover_image_url,
// 					a.published_at,
// 					c.name AS category_name,
// 					c.slug AS category_slug
// 				FROM articles a
// 				LEFT JOIN categories c ON a.category_id = c.id
// 				WHERE a.status = 'published'
// 				ORDER BY a.published_at DESC NULLS LAST, a.created_at DESC;
// 			`,
// 			sql`
// 				SELECT id, name, slug
// 				FROM categories
// 				ORDER BY name ASC;
// 			`
// 		]);

// 		return {
// 			articles,
// 			categories
// 		};
// 	} catch (error) {
// 		console.error('Gagal memuat data agenda:', error);
// 		return {
// 			articles: [],
// 			categories: []
// 		};
// 	}
// };
