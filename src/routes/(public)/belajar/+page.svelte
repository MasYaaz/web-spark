<script lang="ts">
	import { getAllBelajar } from '#lib/data/belajar.ts';
	import { resolve } from '$app/paths';
	import { BookOpen, ArrowRight, User } from '@lucide/svelte';

	const listBelajar = getAllBelajar();
	let failedImages = $state<Record<string, boolean>>({});
	let failedAvatars = $state<Record<string, boolean>>({});
</script>

<svelte:head>
	<title>Modul Pembelajaran | SPARK SI UINSA</title>
	<meta
		name="description"
		content="Pusat modul dan dokumentasi pembelajaran sistem embedded, mikrokontroler, dan Internet of Things (IoT) komunitas SPARK."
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
					<span class="text-gray-200">Belajar</span>
				</nav>

				<span class="text-label-caps text-red-500">Kurikulum &amp; Dokumentasi</span>

				<h1 class="text-heading-1 sm:text-display-xl mt-3 text-white">Pusat belajar SPARK.</h1>

				<p class="text-body-l mt-5 hidden max-w-xl text-gray-200 sm:block">
					Kumpulan modul terstruktur dan dokumentasi interaktif seputar sistem embedded,
					mikrokontroler, serta Internet of Things (IoT) untuk pembelajaran mandiri anggota.
				</p>
			</div>

			<!-- Right Decorative Module Stack Visual (Desktop) -->
			<div class="hidden items-center justify-end lg:col-span-5 lg:flex" aria-hidden="true">
				<div class="relative flex h-68 w-68 items-center justify-center">
					<!-- Ambient Red Glow -->
					<div class="absolute h-56 w-56 rounded-full bg-red-600/25 blur-3xl"></div>

					<!-- Kartu Modul Lapisan Belakang -->
					<div
						class="absolute h-50 w-46 translate-x-5 -translate-y-3 rotate-6 rounded-3xl border border-white/10 bg-black-900/90 shadow-xl"
					></div>

					<!-- Kartu Modul Utama -->
					<div
						class="relative flex h-52 w-48 -rotate-3 flex-col justify-between rounded-3xl border border-white/15 bg-linear-to-b from-black-800 to-black-950 p-5 shadow-[0_25px_50px_rgba(225,29,46,0.3)]"
					>
						<div class="flex items-center justify-between">
							<div
								class="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-red-500 to-red-700 text-white shadow-md shadow-red-600/30"
							>
								<BookOpen class="h-5 w-5" />
							</div>
							<span
								class="rounded-full bg-white/10 px-2.5 py-1 text-[9px] font-bold tracking-wider text-gray-200 uppercase"
							>
								MODUL
							</span>
						</div>

						<!-- Baris Bab / Silabus -->
						<div class="space-y-2.5">
							<div class="flex items-center gap-2">
								<span class="h-2 w-2 rounded-full bg-red-500"></span>
								<div class="h-2 w-24 rounded-full bg-white/85"></div>
							</div>
							<div class="flex items-center gap-2">
								<span class="h-2 w-2 rounded-full bg-red-500/60"></span>
								<div class="h-2 w-28 rounded-full bg-white/40"></div>
							</div>
							<div class="flex items-center gap-2">
								<span class="h-2 w-2 rounded-full bg-white/25"></span>
								<div class="h-2 w-20 rounded-full bg-white/25"></div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- ==========================================================================
2. DAFTAR MODUL (LIGHT)
     ========================================================================== -->
<section class="bg-white py-14 lg:py-20">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		{#if listBelajar.length === 0}
			<div class="rounded-2xl border border-gray-200 bg-gray-50 p-12 text-center">
				<p class="text-sm font-medium text-gray-600">
					Belum ada modul pembelajaran yang dipublikasikan.
				</p>
			</div>
		{:else}
			<div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
				{#each listBelajar as item (item.slug)}
					<a
						href={resolve('/(public)/belajar/[slug]', { slug: item.slug })}
						class="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-red-500/50 hover:shadow-xl"
					>
						<!-- Preview Image / Dynamic Fallback -->
						<div class="relative aspect-16/10 w-full overflow-hidden bg-black-950">
							{#if item.resolvedCoverUrl && !failedImages[item.slug]}
								<img
									src={item.resolvedCoverUrl}
									alt={item.title}
									onerror={() => {
										failedImages[item.slug] = true;
									}}
									class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
								/>
							{:else}
								<div
									class="flex h-full w-full flex-col items-center justify-center bg-linear-to-br from-black-800 via-black-900 to-black-950 p-6 text-center"
								>
									<div
										class="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-600/20 text-red-500 ring-1 ring-red-500/30"
									>
										<BookOpen class="h-6 w-6" />
									</div>
									<span class="mt-3 line-clamp-1 text-xs font-semibold text-gray-300">
										{item.title}
									</span>
								</div>
							{/if}

							<div class="absolute top-3 left-3">
								<span
									class="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white shadow-sm"
								>
									{item.tag}
								</span>
							</div>
						</div>

						<!-- Content -->
						<div class="flex flex-1 flex-col justify-between p-6">
							<div>
								<h2
									class="font-display text-xl font-bold text-black-950 transition-colors group-hover:text-red-600"
								>
									{item.title}
								</h2>
								<p class="mt-2.5 line-clamp-3 text-sm leading-relaxed text-gray-600">
									{item.description}
								</p>
							</div>

							<div class="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
								<div class="flex items-center gap-2 text-xs text-gray-500">
									{#if item.authorAvatar && !failedAvatars[item.slug]}
										<img
											src={item.authorAvatar}
											alt={item.author}
											onerror={() => {
												failedAvatars[item.slug] = true;
											}}
											class="h-6 w-6 shrink-0 rounded-full border border-red-200 object-cover object-center"
										/>
									{:else}
										<div
											class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600"
										>
											<User class="h-3.5 w-3.5" />
										</div>
									{/if}
									<span>
										Oleh <strong class="font-semibold text-black-900">{item.author}</strong>
									</span>
								</div>

								<span
									class="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 transition-colors group-hover:text-red-700"
								>
									<span>Buka Modul</span>
									<ArrowRight
										class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
									/>
								</span>
							</div>
						</div>
					</a>
				{/each}
			</div>
		{/if}
	</div>
</section>
