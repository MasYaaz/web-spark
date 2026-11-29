// import sql from '#lib/server/db.ts';
// import type { PageServerLoad } from './$types';

// export const load: PageServerLoad = async () => {
// 	try {
// 		const agendas = await sql`
// 			SELECT
// 				a.id,
// 				a.title,
// 				a.slug,
// 				a.excerpt,
// 				a.cover_image_url,
// 				a.published_at,
// 				c.name AS category_name
// 			FROM articles a
// 			LEFT JOIN categories c ON a.category_id = c.id
// 			WHERE a.status = 'published'
// 			ORDER BY a.published_at DESC NULLS LAST, a.created_at DESC
// 			LIMIT 3;
// 		`;

// 		return {
// 			agendas
// 		};
// 	} catch (error) {
// 		console.error('Gagal memuat agenda beranda:', error);
// 		return {
// 			agendas: []
// 		};
// 	}
// };
