import type { Component } from 'svelte';
import { getAsset } from '#lib/utils/assets.ts';

export type ProyekCategory = 'Internet of Things' | 'Machine Learning' | 'Web & Mobile' | 'UI/UX';
export type ProyekStatus = 'Selesai' | 'Purwarupa' | 'Riset Berjalan';
export type ProyekVisual = 'sphere' | 'ring' | 'cube' | 'cube-dark' | 'sphere-white' | 'cube-white';

export interface ProyekFrontmatter {
	title: string;
	author: string;
	category: ProyekCategory;
	year: string;
	status: ProyekStatus;
	tags: string[];
	summary: string;
	cover?: string;
	gallery?: string[];
	visual?: ProyekVisual;
	members?: string[];
	repoUrl?: `https://${string}`;
	demoUrl?: `https://${string}`;
}

export interface ProyekItem extends ProyekFrontmatter {
	slug: string;
	coverUrl: string;
	galleryUrls: string[];
	component: Component;
}

interface MarkdownModule {
	default: Component;
	metadata: ProyekFrontmatter;
}

const markdownFiles = import.meta.glob<MarkdownModule>('/src/content/proyek/*.svx', {
	eager: true
});

export const proyekCategories: ProyekCategory[] = [
	'Internet of Things',
	'Machine Learning',
	'Web & Mobile',
	'UI/UX'
];

export const proyekList: ProyekItem[] = Object.entries(markdownFiles)
	.map(([path, mod]) => {
		const slug =
			path
				.split('/')
				.pop()
				?.replace(/\.svx$/, '') ?? '';
		const galleryFiles = mod.metadata.gallery ?? [];

		return {
			...mod.metadata,
			slug,
			coverUrl: getAsset('proyek', mod.metadata.cover),
			galleryUrls: galleryFiles.map((file) => getAsset('proyek', file)).filter(Boolean),
			component: mod.default
		};
	})
	.sort((a, b) => Number(b.year) - Number(a.year));
