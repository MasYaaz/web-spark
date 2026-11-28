<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	interface ArticleDetail {
		id?: string;
		title: string;
		slug: string;
		excerpt?: string | null;
		content?: string | null;
		cover_image_url?: string | null;
		published_at: string | Date | null;
		category_name?: string | null;
		author_name?: string | null;
	}

	interface GalleryItem {
		id: string;
		image_url: string;
		caption?: string | null;
	}

	let { data }: { data: { article: ArticleDetail | null; galleries: GalleryItem[] } } = $props();

	// Fallback jika slug belum ada di DB (untuk preview desain)
	const displayArticle = $derived.by((): ArticleDetail => {
		if (data?.article) return data.article;

		const rawTitle = page.params.slug
			? page.params.slug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())
			: 'Workshop UI/UX dengan Figma';

		return {
			title: rawTitle,
			slug: page.params.slug ?? 'workshop-ui-ux-dengan-figma',
			category_name: 'WORKSHOP',
			excerpt:
				'Belajar membuat desain antarmuka dari nol sampai prototype interaktif bersama mentor.',
			content:
				'Kegiatan ini membahas dasar UI/UX, riset pengguna ringan, wireframe, komponen dan design system, hingga prototype interaktif di Figma. Cocok untuk pemula maupun anggota yang ingin memperdalam pembuatan produk digital.',
			published_at: '2026-11-21T09:00:00Z',
			author_name: 'Pengurus SPARK'
		};
	});

	function formatFullDate(dateInput: string | Date | null) {
		const date = dateInput ? new Date(dateInput) : new Date();
		return date.toLocaleDateString('id-ID', {
			weekday: 'long',
			day: 'numeric',
			month: 'short',
			year: 'numeric'
		});
	}
</script>

<svelte:head>
	<title>{displayArticle.title} — SPARK</title>
</svelte:head>

<!-- ==========================================================================
     1. HERO HEADER (DARK)
     ========================================================================== -->
<section class="bg-black-950 pt-10 pb-16 text-white lg:pt-16 lg:pb-20">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
			<div class="lg:col-span-8">
				<!-- Breadcrumb -->
				<nav
					class="mb-6 flex flex-wrap items-center gap-2 text-xs text-gray-400"
					aria-label="Breadcrumb"
				>
					<a href={resolve('/(public)/beranda')} class="transition-colors hover:text-white">
						Beranda
					</a>
					<span>/</span>
					<a href={resolve('/(public)/agenda')} class="transition-colors hover:text-white">
						Agenda
					</a>
					<span>/</span>
					<span class="text-gray-200">{displayArticle.title}</span>
				</nav>

				<span class="text-label-caps text-red-500">
					{displayArticle.category_name || 'KEGIATAN'}
				</span>

				<h1 class="text-heading-1 sm:text-display-xl mt-3 text-white">
					{displayArticle.title}
				</h1>

				{#if displayArticle.excerpt}
					<p class="text-body-l mt-5 max-w-2xl text-gray-200">
						{displayArticle.excerpt}
					</p>
				{/if}
			</div>

			<!-- Right 3D Cube Accent -->
			<div class="hidden justify-end lg:col-span-4 lg:flex" aria-hidden="true">
				<svg class="h-36 w-36 drop-shadow-[0_25px_35px_rgba(225,29,46,0.4)]" viewBox="0 0 200 200">
					<polygon points="100,20 175,62 100,104 25,62" fill="#FF3B47" />
					<polygon points="25,62 100,104 100,185 25,143" fill="#E11D2E" />
					<polygon points="175,62 100,104 100,185 175,143" fill="#9F121E" />
				</svg>
			</div>
		</div>
	</div>
</section>

<!-- ==========================================================================
     2. KONTEN ARTIKEL & SIDEBAR INFORMASI (WHITE)
     ========================================================================== -->
<section class="bg-white py-12 lg:py-20">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
			<!-- Left Main Article Content -->
			<div class="lg:col-span-8">
				<!-- Cover Banner -->
				<div
					class="flex h-64 w-full items-center justify-center overflow-hidden rounded-3xl bg-linear-to-br from-black-950 via-black-900 to-red-900 sm:h-80"
				>
					{#if displayArticle.cover_image_url}
						<img
							src={displayArticle.cover_image_url}
							alt={displayArticle.title}
							class="h-full w-full object-cover"
						/>
					{:else}
						<svg class="h-32 w-32 drop-shadow-2xl" viewBox="0 0 200 200">
							<polygon points="100,20 175,62 100,104 25,62" fill="#FF3B47" />
							<polygon points="25,62 100,104 100,185 25,143" fill="#E11D2E" />
							<polygon points="175,62 100,104 100,185 175,143" fill="#9F121E" />
						</svg>
					{/if}
				</div>

				<!-- Article Body -->
				<div class="mt-10">
					<h2 class="text-heading-3 text-black-950">Tentang Kegiatan</h2>
					<div
						class="text-body-m mt-4 space-y-4 leading-relaxed whitespace-pre-line text-black-700"
					>
						{displayArticle.content || displayArticle.excerpt}
					</div>
				</div>

				<!-- Galeri Dokumentasi (Jika ada di tabel article_galleries) -->
				{#if data?.galleries?.length > 0}
					<div class="mt-12 border-t border-gray-200 pt-10">
						<h2 class="text-heading-3 text-black-950">Galeri Dokumentasi</h2>
						<div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
							{#each data.galleries as photo (photo.id)}
								<figure class="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
									<img
										src={photo.image_url}
										alt={photo.caption || displayArticle.title}
										class="h-52 w-full object-cover"
									/>
									{#if photo.caption}
										<figcaption class="px-4 py-3 text-xs text-gray-600">
											{photo.caption}
										</figcaption>
									{/if}
								</figure>
							{/each}
						</div>
					</div>
				{/if}
			</div>

			<!-- Right Sidebar Info Card -->
			<aside class="lg:col-span-4">
				<div class="sticky top-28 rounded-3xl border border-gray-200 bg-gray-50 p-7">
					<h3 class="text-heading-4 text-black-950">Informasi Acara</h3>

					<dl class="mt-5 divide-y divide-gray-200 text-sm">
						<div class="flex items-center justify-between py-3.5">
							<dt class="text-gray-600">Tanggal</dt>
							<dd class="font-medium text-black-950">
								{formatFullDate(displayArticle.published_at)}
							</dd>
						</div>
						<div class="flex items-center justify-between py-3.5">
							<dt class="text-gray-600">Kategori</dt>
							<dd class="font-medium text-black-950">
								{displayArticle.category_name || 'Kegiatan'}
							</dd>
						</div>
						<div class="flex items-center justify-between py-3.5">
							<dt class="text-gray-600">Dipublikasikan oleh</dt>
							<dd class="font-medium text-black-950">
								{displayArticle.author_name || 'Admin SPARK'}
							</dd>
						</div>
					</dl>

					<div class="mt-7 space-y-3">
						<a
							href="https://discord.com"
							target="_blank"
							rel="noopener noreferrer"
							class="block w-full rounded-full bg-red-600 px-6 py-3.5 text-center text-sm font-medium text-white transition-colors hover:bg-red-700"
						>
							Tanya &amp; Daftar di Discord
						</a>
						<a
							href={resolve('/(public)/agenda')}
							class="block w-full rounded-full border border-black-950 px-6 py-3 text-center text-sm font-medium text-black-950 transition-colors hover:bg-black-950 hover:text-white"
						>
							&larr; Kembali ke Agenda
						</a>
					</div>
				</div>
			</aside>
		</div>
	</div>
</section>
