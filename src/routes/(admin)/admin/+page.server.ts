import { redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import sql from '#lib/server/db.ts';

interface ArticleStatsRow {
	total_articles: number;
	published_articles: number;
	draft_articles: number;
}

interface CategoryStatsRow {
	total_categories: number;
}

interface AdminStatsRow {
	total_admins: number;
}

interface RecentArticleRow {
	id: string;
	title: string;
	slug: string;
	status: 'published' | 'draft';
	published_at: Date | null;
	created_at: Date;
	category_name: string | null;
	author_name: string | null;
}

interface MonthlyStatRow {
	month_label: string;
	month_date: Date;
	count: number;
}

export const load: PageServerLoad = async () => {
	try {
		const [statsRow] = await sql<ArticleStatsRow[]>`
			SELECT
				COUNT(*)::int AS total_articles,
				COUNT(*) FILTER (WHERE status = 'published')::int AS published_articles,
				COUNT(*) FILTER (WHERE status = 'draft')::int AS draft_articles
			FROM articles;
		`;

		const [categoryRow] = await sql<CategoryStatsRow[]>`
			SELECT COUNT(*)::int AS total_categories FROM categories;
		`;

		const [adminRow] = await sql<AdminStatsRow[]>`
			SELECT COUNT(*)::int AS total_admins FROM admins;
		`;

		const recentArticles = await sql<RecentArticleRow[]>`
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
			ORDER BY a.created_at DESC
			LIMIT 5;
		`;

		const monthlyStats = await sql<MonthlyStatRow[]>`
			SELECT
				TO_CHAR(DATE_TRUNC('month', created_at), 'Mon') AS month_label,
				DATE_TRUNC('month', created_at) AS month_date,
				COUNT(*)::int AS count
			FROM articles
			WHERE created_at >= DATE_TRUNC('month', NOW()) - INTERVAL '5 months'
			GROUP BY month_date, month_label
			ORDER BY month_date ASC;
		`;

		return {
			stats: {
				totalArticles: statsRow?.total_articles ?? 0,
				publishedArticles: statsRow?.published_articles ?? 0,
				draftArticles: statsRow?.draft_articles ?? 0,
				totalCategories: categoryRow?.total_categories ?? 0,
				totalAdmins: adminRow?.total_admins ?? 0
			},
			recentArticles,
			monthlyStats
		};
	} catch (error) {
		console.error('Dashboard load error:', error);
		return {
			stats: {
				totalArticles: 0,
				publishedArticles: 0,
				draftArticles: 0,
				totalCategories: 0,
				totalAdmins: 0
			},
			recentArticles: [],
			monthlyStats: []
		};
	}
};

export const actions: Actions = {
	logout: ({ cookies }) => {
		cookies.delete('spark_admin_session', { path: '/' });
		redirect(303, '/login');
	}
};
