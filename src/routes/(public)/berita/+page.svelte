<script lang="ts">
	import { resolve } from '$app/paths';
	import { beritaCategories, beritaList } from '#lib/data/berita.ts';

	let selectedCategory = $state('Semua');
	let searchQuery = $state('');
	let currentPage = $state(1);
	const itemsPerPage = 6;

	const categoryTabs = ['Semua', ...beritaCategories];

	const filteredBerita = $derived.by(() => {
		return beritaList.filter((item) => {
			const matchesCategory =
				selectedCategory === 'Semua' ||
				item.category.toLowerCase() === selectedCategory.toLowerCase();

			const q = searchQuery.trim().toLowerCase();
			const matchesSearch =
				q === '' ||
				item.title.toLowerCase().includes(q) ||
				item.summary.toLowerCase().includes(q) ||
				item.category.toLowerCase().includes(q);

			return matchesCategory && matchesSearch;
		});
	});

	const totalPages = $derived(Math.max(1, Math.ceil(filteredBerita.length / itemsPerPage)));

	const paginatedBerita = $derived.by(() => {
		const start = (currentPage - 1) * itemsPerPage;
		return filteredBerita.slice(start, start + itemsPerPage);
	});

	function selectCategory(cat: string) {
		selectedCategory = cat;
		currentPage = 1;
	}

	function handleSearchInput() {
		currentPage = 1;
	}

	function formatShortDate(dateInput: string) {
		const date = new Date(dateInput);
		return date.toLocaleDateString('id-ID', {
			day: 'numeric',
			month: 'short',
			year: 'numeric'
		});
	}
</script>

<svelte:head>
	<title>Berita &amp; Liputan | SPARK SI UINSA</title>
	<meta
		name="description"
		content="Kabar terbaru, liputan kegiatan, prestasi, dan pengumuman resmi komunitas SPARK Sistem Informasi UINSA."
	/>
</svelte:head>

<!-- ==========================================================================
     1. HERO SECTION (DARK)
     ========================================================================== -->
<section class="relative overflow-hidden bg-black-950 pt-10 pb-16 text-white lg:pt-16 lg:pb-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
			<!-- Left Copy -->
			<div class="lg:col-span-7">
				<nav
					class="mb-6 hidden items-center gap-2 text-xs text-gray-400 sm:flex"
					aria-label="Breadcrumb"
				>
					<a href={resolve('/(public)/beranda')} class="transition-colors hover:text-white">
						Beranda
					</a>
					<span>/</span>
					<span class="text-gray-200">Berita</span>
				</nav>

				<span class="text-label-caps text-red-500">Berita &amp; Pengumuman</span>

				<h1 class="text-heading-1 sm:text-display-xl mt-3 text-white">
					Kabar terbaru dari komunitas.
				</h1>

				<p class="text-body-l mt-5 hidden max-w-xl text-gray-200 sm:block">
					Dokumentasi liputan kegiatan, capaian prestasi anggota, rilis divisi, dan catatan riset
					SPARK.
				</p>
			</div>

			<!-- Right Decorative Article / News Visual (Desktop) -->
			<div class="hidden items-center justify-end lg:col-span-5 lg:flex" aria-hidden="true">
				<div class="relative flex h-68 w-68 items-center justify-center">
					<!-- Ambient Red Glow -->
					<div class="absolute h-56 w-56 rounded-full bg-red-600/25 blur-3xl"></div>

					<!-- Kartu Artikel Lapisan Belakang -->
					<div
						class="absolute h-50 w-46 translate-x-5 -translate-y-3 rotate-6 rounded-3xl border border-white/10 bg-black-900/90 shadow-xl"
					></div>

					<!-- Kartu Artikel Utama -->
					<div
						class="relative flex h-52 w-48 -rotate-3 flex-col justify-between rounded-3xl border border-white/15 bg-linear-to-b from-black-800 to-black-950 p-5 shadow-[0_25px_50px_rgba(225,29,46,0.3)]"
					>
						<!-- Thumbnail Artikel Merah -->
						<div
							class="relative flex h-20 w-full items-end overflow-hidden rounded-2xl bg-linear-to-br from-red-500 via-red-600 to-red-900 p-3 shadow-md shadow-red-600/30"
						>
							<span
								class="rounded-full bg-black-950/70 px-2 py-0.5 text-[9px] font-bold tracking-wider text-white uppercase"
							>
								RILIS
							</span>
						</div>

						<!-- Baris Judul & Paragraf Artikel -->
						<div class="space-y-2.5">
							<div class="h-2.5 w-32 rounded-full bg-white/85"></div>
							<div class="h-2 w-24 rounded-full bg-white/50"></div>
							<div class="space-y-1.5 pt-1">
								<div class="h-1.5 w-full rounded-full bg-white/15"></div>
								<div class="h-1.5 w-5/6 rounded-full bg-white/15"></div>
								<div class="h-1.5 w-2/3 rounded-full bg-red-500/60"></div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- ==========================================================================
     2. FILTER, SEARCH & BERITA GRID (LIGHT GRAY)
     ========================================================================== -->
