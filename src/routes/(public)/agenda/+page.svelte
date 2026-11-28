<script lang="ts">
	import { resolve } from '$app/paths';

	interface ArticleItem {
		id?: string;
		title: string;
		slug: string;
		excerpt?: string | null;
		content?: string | null;
		cover_image_url?: string | null;
		published_at: string | Date | null;
		category_name?: string | null;
		category_slug?: string | null;
		location?: string;
	}

	interface CategoryItem {
		id?: string;
		name: string;
		slug: string;
	}

	let { data }: { data: { articles: ArticleItem[]; categories: CategoryItem[] } } = $props();

	// Fallback data jika database masih kosong
	const fallbackAgendas: ArticleItem[] = [
		{
			slug: 'workshop-ui-ux-dengan-figma',
			category_name: 'WORKSHOP',
			title: 'Workshop UI/UX dengan Figma',
			published_at: '2026-11-21T09:00:00Z',
			location: 'Lab Komputer'
		},
		{
			slug: 'seminar-karier-di-dunia-teknologi',
			category_name: 'SEMINAR',
			title: 'Seminar Karier di Dunia Teknologi',
			published_at: '2026-12-05T13:00:00Z',
			location: 'Aula Utama'
		},
		{
			slug: 'spark-hackathon-24-jam',
			category_name: 'LOMBA',
			title: 'SPARK Hackathon 24 Jam',
			published_at: '2026-12-19T08:00:00Z',
			location: 'Gedung Inovasi'
		},
		{
			slug: 'git-github-untuk-pemula',
			category_name: 'WORKSHOP',
			title: 'Git & GitHub untuk Pemula',
			published_at: '2027-01-09T09:00:00Z',
			location: 'Lab Komputer'
		},
		{
			slug: 'sharing-session-karier-backend',
			category_name: 'SEMINAR',
			title: 'Sharing Session Karier Backend',
			published_at: '2027-01-23T14:00:00Z',
			location: 'Online'
		},
		{
			slug: 'open-recruitment-anggota-baru',
			category_name: 'PENGUMUMAN',
			title: 'Open Recruitment Anggota Baru',
			published_at: '2027-02-06T08:00:00Z',
			location: 'Pendaftaran Online'
		}
	];

	const fallbackNews: ArticleItem[] = [
		{
			slug: 'spark-juara-2-di-hackathon-nasional-2026',
			category_name: 'PRESTASI',
			title: 'SPARK Juara 2 di Hackathon Nasional 2026',
			published_at: '2026-10-12T10:00:00Z',
			excerpt: '4 menit baca'
		},
		{
			slug: 'pembukaan-divisi-baru-data-ai',
			category_name: 'PENGUMUMAN',
			title: 'Pembukaan Divisi Baru: Data & AI',
			published_at: '2026-11-28T10:00:00Z',
			excerpt: '3 menit baca'
		},
		{
			slug: 'rekap-workshop-git-60-peserta-hadir',
			category_name: 'LIPUTAN',
			title: 'Rekap Workshop Git: 60 Peserta Hadir',
			published_at: '2026-11-15T10:00:00Z',
			excerpt: '2 menit baca'
		}
	];

	// State Filter, Pencarian & Pagination
	let selectedCategory = $state('Semua');
	let searchQuery = $state('');
	let currentPage = $state(1);
	const itemsPerPage = 6;

	const sourceAgendas = $derived(data?.articles?.length > 0 ? data.articles : fallbackAgendas);

	const categoryTabs = $derived.by(() => {
		if (data?.categories?.length > 0) {
			return ['Semua', ...data.categories.map((c) => c.name)];
		}
		return ['Semua', 'Workshop', 'Seminar', 'Lomba', 'Pengumuman'];
	});

	// Filter berdasarkan kategori & kata kunci
	const filteredAgendas = $derived.by(() => {
		return sourceAgendas.filter((item) => {
			const matchesCategory =
				selectedCategory === 'Semua' ||
				(item.category_name ?? '').toLowerCase() === selectedCategory.toLowerCase();

			const q = searchQuery.trim().toLowerCase();
			const matchesSearch =
				q === '' ||
				item.title.toLowerCase().includes(q) ||
				(item.excerpt ?? '').toLowerCase().includes(q) ||
				(item.category_name ?? '').toLowerCase().includes(q);

			return matchesCategory && matchesSearch;
		});
	});

	const totalPages = $derived(Math.max(1, Math.ceil(filteredAgendas.length / itemsPerPage)));

	const paginatedAgendas = $derived.by(() => {
		const start = (currentPage - 1) * itemsPerPage;
		return filteredAgendas.slice(start, start + itemsPerPage);
	});

	const communityNews = $derived.by(() => {
		if (data?.articles?.length > 0) {
			return data.articles.slice(0, 3);
		}
		return fallbackNews;
	});

	function selectCategory(cat: string) {
		selectedCategory = cat;
		currentPage = 1;
	}

	function handleSearchInput() {
		currentPage = 1;
	}

	function formatBadgeDate(dateInput: string | Date | null) {
		const date = dateInput ? new Date(dateInput) : new Date();
		const day = date.toLocaleDateString('id-ID', { day: '2-digit' });
		const month = date.toLocaleDateString('id-ID', { month: 'short' }).toUpperCase();
		return { day, month };
	}

	function formatFullDate(dateInput: string | Date | null) {
		const date = dateInput ? new Date(dateInput) : new Date();
		return date.toLocaleDateString('id-ID', {
			weekday: 'long',
			day: 'numeric',
			month: 'short',
			year: 'numeric'
		});
	}

	function formatShortDate(dateInput: string | Date | null) {
		const date = dateInput ? new Date(dateInput) : new Date();
		return date.toLocaleDateString('id-ID', {
			day: 'numeric',
			month: 'short',
			year: 'numeric'
		});
	}

	function estimateReadTime(text?: string | null) {
		if (!text) return '3 menit baca';
		if (text.includes('menit baca')) return text;
		const words = text.trim().split(/\s+/).length;
		const minutes = Math.max(1, Math.ceil(words / 200));
		return `${minutes} menit baca`;
	}
