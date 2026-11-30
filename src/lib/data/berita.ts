import type { Component } from 'svelte';

export type BeritaCategory = 'Prestasi' | 'Pengumuman' | 'Liputan' | 'Artikel Teknis';

export interface BeritaFrontmatter {
	category: BeritaCategory;
	title: string;
	publishedAt: string;
	author: string;
	readTime: string;
	cover?: string;
	excerpt: string;
}

export interface BeritaItem extends BeritaFrontmatter {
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

function resolveStaticAsset(folder: string, file?: string): string {
	if (!file) return '';
	if (file.startsWith('/') || file.startsWith('http://') || file.startsWith('https://')) {
		return file;
	}
	return `/images/${folder}/${file}`;
}

export const beritaCategories: BeritaCategory[] = [
	'Prestasi',
	'Pengumuman',
	'Liputan',
	'Artikel Teknis'
];

export const beritaList: BeritaItem[] = Object.entries(markdownFiles)
	.map(([path, mod]) => {
		const slug =
			path
				.split('/')
				.pop()
				?.replace(/\.svx$/, '') ?? '';
		return {
			...mod.metadata,
			slug,
			coverUrl: resolveStaticAsset('berita', mod.metadata.cover),
			component: mod.default
		};
	})
	.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
