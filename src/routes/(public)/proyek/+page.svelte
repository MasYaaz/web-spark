<script lang="ts">
	import { resolve } from '$app/paths';
	import { getAllBelajar } from '#lib/data/belajar.ts';
	import { BookOpen, ArrowRight, User } from '@lucide/svelte';

	const listBelajar = getAllBelajar();

	const categories = $derived([
		'Semua',
		...Array.from(new Set(listBelajar.map((item) => item.tag).filter(Boolean)))
	]);

	let selectedCategory = $state('Semua');
	let searchQuery = $state('');
	let failedImages = $state<Record<string, boolean>>({});
	let failedAvatars = $state<Record<string, boolean>>({});

	const filteredBelajar = $derived.by(() => {
		return listBelajar.filter((item) => {
			const matchesCategory = selectedCategory === 'Semua' || item.tag === selectedCategory;

			const q = searchQuery.trim().toLowerCase();
			const matchesSearch =
				q === '' ||
				item.title.toLowerCase().includes(q) ||
				item.author.toLowerCase().includes(q) ||
				item.description.toLowerCase().includes(q) ||
				item.tag.toLowerCase().includes(q);

			return matchesCategory && matchesSearch;
		});
	});
</script>

<svelte:head>
	<title>Modul Pembelajaran | SPARK SI UINSA</title>
	<meta
		name="description"
		content="Pusat modul dan dokumentasi pembelajaran sistem embedded, mikrokontroler, dan Internet of Things (IoT) komunitas SPARK."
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
			<span class="text-gray-200">Pusat Belajar</span>
		</nav>

		<!-- Header -->
		<div class="max-w-2xl">
			<span class="text-label-caps text-red-500">Kurikulum &amp; Dokumentasi</span>
			<h1 class="text-heading-1 sm:text-display-xl mt-3 text-white">Pusat belajar SPARK.</h1>
			<p class="text-body-l mt-4 hidden text-gray-200 sm:block">
				Kumpulan modul terstruktur dan dokumentasi interaktif seputar sistem embedded,
				mikrokontroler, serta Internet of Things (IoT) untuk pembelajaran mandiri anggota.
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
					placeholder="Cari judul modul atau topik..."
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

		<!-- Module Cards Grid -->
		{#if filteredBelajar.length > 0}
			<div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
				{#each filteredBelajar as item (item.slug)}
					<a
						href={resolve('/(public)/belajar/[slug]', { slug: item.slug })}
						class="group flex flex-col overflow-hidden rounded-3xl border border-black-800 bg-black-900 transition-all hover:-translate-y-1 hover:border-red-600/60"
					>
						<!-- Card Visual Header -->
						<div
							class="relative flex h-52 items-center justify-center overflow-hidden bg-linear-to-b from-black-800 via-red-900/50 to-red-700/80 p-6"
						>
							<!-- Tag Badge -->
							<span
								class="absolute top-4 right-4 z-10 rounded-full border border-white/15 bg-black-950/75 px-3 py-1 text-[11px] font-medium text-gray-200 backdrop-blur-xs"
							>
								{item.tag}
							</span>

							{#if item.resolvedCoverUrl && !failedImages[item.slug]}
								<img
									src={item.resolvedCoverUrl}
									alt={item.title}
									onerror={() => {
										failedImages[item.slug] = true;
									}}
									class="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
								/>
							{:else}
								<div
									class="flex h-24 w-24 items-center justify-center rounded-3xl border border-white/15 bg-black-950/80 text-red-500 shadow-[0_20px_35px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-110"
								>
									<BookOpen class="h-10 w-10" />
								</div>
							{/if}
						</div>

						<!-- Card Body -->
						<div class="flex flex-1 flex-col justify-between p-6">
							<div>
								<span class="text-label-caps text-[10px] text-red-500">
									{item.tag}
								</span>
								<h2
									class="text-heading-4 mt-2 text-white transition-colors group-hover:text-red-500"
								>
									{item.title}
								</h2>
								<p class="mt-3 line-clamp-2 text-sm text-gray-400">
									{item.description}
								</p>
							</div>

							<!-- Author & Action -->
							<div class="mt-5 flex items-center justify-between border-t border-black-800 pt-4">
								<div class="flex items-center gap-2.5 text-xs text-gray-300">
									{#if item.authorAvatar && !failedAvatars[item.slug]}
										<img
											src={item.authorAvatar}
											alt={item.author}
											onerror={() => {
												failedAvatars[item.slug] = true;
											}}
											class="h-6 w-6 shrink-0 rounded-full border border-white/15 object-cover object-center"
										/>
									{:else}
										<div
											class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-black-700 bg-black-800 text-red-500"
										>
											<User class="h-3.5 w-3.5" />
										</div>
									{/if}
									<span>{item.author}</span>
								</div>

								<span
									class="inline-flex items-center gap-1.5 text-xs font-semibold text-red-500 transition-colors group-hover:text-red-400"
								>
									<span>Buka Modul</span>
									<ArrowRight
										class="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
									/>
								</span>
							</div>
						</div>
					</a>
				{/each}
			</div>
		{:else}
			<!-- Empty State -->
			<div class="mt-12 rounded-3xl border border-black-800 bg-black-900 py-16 text-center">
				<p class="text-heading-4 text-white">Modul tidak ditemukan</p>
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
