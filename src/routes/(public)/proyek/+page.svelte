<script lang="ts">
	import { resolve } from '$app/paths';
	import { proyekCategories, proyekList, type ProyekVisual } from '#lib/data/proyek.ts';

	const categories = ['Semua', ...proyekCategories];
	const fallbackVisuals: ProyekVisual[] = [
		'sphere',
		'ring',
		'cube',
		'cube-dark',
		'sphere-white',
		'cube-white'
	];

	let selectedCategory = $state('Semua');
	let searchQuery = $state('');

	const filteredProjects = $derived.by(() => {
		return proyekList.filter((project) => {
			const matchesCategory = selectedCategory === 'Semua' || project.category === selectedCategory;

			const q = searchQuery.trim().toLowerCase();
			const matchesSearch =
				q === '' ||
				project.title.toLowerCase().includes(q) ||
				project.author.toLowerCase().includes(q) ||
				project.summary.toLowerCase().includes(q) ||
				project.tags.some((tag) => tag.toLowerCase().includes(q));

			return matchesCategory && matchesSearch;
		});
	});
</script>

<svelte:head>
	<title>Etalase Proyek | SPARK SI UINSA</title>
	<meta
		name="description"
		content="Karya nyata anggota SPARK di bidang Internet of Things, Machine Learning, Web & Mobile, serta UI/UX."
	/>
</svelte:head>

<section class="min-h-screen bg-black-950 pt-10 pb-24 text-white lg:pt-16">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Breadcrumb (Desktop) -->
		<nav
			class="mb-6 hidden items-center gap-2 text-xs text-gray-400 sm:flex"
			aria-label="Breadcrumb"
		>
			<a href={resolve('/(public)/beranda')} class="transition-colors hover:text-white">Beranda</a>
			<span>/</span>
			<span class="text-gray-200">Etalase Proyek</span>
		</nav>

		<!-- Header -->
		<div class="max-w-2xl">
			<span class="text-label-caps text-red-500">Etalase Proyek</span>
			<h1 class="text-heading-1 sm:text-display-xl mt-3 text-white">Karya nyata anggota SPARK.</h1>
			<p class="text-body-l mt-4 hidden text-gray-200 sm:block">
				Eksplorasi purwarupa perangkat IoT, model Machine Learning, dan produk digital hasil
				kolaborasi anggota.
			</p>
		</div>

		<!-- Search & Category Filter Controls -->
		<div class="mt-8 flex flex-col gap-4 lg:mt-10 lg:flex-row lg:items-center lg:justify-between">
			<!-- Search Input -->
			<div class="relative w-full lg:order-last lg:w-80">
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
					placeholder="Cari nama proyek atau teknologi..."
					class="w-full rounded-full border border-black-800 bg-black-900 py-3 pr-4 pl-11 text-sm text-white placeholder-gray-400 transition-colors focus:border-red-600 focus:outline-none"
				/>
			</div>

			<!-- Filter Pills -->
			<div
				class="-mx-4 flex items-center gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0 lg:order-first"
			>
				{#each categories as category (category)}
					<button
						type="button"
						onclick={() => (selectedCategory = category)}
						class="shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-colors {selectedCategory ===
						category
							? 'bg-red-600 text-white'
							: 'border border-black-800 bg-black-900 text-gray-200 hover:border-black-600 hover:text-white'}"
					>
						{category}
					</button>
				{/each}
			</div>
		</div>

		<!-- Project Cards Grid -->
		{#if filteredProjects.length > 0}
			<div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
				{#each filteredProjects as project, idx (project.slug)}
					{@const visual = project.visual ?? fallbackVisuals[idx % fallbackVisuals.length]}
					<a
						href="{resolve('/(public)/proyek')}/{project.slug}"
						class="group flex flex-col overflow-hidden rounded-3xl border border-black-800 bg-black-900 transition-all hover:-translate-y-1 hover:border-red-600/60"
					>
						<!-- Card Visual Header -->
						<div
							class="relative flex h-52 items-center justify-center overflow-hidden bg-linear-to-b from-black-800 via-red-900/50 to-red-700/80 p-6"
						>
							<!-- Status Badge -->
							<span
								class="absolute top-4 right-4 z-10 rounded-full border border-white/15 bg-black-950/75 px-3 py-1 text-[11px] font-medium text-gray-200 backdrop-blur-xs"
							>
								{project.status}
							</span>

							{#if project.coverUrl}
								<img
									src={project.coverUrl}
									alt={project.title}
									class="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
								/>
							{:else if visual === 'sphere'}
								<div
									class="h-24 w-24 rounded-full bg-linear-to-br from-red-500 via-red-600 to-red-900 shadow-[0_20px_35px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-110"
								></div>
							{:else if visual === 'ring'}
								<div
									class="h-24 w-24 rounded-full border-16 border-gray-200 shadow-[0_20px_35px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-110"
								></div>
							{:else if visual === 'cube'}
								<svg
									class="h-24 w-24 drop-shadow-[0_20px_35px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-110"
									viewBox="0 0 100 100"
								>
									<polygon points="50,10 90,32 50,54 10,32" fill="#FF3B47" />
									<polygon points="10,32 50,54 50,92 10,70" fill="#E11D2E" />
									<polygon points="90,32 50,54 50,92 90,70" fill="#9F121E" />
								</svg>
							{:else if visual === 'cube-dark'}
								<svg
									class="h-24 w-24 drop-shadow-[0_20px_35px_rgba(0,0,0,0.7)] transition-transform duration-300 group-hover:scale-110"
									viewBox="0 0 100 100"
								>
									<polygon points="50,10 90,32 50,54 10,32" fill="#3A3A3A" />
									<polygon points="10,32 50,54 50,92 10,70" fill="#1B1B1B" />
									<polygon points="90,32 50,54 50,92 90,70" fill="#0A0A0A" />
								</svg>
							{:else if visual === 'sphere-white'}
								<div
									class="h-24 w-24 rounded-full bg-linear-to-br from-white via-gray-200 to-gray-400 shadow-[0_20px_35px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-110"
								></div>
							{:else}
								<svg
									class="h-24 w-24 drop-shadow-[0_20px_35px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-110"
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
								<span class="text-label-caps text-[10px] text-red-500">
									{project.category} &bull; {project.year}
								</span>
								<h2
									class="text-heading-4 mt-2 text-white transition-colors group-hover:text-red-500"
								>
									{project.title}
								</h2>
								<p class="mt-1.5 text-xs text-gray-300">{project.author}</p>
								<p class="mt-3 line-clamp-2 text-sm text-gray-400">
									{project.summary}
								</p>
							</div>

							<div class="mt-5 flex flex-wrap gap-2">
								{#each project.tags as tag (tag)}
									<span
										class="rounded-full border border-black-700 bg-black-800 px-3 py-1 text-xs font-medium text-gray-200"
									>
										{tag}
									</span>
								{/each}
							</div>
						</div>
					</a>
				{/each}
			</div>
		{:else}
			<!-- Empty State -->
			<div class="mt-12 rounded-3xl border border-black-800 bg-black-900 py-16 text-center">
				<p class="text-heading-4 text-white">Proyek tidak ditemukan</p>
				<p class="mt-2 text-sm text-gray-200">
					Coba gunakan kata kunci pencarian lain atau pilih kategori "Semua".
				</p>
				<button
					type="button"
					onclick={() => {
						selectedCategory = 'Semua';
						searchQuery = '';
					}}
					class="mt-6 rounded-full bg-red-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-red-700"
				>
					Reset Filter
				</button>
			</div>
		{/if}
	</div>
</section>