<section class="bg-gray-50 py-10 lg:py-16">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Filter & Search Controls -->
		<div class="flex flex-col-reverse gap-4 lg:flex-row lg:items-center lg:justify-between">
			<div
				class="-mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0"
			>
				{#each categoryTabs as category (category)}
					<button
						type="button"
						onclick={() => selectCategory(category)}
						class="shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-all {selectedCategory ===
						category
							? 'bg-red-600 text-white shadow-xs'
							: 'border border-gray-200 bg-white text-black-800 hover:border-black-950'}"
					>
						{category}
					</button>
				{/each}
			</div>

			<div class="relative w-full lg:w-80">
				<svg
					class="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-gray-400"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					stroke-width="2"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18a7.5 7.5 0 006.15-3.35z"
					/>
				</svg>
				<input
					type="search"
					bind:value={searchQuery}
					oninput={handleSearchInput}
					placeholder="Cari berita atau liputan..."
					class="w-full rounded-full border border-gray-200 bg-white py-2.5 pr-4 pl-10 text-sm text-black-950 placeholder-gray-400 transition-colors focus:border-red-600 focus:outline-none"
				/>
			</div>
		</div>

		<!-- Berita Grid -->
		{#if paginatedBerita.length > 0}
			<div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
				{#each paginatedBerita as news (news.slug)}
					<article
						class="group flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200/90 bg-white transition-all hover:-translate-y-1 hover:shadow-lg"
					>
						<div>
							{#if news.coverUrl}
								<div class="h-44 w-full overflow-hidden bg-black-950">
									<img
										src={news.coverUrl}
										alt={news.title}
										class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
									/>
								</div>
							{/if}

							<div class="p-7 pb-0">
								<span class="text-label-caps text-red-600">
									{news.category}
								</span>

								<h2 class="text-heading-4 mt-2.5 line-clamp-2 text-black-950">
									{news.title}
								</h2>

								<p class="mt-2.5 line-clamp-3 text-sm leading-relaxed text-gray-600">
									{news.summary}
								</p>

								<p class="mt-4 text-xs text-gray-500">
									{formatShortDate(news.publishedAt)} &bull; {news.readTime}
								</p>
							</div>
						</div>

						<div class="p-7 pt-5">
							<a
								href="{resolve('/(public)/berita')}/{news.slug}"
								class="inline-flex items-center gap-1 text-sm font-medium text-red-600 transition-colors hover:text-red-700"
							>
								Baca selengkapnya <span aria-hidden="true">&rarr;</span>
							</a>
						</div>
					</article>
				{/each}
			</div>

			<!-- Pagination Controls -->
			{#if totalPages > 1}
				<nav class="mt-12 flex items-center justify-center gap-2" aria-label="Navigasi Halaman">
					<button
						type="button"
						disabled={currentPage === 1}
						onclick={() => (currentPage = Math.max(1, currentPage - 1))}
						class="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-sm text-gray-600 transition-colors hover:border-black-950 hover:text-black-950 disabled:cursor-not-allowed disabled:opacity-40"
						aria-label="Halaman sebelumnya"
					>
						&lsaquo;
					</button>

					{#each Array.from({ length: totalPages }, (_, i) => i + 1) as pageNum (pageNum)}
						<button
							type="button"
							onclick={() => (currentPage = pageNum)}
							class="flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors {currentPage ===
							pageNum
								? 'bg-red-600 text-white'
								: 'border border-gray-200 bg-white text-black-800 hover:border-black-950'}"
						>
							{pageNum}
						</button>
					{/each}

					<button
						type="button"
						disabled={currentPage === totalPages}
						onclick={() => (currentPage = Math.min(totalPages, currentPage + 1))}
						class="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-sm text-gray-600 transition-colors hover:border-black-950 hover:text-black-950 disabled:cursor-not-allowed disabled:opacity-40"
						aria-label="Halaman berikutnya"
					>
						&rsaquo;
					</button>
				</nav>
			{/if}
		{:else}
			<div class="mt-12 rounded-2xl border border-gray-200 bg-white py-16 text-center">
				<p class="text-heading-4 text-black-950">Berita tidak ditemukan</p>
				<p class="mt-2 text-sm text-gray-600">
					Coba gunakan kata kunci lain atau pilih kategori "Semua".
				</p>
				<button
					type="button"
					onclick={() => {
						selectedCategory = 'Semua';
						searchQuery = '';
					}}
					class="mt-6 rounded-full bg-black-950 px-6 py-2.5 text-sm font-medium text-white hover:bg-black-800"
				>
					Reset Filter
				</button>
			</div>
		{/if}
	</div>
</section>
