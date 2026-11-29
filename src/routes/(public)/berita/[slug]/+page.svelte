<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { beritaList } from '#lib/data/berita.ts';
	import { ArrowLeft, Calendar, Clock, Share2, User } from '@lucide/svelte';

	let copied = $state(false);

	const article = $derived(beritaList.find((item) => item.slug === page.params.slug));

	const relatedBerita = $derived(
		beritaList.filter((item) => item.slug !== page.params.slug).slice(0, 3)
	);

	function formatFullDate(dateInput: string) {
		const date = new Date(dateInput);
		return date.toLocaleDateString('id-ID', {
			day: 'numeric',
			month: 'long',
			year: 'numeric'
		});
	}

	async function copyLink() {
		if (typeof window === 'undefined') return;
		await navigator.clipboard.writeText(window.location.href);
		copied = true;
		setTimeout(() => {
			copied = false;
		}, 2000);
	}
</script>

<svelte:head>
	<title>{article ? `${article.title} | Berita SPARK` : 'Berita Tidak Ditemukan | SPARK'}</title>
	<meta
		name="description"
		content={article?.excerpt ??
			'Berita dan liputan kegiatan komunitas SPARK Sistem Informasi UINSA.'}
	/>
</svelte:head>

{#if article}
	<!-- ==========================================================================
	1. HEADER ARTIKEL (DARK)
	     ========================================================================== -->
	<section class="relative overflow-hidden bg-black-950 pt-10 pb-16 text-white lg:pt-14 lg:pb-20">
		<div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
			<!-- Breadcrumb -->
			<nav
				class="mb-6 flex flex-wrap items-center gap-2 text-xs text-gray-400"
				aria-label="Breadcrumb"
			>
				<a href={resolve('/(public)/beranda')} class="transition-colors hover:text-white">
					Beranda
				</a>
				<span>/</span>
				<a href={resolve('/(public)/berita')} class="transition-colors hover:text-white">
					Berita
				</a>
				<span>/</span>
				<span class="line-clamp-1 text-gray-200">{article.title}</span>
			</nav>

			<span
				class="text-label-caps inline-flex rounded-full bg-red-600 px-3 py-1 text-[10px] font-bold text-white"
			>
				{article.category}
			</span>

			<h1 class="text-heading-1 sm:text-display-l mt-4 text-white">
				{article.title}
			</h1>

			<div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-300">
				<span class="inline-flex items-center gap-1.5">
					<User class="h-3.5 w-3.5 text-red-500" />
					{article.author}
				</span>
				<span class="inline-flex items-center gap-1.5">
					<Calendar class="h-3.5 w-3.5 text-red-500" />
					{formatFullDate(article.publishedAt)}
				</span>
				<span class="inline-flex items-center gap-1.5">
					<Clock class="h-3.5 w-3.5 text-red-500" />
					{article.readTime}
				</span>
			</div>
		</div>
	</section>

	<!-- ==========================================================================
	2. ISI ARTIKEL (WHITE)
	     ========================================================================== -->
	<article class="bg-white py-12 lg:py-16">
		<div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
			{#if article.coverUrl}
				<figure class="mb-10 overflow-hidden rounded-3xl border border-gray-200 bg-black-950">
					<img src={article.coverUrl} alt={article.title} class="max-h-115 w-full object-cover" />
				</figure>
			{/if}

			<!-- Lead / Ringkasan -->
			<p class="border-l-4 border-red-600 pl-5 text-lg leading-relaxed font-medium text-black-900">
				{article.excerpt}
			</p>

			<!-- Blok Konten Terstruktur -->
			<div class="mt-8 space-y-6 text-base leading-relaxed text-gray-700">
				{#each article.blocks as block, idx (idx)}
					{#if block.type === 'paragraph'}
						<p>{block.text}</p>
					{:else if block.type === 'heading'}
						<h2 class="text-heading-3 pt-4 text-black-950">
							{block.text}
						</h2>
					{:else if block.type === 'quote'}
						<blockquote
							class="my-6 rounded-2xl border border-gray-200 bg-gray-50 p-6 text-black-900 italic"
						>
							<p>“{block.text}”</p>
							{#if block.author}
								<footer class="mt-2 text-xs font-semibold text-gray-600 not-italic">
									— {block.author}
								</footer>
							{/if}
						</blockquote>
					{:else if block.type === 'image' && block.url}
						<figure class="my-8 overflow-hidden rounded-2xl border border-gray-200">
							<img
								src={block.url}
								alt={block.caption ?? article.title}
								class="w-full object-cover"
							/>
							{#if block.caption}
								<figcaption class="bg-gray-50 px-4 py-2.5 text-center text-xs text-gray-500">
									{block.caption}
								</figcaption>
							{/if}
						</figure>
					{/if}
				{/each}
			</div>

			<!-- Footer Artikel: Kembali & Salin Tautan -->
			<div
				class="mt-12 flex flex-col items-start justify-between gap-4 border-t border-gray-200 pt-6 sm:flex-row sm:items-center"
			>
				<a
					href={resolve('/(public)/berita')}
					class="inline-flex items-center gap-2 text-sm font-medium text-black-950 transition-colors hover:text-red-600"
				>
					<ArrowLeft class="h-4 w-4" />
					Kembali ke semua berita
				</a>

				<button
					type="button"
					onclick={copyLink}
					class="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-xs font-semibold text-black-950 transition-colors hover:border-black-950"
				>
					<Share2 class="h-3.5 w-3.5" />
					{copied ? 'Tautan tersalin!' : 'Salin tautan berita'}
				</button>
			</div>
		</div>
	</article>

	<!-- ==========================================================================
	3. BERITA TERKAIT (LIGHT GRAY)
	     ========================================================================== -->
	{#if relatedBerita.length > 0}
		<section class="border-t border-gray-200/80 bg-gray-50 py-14">
			<div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
				<div class="flex items-center justify-between">
					<div>
						<span class="text-label-caps text-red-600">Bacaan Lainnya</span>
						<h2 class="text-heading-3 mt-1 text-black-950">Berita &amp; liputan terbaru.</h2>
					</div>
					<a
						href={resolve('/(public)/berita')}
						class="text-sm font-medium text-red-600 hover:text-red-700"
					>
						Lihat semua &rarr;
					</a>
				</div>

				<div class="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
					{#each relatedBerita as item (item.slug)}
						<a
							href="{resolve('/(public)/berita')}/{item.slug}"
							class="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-red-600/40 hover:shadow-md"
						>
							<div>
								<span class="text-label-caps text-[10px] text-red-600">{item.category}</span>
								<h3
									class="text-heading-4 mt-2 line-clamp-2 text-black-950 transition-colors group-hover:text-red-600"
								>
									{item.title}
								</h3>
							</div>
							<p class="mt-4 text-xs text-gray-500">
								{formatFullDate(item.publishedAt)} &bull; {item.readTime}
							</p>
						</a>
					{/each}
				</div>
			</div>
		</section>
	{/if}
{:else}
	<!-- State Jika Slug Tidak Ditemukan -->
	<section class="bg-gray-50 py-24">
		<div class="mx-auto max-w-xl px-4 text-center">
			<span class="text-label-caps text-red-600">404 • Berita Tidak Ditemukan</span>
			<h1 class="text-heading-2 mt-3 text-black-950">Artikel berita tidak tersedia.</h1>
			<p class="mt-3 text-sm text-gray-600">
				Tautan berita mungkin sudah berubah atau belum dipublikasikan.
			</p>
			<a
				href={resolve('/(public)/berita')}
				class="mt-7 inline-flex items-center gap-2 rounded-full bg-black-950 px-6 py-3 text-sm font-medium text-white hover:bg-black-800"
			>
				<ArrowLeft class="h-4 w-4" />
				Kembali ke Daftar Berita
			</a>
		</div>
	</section>
{/if}
