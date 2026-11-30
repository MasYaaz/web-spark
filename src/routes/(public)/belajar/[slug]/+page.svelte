<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowLeft, BookOpen, ExternalLink, User } from '@lucide/svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const modul = $derived(data.modul);
	const ContentComponent = $derived(modul.component);

	let previewFailed = $state(false);
</script>

<svelte:head>
	<title>{modul.title} | Modul Pembelajaran</title>
	<meta name="description" content={modul.description} />
</svelte:head>

<!-- ==========================================================================
1. HERO SECTION (DARK)
     ========================================================================== -->
<section class="bg-black-950 pt-10 pb-14 text-white lg:pt-14 lg:pb-18">
	<div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
		<div class="mb-6">
			<a
				href={resolve('/(public)/belajar')}
				class="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 transition-colors hover:text-white"
			>
				<ArrowLeft class="h-4 w-4" />
				<span>Kembali ke Pusat Belajar</span>
			</a>
		</div>

		<span class="inline-block rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">
			{modul.tag}
		</span>

		<h1 class="text-heading-1 sm:text-display-xl mt-4 text-white">
			{modul.title}
		</h1>

		<p class="text-body-l mt-4 max-w-3xl text-gray-200">
			{modul.description}
		</p>
	</div>
</section>

<!-- ==========================================================================
2. KONTEN & LIVE PREVIEW MODUL (LIGHT)
     ========================================================================== -->
<section class="bg-white py-12 lg:py-16">
	<div class="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
		<!-- Author & Repository Card -->
		<div class="rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-7">
			<div class="flex flex-col items-center gap-6 sm:flex-row">
				{#if modul.authorAvatar}
					<div
						class="h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-red-600/30 shadow-xs"
					>
						<img
							src={modul.authorAvatar}
							alt={modul.author}
							class="h-full w-full object-cover object-center"
						/>
					</div>
				{:else}
					<div
						class="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600"
					>
						<User class="h-8 w-8" />
					</div>
				{/if}

				<div class="w-full flex-1 text-center sm:text-left">
					<h2 class="font-display text-lg font-bold text-black-950">
						Disusun &amp; disesuaikan oleh <span class="text-red-600">{modul.author}</span>
					</h2>
					{#if modul.authorRole}
						<p class="mt-1 text-sm leading-relaxed text-gray-600">
							{modul.authorRole}
						</p>
					{/if}

					<div class="mt-4 flex flex-wrap justify-center gap-3 sm:justify-start">
						{#if modul.repoUrl}
							<a
								href={modul.repoUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-black-900 shadow-2xs transition-colors hover:border-black-900 hover:bg-gray-100"
							>
								<svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
									<path
										fill-rule="evenodd"
										clip-rule="evenodd"
										d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
									/>
								</svg>
								<span>Repository GitHub</span>
							</a>
						{/if}

						{#if modul.livePreviewUrl}
							<a
								href={modul.livePreviewUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-red-700"
							>
								<ExternalLink class="h-3.5 w-3.5" />
								<span>Buka Web Modul</span>
							</a>
						{/if}
					</div>
				</div>
			</div>
		</div>

		<!-- Live Preview Card (Muncul otomatis jika livePreviewUrl diisi) -->
		{#if modul.livePreviewUrl}
			<div class="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
				<div class="mb-4 flex items-center justify-between gap-4">
					<h2 class="flex items-center gap-2.5 font-display text-lg font-bold text-black-950">
						<span class="h-2.5 w-2.5 animate-pulse rounded-full bg-red-600"></span>
						<span>Pratinjau Interaktif Modul</span>
					</h2>
					<a
						href={modul.livePreviewUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-2 text-xs font-semibold text-black-900 transition-colors hover:border-red-500 hover:text-red-600"
					>
						<span>Buka Fullscreen</span>
						<ExternalLink class="h-3.5 w-3.5" />
					</a>
				</div>

				<a
					href={modul.livePreviewUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="group/preview relative block w-full overflow-hidden rounded-xl border border-gray-200 bg-black-950"
				>
					{#if modul.resolvedCoverUrl && !previewFailed}
						<img
							src={modul.resolvedCoverUrl}
							alt="Pratinjau {modul.title}"
							onerror={() => {
								previewFailed = true;
							}}
							class="w-full object-cover object-top transition-transform duration-500 group-hover/preview:scale-[1.02]"
						/>
					{:else}
						<div
							class="flex aspect-video w-full flex-col items-center justify-center bg-linear-to-br from-black-800 via-black-900 to-black-950 p-8 text-center"
						>
							<div
								class="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600/20 text-red-500 ring-1 ring-red-500/30"
							>
								<BookOpen class="h-7 w-7" />
							</div>
							<p class="mt-4 font-display text-lg font-bold text-white">{modul.title}</p>
							<p class="mt-1 text-xs text-gray-400">Klik untuk membuka portal interaktif modul</p>
						</div>
					{/if}

					<div
						class="absolute inset-0 flex items-center justify-center bg-black-950/0 transition-all duration-300 group-hover/preview:bg-black-950/50"
					>
						<div
							class="flex flex-col items-center gap-2.5 opacity-0 transition-opacity duration-300 group-hover/preview:opacity-100"
						>
							<div
								class="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-xl"
							>
								<ExternalLink class="h-6 w-6" />
							</div>
							<span
								class="rounded-full bg-black-950/80 px-4 py-1.5 text-xs font-semibold text-white"
							>
								Buka Portal Belajar →
							</span>
						</div>
					</div>
				</a>
			</div>
		{/if}

		<!-- Isi Catatan Markdown (.svx) -->
		<article
			class="prose max-w-none rounded-2xl border border-gray-200 bg-white p-6 prose-neutral sm:p-8 prose-headings:font-display prose-headings:text-black-950 prose-a:text-red-600 prose-li:marker:text-red-600"
		>
			<ContentComponent />
		</article>

		<!-- Contribution Banner -->
		<div class="rounded-2xl border border-gray-200 bg-gray-50 p-6 text-center">
			<h3 class="font-display text-base font-bold text-black-950">
				Menemukan kendala atau ingin berkontribusi materi?
			</h3>
			<p class="mx-auto mt-1.5 max-w-2xl text-sm text-gray-600">
				Sampaikan masukan melalui server Discord resmi SPARK di
				<a
					href="https://dsc.gg/sparkuinsa"
					target="_blank"
					rel="noopener noreferrer"
					class="font-semibold text-red-600 underline hover:text-red-700"
				>
					dsc.gg/sparkuinsa
				</a>
				atau ajukan <em>pull request</em> pada repositori modul terkait.
			</p>
		</div>
	</div>
</section>
