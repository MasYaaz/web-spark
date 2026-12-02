import type { Component } from 'svelte';
import { extractSlug, getAutoPreviewUrl, resolveStaticAsset } from './utils';

export interface BelajarFrontmatter {
	title: string;
	slug?: string; // opsional, otomatis dari nama file .svx
	tag: string;
	order?: number;
	summary: string;
	description?: string; // fallback kompatibilitas lama
	author: string;
	authorAvatar?: string;
	authorRole?: string;
	cover?: string;
	image_url?: string; // fallback kompatibilitas lama
	coverUrl?: string; // fallback kompatibilitas lama
	repoUrl?: string;
	demoUrl?: string;
	livePreviewUrl?: string; // fallback kompatibilitas lama
}

export interface BelajarItem extends Omit<
	BelajarFrontmatter,
	'description' | 'image_url' | 'livePreviewUrl'
> {
	slug: string;
	coverUrl: string;
	demoUrl?: string;
	component: Component;
}

interface SvxModule {
	default: Component;
	metadata: BelajarFrontmatter;
}

const modules = import.meta.glob<SvxModule>('/src/content/belajar/*.svx', { eager: true });

export const belajarList: BelajarItem[] = Object.entries(modules)
	.map(([filepath, mod]) => {
		const fileSlug = extractSlug(filepath);
		const demoUrl = mod.metadata.demoUrl || mod.metadata.livePreviewUrl;
		const manualCover = resolveStaticAsset(
			'belajar',
			mod.metadata.cover || mod.metadata.image_url || mod.metadata.coverUrl
		);

		return {
			...mod.metadata,
			slug: mod.metadata.slug?.trim() || fileSlug,
			summary: mod.metadata.summary ?? mod.metadata.description ?? '',
			coverUrl: manualCover || getAutoPreviewUrl(demoUrl),
			authorAvatar: resolveStaticAsset('anggota', mod.metadata.authorAvatar),
			demoUrl,
			component: mod.default
		};
	})
	.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export function getAllBelajar(): BelajarItem[] {
	return belajarList;
}

export function getBelajarBySlug(slug: string): BelajarItem | undefined {
	return belajarList.find((item) => item.slug === slug);
}
