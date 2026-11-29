<script lang="ts">
	import { resolve } from '$app/paths';
	import { agendaCategories, agendaList } from '#lib/data/agenda.ts';

	let selectedCategory = $state('Semua');
	let searchQuery = $state('');
	let currentPage = $state(1);
	const itemsPerPage = 6;

	const categoryTabs = ['Semua', ...agendaCategories];

	const filteredAgendas = $derived.by(() => {
		return agendaList.filter((item) => {
			const matchesCategory =
				selectedCategory === 'Semua' ||
				item.category.toLowerCase() === selectedCategory.toLowerCase();

			const q = searchQuery.trim().toLowerCase();
			const matchesSearch =
				q === '' ||
				item.title.toLowerCase().includes(q) ||
				item.summary.toLowerCase().includes(q) ||
				item.category.toLowerCase().includes(q) ||
				item.location.toLowerCase().includes(q);

			return matchesCategory && matchesSearch;
		});
	});

	const totalPages = $derived(Math.max(1, Math.ceil(filteredAgendas.length / itemsPerPage)));

	const paginatedAgendas = $derived.by(() => {
		const start = (currentPage - 1) * itemsPerPage;
		return filteredAgendas.slice(start, start + itemsPerPage);
	});

	function selectCategory(cat: string) {
		selectedCategory = cat;
		currentPage = 1;
	}

	function handleSearchInput() {
		currentPage = 1;
	}

	function formatBadgeDate(dateInput: string) {
		const date = new Date(dateInput);
		const day = date.toLocaleDateString('id-ID', { day: '2-digit' });
		const month = date.toLocaleDateString('id-ID', { month: 'short' }).toUpperCase();
		return { day, month };
	}

	function formatFullDate(dateInput: string) {
		const date = new Date(dateInput);
		return date.toLocaleDateString('id-ID', {
			weekday: 'long',
			day: 'numeric',
			month: 'short',
			year: 'numeric'
		});
	}
</script>

<svelte:head>
	<title>Agenda Kegiatan | SPARK SI UINSA</title>
	<meta
		name="description"
		content="Jadwal workshop, seminar, lomba, dan pengumuman kegiatan terbaru dari komunitas SPARK Sistem Informasi UINSA."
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
					<span class="text-gray-200">Agenda</span>
				</nav>

				<span class="text-label-caps text-red-500">Agenda Komunitas</span>

				<h1 class="text-heading-1 sm:text-display-xl mt-3 text-white">Jadwal kegiatan SPARK.</h1>

				<p class="text-body-l mt-5 hidden max-w-xl text-gray-200 sm:block">
					Temukan jadwal workshop, seminar, lomba, dan sesi eksplorasi teknis terdekat. Registrasi
					peserta dilakukan langsung melalui server Discord SPARK.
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
					placeholder="Cari jadwal atau lokasi kegiatan..."
					class="w-full rounded-full border border-gray-200 bg-white py-2.5 pr-4 pl-10 text-sm text-black-950 placeholder-gray-400 transition-colors focus:border-red-600 focus:outline-none"
				/>
			</div>
		</div>

		<!-- Cards Grid -->
		{#if paginatedAgendas.length > 0}
			<div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
				{#each paginatedAgendas as item, idx (item.slug)}
					{@const badge = formatBadgeDate(item.date)}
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

							{#if item.coverUrl}
								<img
									src={item.coverUrl}
									alt={item.title}
									class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
								/>
							{:else if idx % 6 === 0}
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
						</div>

						<!-- Card Body -->
						<div class="flex flex-1 flex-col justify-between p-6">
							<div>
								<div class="flex items-center justify-between gap-2">
									<span
										class="text-label-caps inline-block rounded-full bg-red-50 px-2.5 py-0.5 text-[10px] font-bold text-red-600"
									>
										{item.category}
									</span>
									<span class="text-[11px] font-medium text-gray-500">
										{item.status}
									</span>
								</div>

								<h2 class="text-heading-4 mt-3 line-clamp-2 text-black-950">
									{item.title}
								</h2>

								<p class="mt-2 text-xs text-gray-600">
									{formatFullDate(item.date)} &bull; {item.location}
								</p>
							</div>

							<div class="mt-5 flex items-center justify-between pt-2">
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
			<div class="mt-12 rounded-2xl border border-gray-200 bg-white py-16 text-center">
				<p class="text-heading-4 text-black-950">Agenda tidak ditemukan</p>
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
