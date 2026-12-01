import type { Component } from 'svelte';

export interface BelajarFrontmatter {
	title: string;
	slug: string;
	tag: string;
	order?: number;
	description: string;
	author: string;
	authorAvatar?: string;
	authorRole?: string;
	image_url?: string;
	coverUrl?: string;
	repoUrl?: string;
	livePreviewUrl?: string;
}

export interface BelajarItem extends BelajarFrontmatter {
	resolvedCoverUrl: string;
	component: Component;
}

interface SvxModule {
	default: Component;
	metadata: BelajarFrontmatter;
}

const modules = import.meta.glob<SvxModule>('/src/content/belajar/*.svx', { eager: true });

export function getAutoPreviewUrl(url?: string): string {
	if (!url) return '';
	return `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1280&h=800`;
}

export function getAllBelajar(): BelajarItem[] {
	return Object.entries(modules)
		.map(([filepath, mod]) => {
			const fallbackSlug =
				filepath
					.split('/')
					.pop()
					?.replace(/\.svx$/, '') ?? '';

			const manualImage = mod.metadata.image_url?.trim() || mod.metadata.coverUrl?.trim();

			const resolvedCoverUrl = manualImage || getAutoPreviewUrl(mod.metadata.livePreviewUrl);

			return {
				...mod.metadata,
				slug: mod.metadata.slug || fallbackSlug,
				resolvedCoverUrl,
				component: mod.default
			};
		})
		.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export function getBelajarBySlug(slug: string): BelajarItem | undefined {
	return getAllBelajar().find((item) => item.slug === slug);
}
