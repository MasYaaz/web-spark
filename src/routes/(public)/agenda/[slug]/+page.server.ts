// import sql from '#lib/server/db.ts';
// import type { PageServerLoad } from './$types';

// interface ArticleRow {
// 	id: string;
// 	title: string;
// 	slug: string;
// 	excerpt: string | null;
// 	content: string;
// 	cover_image_url: string | null;
// 	published_at: Date | null;
// 	category_name: string | null;
// 	author_name: string | null;
// }

// interface GalleryRow {
// 	id: string;
// 	image_url: string;
// 	caption: string | null;
// 	display_order: number;
// }

// export const load: PageServerLoad = async ({ params }) => {
// 	try {
// 		const [article] = await sql<ArticleRow[]>`
// 			SELECT
// 				a.id,
// 				a.title,
// 				a.slug,
// 				a.excerpt,
// 				a.content,
// 				a.cover_image_url,
// 				a.published_at,
// 				c.name AS category_name,
// 				ad.username AS author_name
// 			FROM articles a
// 			LEFT JOIN categories c ON a.category_id = c.id
// 			LEFT JOIN admins ad ON a.author_id = ad.id
// 			WHERE a.slug = ${params.slug} AND a.status = 'published'
// 			LIMIT 1;
// 		`;

// 		if (!article) {
// 			return { article: null, galleries: [] };
// 		}

// 		const galleries = await sql<GalleryRow[]>`
// 			SELECT id, image_url, caption, display_order
// 			FROM article_galleries
// 			WHERE article_id = ${article.id}
// 			ORDER BY display_order ASC;
// 		`;

// 		return {
// 			article,
// 			galleries
// 		};
// 	} catch (error) {
// 		console.error('Gagal memuat detail agenda:', error);
// 		return {
// 			article: null,
// 			galleries: []
// 		};
// 	}
// };