</script>

<svelte:head>
	<title>Agenda &amp; Berita — SPARK</title>
	<meta
		name="description"
		content="Cari workshop, seminar, lomba, dan pengumuman resmi terbaru dari komunitas SPARK."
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
				<!-- Breadcrumb (Desktop) -->
				<nav
					class="mb-6 hidden items-center gap-2 text-xs text-gray-400 sm:flex"
					aria-label="Breadcrumb"
				>
					<a href={resolve('/(public)/beranda')} class="transition-colors hover:text-white">
						Beranda
					</a>
					<span>/</span>
					<span class="text-gray-200">Agenda &amp; Berita</span>
				</nav>

				<span class="text-label-caps text-red-500">Agenda &amp; Berita</span>

				<h1 class="text-heading-1 sm:text-display-xl mt-3 text-white">
					Kegiatan dan kabar terbaru.
				</h1>

				<p class="text-body-l mt-5 hidden max-w-xl text-gray-200 sm:block">
					Cari workshop, seminar, lomba, dan pengumuman resmi dari SPARK.
				</p>
			</div>

			<!-- Right Decorative 3D Red Sphere (Desktop) -->
			<div class="hidden items-center justify-end lg:col-span-5 lg:flex" aria-hidden="true">
				<div class="relative flex h-64 w-64 items-center justify-center">
					<div class="absolute h-56 w-56 rounded-full bg-red-600/25 blur-3xl"></div>
					<div
						class="relative h-44 w-44 rounded-full bg-linear-to-br from-red-500 via-red-600 to-red-900 shadow-[0_25px_50px_rgba(225,29,46,0.4)]"
					></div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- ==========================================================================
     2. FILTER, SEARCH & AGENDA CARDS GRID (LIGHT GRAY)
     ========================================================================== -->
