import type { Component } from 'svelte';
import { extractSlug, resolveStaticAsset } from './utils';

export type BeritaCategory = 'Prestasi' | 'Pengumuman' | 'Liputan' | 'Artikel Teknis';

export interface BeritaFrontmatter {
	category: BeritaCategory;
	title: string;
	publishedAt: string;
	author: string;
	readTime: string;
	cover?: string;
	summary: string;
	excerpt?: string; // fallback kompatibilitas lama
}

export interface BeritaItem extends Omit<BeritaFrontmatter, 'excerpt'> {
	slug: string;
	coverUrl: string;
	component: Component;
}

interface MarkdownModule {
	default: Component;
	metadata: BeritaFrontmatter;
}

const markdownFiles = import.meta.glob<MarkdownModule>('/src/content/berita/*.svx', {
	eager: true
});

export const beritaCategories: BeritaCategory[] = [
	'Prestasi',
	'Pengumuman',
	'Liputan',
	'Artikel Teknis'
];

export const beritaList: BeritaItem[] = Object.entries(markdownFiles)
	.map(([path, mod]) => {
		const slug = extractSlug(path);
		return {
			...mod.metadata,
			slug,
			summary: mod.metadata.summary ?? mod.metadata.excerpt ?? '',
			coverUrl: resolveStaticAsset('berita', mod.metadata.cover),
			component: mod.default
		};
	})
	.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
