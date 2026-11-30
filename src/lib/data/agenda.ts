import type { Component } from 'svelte';

export type AgendaCategory = 'Workshop' | 'Seminar' | 'Lomba' | 'Pengumuman';
export type AgendaStatus = 'Mendatang' | 'Berlangsung' | 'Selesai';

export interface AgendaFrontmatter {
	category: AgendaCategory;
	status: AgendaStatus;
	title: string;
	date: string;
	time: string;
	location: string;
	cover?: string;
	summary: string;
	description?: string[];
	registrationUrl?: string;
	registrationLabel?: string;
	discordUrl?: string; // fallback kompatibilitas lama
	speaker?: string;
}

export interface AgendaItem extends Omit<AgendaFrontmatter, 'description' | 'discordUrl'> {
	slug: string;
	coverUrl: string;
	description: string[];
	component: Component;
}

interface MarkdownModule {
	default: Component;
	metadata: AgendaFrontmatter;
}

const markdownFiles = import.meta.glob<MarkdownModule>('/src/content/agenda/*.svx', {
	eager: true
});

function resolveStaticAsset(folder: string, file?: string): string {
	if (!file) return '';
	if (file.startsWith('/') || file.startsWith('http://') || file.startsWith('https://')) {
		return file;
	}
	return `/images/${folder}/${file}`;
}

export const agendaCategories: AgendaCategory[] = ['Workshop', 'Seminar', 'Lomba', 'Pengumuman'];

export const agendaList: AgendaItem[] = Object.entries(markdownFiles)
	.map(([path, mod]) => {
		const slug =
			path
				.split('/')
				.pop()
				?.replace(/\.svx$/, '') ?? '';

		const registrationUrl = mod.metadata.registrationUrl || mod.metadata.discordUrl;

		return {
			...mod.metadata,
			slug,
			coverUrl: resolveStaticAsset('agenda', mod.metadata.cover),
			description: mod.metadata.description ?? [],
			registrationUrl,
			registrationLabel:
				mod.metadata.registrationLabel || (registrationUrl ? 'Daftar Sekarang' : undefined),
			component: mod.default
		};
	})
	.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