<section class="bg-gray-50 py-10 lg:py-16">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Filter & Search Controls (Mobile: Search top, Pills bottom | Desktop: Pills left, Search right) -->
		<div class="flex flex-col-reverse gap-4 lg:flex-row lg:items-center lg:justify-between">
			<!-- Category Filter Pills -->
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

			<!-- Search Input -->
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
					placeholder="Cari kegiatan atau berita..."
					class="w-full rounded-full border border-gray-200 bg-white py-2.5 pr-4 pl-10 text-sm text-black-950 placeholder-gray-400 transition-colors focus:border-red-600 focus:outline-none"
				/>
			</div>
		</div>

		<!-- Cards Grid -->
		{#if paginatedAgendas.length > 0}
			<div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
				{#each paginatedAgendas as item, idx (item.slug)}
					{@const badge = formatBadgeDate(item.published_at)}
					<article
						class="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all hover:-translate-y-1 hover:shadow-lg"
					>
						<!-- Card Banner Header -->
						<div
							class="relative flex h-44 items-center justify-center overflow-hidden bg-linear-to-br from-black-950 via-black-900 to-red-900 p-6"
						>
							<!-- Date Badge -->
							<div
								class="absolute top-4 left-4 z-10 flex h-12 w-11 flex-col items-center justify-center rounded-xl bg-white text-center shadow-md"
							>
								<span class="font-display text-sm leading-none font-bold text-black-950">
									{badge.day}
								</span>
								<span class="mt-0.5 text-[10px] font-bold tracking-wider text-gray-600">
									{badge.month}
								</span>
							</div>

							{#if item.cover_image_url}
								<img
									src={item.cover_image_url}
									alt={item.title}
									class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
								/>
							{:else}
								<!-- 3D Geometric Accent Varied per Card -->
								{#if idx % 6 === 0}
									<svg
										class="h-16 w-16 drop-shadow-2xl transition-transform duration-300 group-hover:scale-110"
										viewBox="0 0 100 100"
									>
										<polygon points="50,10 90,32 50,54 10,32" fill="#FF3B47" />
										<polygon points="10,32 50,54 50,92 10,70" fill="#E11D2E" />
										<polygon points="90,32 50,54 50,92 90,70" fill="#9F121E" />
									</svg>
								{:else if idx % 6 === 1}
									<div
										class="h-16 w-16 rounded-full bg-linear-to-br from-black-600 via-black-800 to-black-950 shadow-2xl transition-transform duration-300 group-hover:scale-110"
									></div>
								{:else if idx % 6 === 2}
									<div
										class="h-16 w-16 rounded-full border-11 border-red-600 shadow-2xl transition-transform duration-300 group-hover:scale-110"
									></div>
								{:else if idx % 6 === 3}
									<svg
										class="h-16 w-16 drop-shadow-2xl transition-transform duration-300 group-hover:scale-110"
										viewBox="0 0 100 100"
									>
										<polygon points="50,10 90,32 50,54 10,32" fill="#3A3A3A" />
										<polygon points="10,32 50,54 50,92 10,70" fill="#1B1B1B" />
										<polygon points="90,32 50,54 50,92 90,70" fill="#0A0A0A" />
									</svg>
								{:else if idx % 6 === 4}
									<div
										class="h-16 w-16 rounded-full bg-linear-to-br from-white via-gray-200 to-gray-400 shadow-2xl transition-transform duration-300 group-hover:scale-110"
									></div>
								{:else}
									<svg
										class="h-16 w-16 drop-shadow-2xl transition-transform duration-300 group-hover:scale-110"
										viewBox="0 0 100 100"
									>
										<polygon points="50,10 90,32 50,54 10,32" fill="#FFFFFF" />
										<polygon points="10,32 50,54 50,92 10,70" fill="#E4E4E4" />
										<polygon points="90,32 50,54 50,92 90,70" fill="#A3A3A3" />
									</svg>
								{/if}
							{/if}
						</div>

						<!-- Card Body -->
						<div class="flex flex-1 flex-col justify-between p-6">
							<div>
								<span
									class="text-label-caps inline-block rounded-full bg-red-50 px-2.5 py-0.5 text-[10px] font-bold text-red-600"
								>
									{item.category_name || 'KEGIATAN'}
								</span>

								<h2 class="text-heading-4 mt-3 line-clamp-2 text-black-950">
									{item.title}
								</h2>

								<p class="mt-2 text-xs text-gray-600">
									{formatFullDate(item.published_at)}
									{#if item.location}
										<span> &bull; {item.location}</span>
									{/if}
								</p>
							</div>

							<div class="mt-5 pt-2">
								<a
									href="{resolve('/(public)/agenda')}/{item.slug}"
									class="inline-flex items-center gap-1 text-sm font-medium text-red-600 transition-colors hover:text-red-700"
								>
									Lihat detail <span aria-hidden="true">&rarr;</span>
								</a>
							</div>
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
			<!-- Empty State saat pencarian/filter tidak ditemukan -->
			<div class="mt-12 rounded-2xl border border-gray-200 bg-white py-16 text-center">
				<p class="text-heading-4 text-black-950">Kegiatan tidak ditemukan</p>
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

<!-- ==========================================================================
     3. BERITA & PENGUMUMAN / KABAR TERBARU (WHITE - DESKTOP)
     ========================================================================== -->
<section class="hidden bg-white py-20 lg:block">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div>
			<span class="text-label-caps text-red-600">Berita &amp; Pengumuman</span>
			<h2 class="text-heading-2 mt-2 text-black-950">Kabar terbaru dari komunitas.</h2>
		</div>

		<div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
			{#each communityNews as news (news.slug)}
				<article
					class="flex flex-col justify-between rounded-2xl border border-gray-200/80 bg-gray-50 p-7 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-md"
				>
					<div>
						<span class="text-label-caps text-red-600">
							{news.category_name || 'BERITA'}
						</span>
						<h3 class="text-heading-4 mt-2.5 text-black-950">
							{news.title}
						</h3>
						<p class="mt-3 text-xs text-gray-600">
							{formatShortDate(news.published_at)} &bull; {estimateReadTime(news.excerpt)}
						</p>
					</div>

					<div class="mt-6 pt-2">
						<a
							href="{resolve('/(public)/agenda')}/{news.slug}"
							class="inline-flex items-center gap-1 text-sm font-medium text-red-600 transition-colors hover:text-red-700"
						>
							Baca selengkapnya <span aria-hidden="true">&rarr;</span>
						</a>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
