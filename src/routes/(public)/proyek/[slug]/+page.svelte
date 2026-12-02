<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { proyekList } from '#lib/data/proyek.ts';
	import {
		ArrowLeft,
		Calendar,
		ExternalLink,
		FolderGit2,
		Layers,
		Share2,
		Users
	} from '@lucide/svelte';

	let copied = $state(false);

	const project = $derived(proyekList.find((item) => item.slug === page.params.slug));

	const relatedProjects = $derived(
		proyekList.filter((item) => item.slug !== page.params.slug).slice(0, 3)
	);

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
	<title>{project ? `${project.title} | Proyek SPARK` : 'Proyek Tidak Ditemukan | SPARK'}</title>
	<meta
		name="description"
		content={project?.summary ?? 'Detail karya dan riset anggota komunitas SPARK SI UINSA.'}
	/>
</svelte:head>

{#if project}
	<!-- ==========================================================================
1. HERO SECTION (DARK) + COVER IMAGE
	     ========================================================================== -->
	<section class="relative overflow-hidden bg-black-950 pt-10 pb-16 text-white lg:pt-14 lg:pb-20">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<!-- Breadcrumb -->
			<nav
				class="mb-6 flex flex-wrap items-center gap-2 text-xs text-gray-400"
				aria-label="Breadcrumb"
			>
				<a href={resolve('/(public)/beranda')} class="transition-colors hover:text-white">
					Beranda
				</a>
				<span>/</span>
				<a href={resolve('/(public)/proyek')} class="transition-colors hover:text-white">
					Etalase Proyek
				</a>
				<span>/</span>
				<span class="line-clamp-1 text-gray-200">{project.title}</span>
			</nav>

			<div
				class="grid grid-cols-1 gap-8 {project.coverUrl
					? 'lg:grid-cols-12 lg:items-center lg:gap-12'
					: ''}"
			>
				<!-- Kolom Kiri: Metadata, Judul, & Ringkasan -->
				<div class={project.coverUrl ? 'lg:col-span-7' : 'max-w-4xl'}>
					<div class="flex flex-wrap items-center gap-2.5">
						<span
							class="text-label-caps inline-flex rounded-full bg-red-600 px-3 py-1 text-[10px] font-bold text-white"
						>
							{project.category}
						</span>
						<span
							class="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-gray-200"
						>
							{project.status}
						</span>
						<span class="text-xs text-gray-400">&bull; Tahun {project.year}</span>
					</div>

					<h1 class="text-heading-1 sm:text-display-l mt-4 text-white">
						{project.title}
					</h1>

					<p class="text-body-l mt-4 text-gray-300">
						{project.summary}
					</p>
				</div>

				<!-- Kolom Kanan: Cover Image di Hero -->
				{#if project.coverUrl}
					<div class="lg:col-span-5">
						<div
							class="overflow-hidden rounded-3xl border border-white/15 bg-black-900 shadow-[0_25px_50px_rgba(0,0,0,0.65)]"
						>
							<img
								src={project.coverUrl}
								alt={project.title}
								class="aspect-16/10 w-full object-cover object-top"
							/>
						</div>
					</div>
				{/if}
			</div>
		</div>
	</section>

	<!-- ==========================================================================
2. KONTEN STUDI KASUS MARKDOWN & SIDEBAR DETAIL PROYEK
	     ========================================================================== -->
	<section class="bg-gray-50 py-12 lg:py-16">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
				<!-- Kolom Kiri: Narasi Markdown & Galeri -->
				<div class="space-y-8 lg:col-span-8">
					<article class="rounded-3xl border border-gray-200 bg-white p-7 sm:p-10">
						<div
							class="prose max-w-none prose-neutral prose-headings:font-display prose-headings:text-black-950 prose-a:text-red-600 prose-li:marker:text-red-600"
						>
							<project.component />
						</div>

						{#if project.galleryUrls.length > 0}
							<div class="mt-10 border-t border-gray-100 pt-8">
								<h2 class="text-heading-4 text-black-950">Dokumentasi &amp; Tangkapan Layar</h2>
								<div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
									{#each project.galleryUrls as imgUrl, idx (imgUrl)}
										<figure class="overflow-hidden rounded-2xl border border-gray-200 bg-black-950">
											<img
												src={imgUrl}
												alt="{project.title} dokumentasi {idx + 1}"
												class="h-48 w-full object-cover"
											/>
										</figure>
									{/each}
								</div>
							</div>
						{/if}

						<div class="mt-8 border-t border-gray-100 pt-6">
							<a
								href={resolve('/(public)/proyek')}
								class="inline-flex items-center gap-2 text-sm font-medium text-black-950 transition-colors hover:text-red-600"
							>
								<ArrowLeft class="h-4 w-4" />
								Kembali ke etalase proyek
							</a>
						</div>
					</article>
				</div>

				<!-- Kolom Kanan: Metadata Proyek & Tautan Repo/Demo -->
				<aside class="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
					<div class="rounded-3xl border border-gray-200 bg-white p-7 shadow-xs">
						<span class="text-label-caps text-red-600">Detail Karya</span>

						<dl class="mt-5 space-y-4">
							<div class="flex items-start gap-3.5">
								<div
									class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600"
								>
									<Users class="h-4 w-4" />
								</div>
								<div>
									<dt class="text-xs font-medium text-gray-500">Kontributor</dt>
									<dd class="mt-0.5 text-sm font-semibold text-black-950">
										{#if project.members && project.members.length > 0}
											{project.members.join(', ')}
										{:else}
											{project.author}
										{/if}
									</dd>
								</div>
							</div>

							<div class="flex items-start gap-3.5">
								<div
									class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600"
								>
									<Calendar class="h-4 w-4" />
								</div>
								<div>
									<dt class="text-xs font-medium text-gray-500">Tahun &amp; Status</dt>
									<dd class="mt-0.5 text-sm font-semibold text-black-950">
										{project.year} &bull; {project.status}
									</dd>
								</div>
							</div>

							<div class="flex items-start gap-3.5">
								<div
									class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600"
								>
									<Layers class="h-4 w-4" />
								</div>
								<div>
									<dt class="text-xs font-medium text-gray-500">Teknologi &amp; Perangkat</dt>
									<dd class="mt-2 flex flex-wrap gap-1.5">
										{#each project.tags as tag (tag)}
											<span
												class="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-black-800"
											>
												{tag}
											</span>
										{/each}
									</dd>
								</div>
							</div>
						</dl>

						<div class="mt-7 space-y-2.5 border-t border-gray-100 pt-6">
							{#if project.demoUrl}
								<a
									href={project.demoUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
								>
									Lihat Demo / Dokumentasi
									<ExternalLink class="h-4 w-4" />
								</a>
							{/if}

							{#if project.repoUrl}
								<a
									href={project.repoUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-black-950 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-black-800"
								>
									<FolderGit2 class="h-4 w-4" />
									Repositori Kode
								</a>
							{/if}

							<button
								type="button"
								onclick={copyLink}
								class="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-medium text-black-950 transition-colors hover:border-black-950"
							>
								<Share2 class="h-4 w-4" />
								{copied ? 'Tautan tersalin!' : 'Bagikan proyek ini'}
							</button>
						</div>
					</div>
				</aside>
			</div>

			<!-- Proyek Lainnya -->
			{#if relatedProjects.length > 0}
				<div class="mt-16 border-t border-gray-200 pt-12">
					<div class="flex items-center justify-between">
						<div>
							<span class="text-label-caps text-red-600">Eksplorasi Lainnya</span>
							<h2 class="text-heading-3 mt-1 text-black-950">Karya anggota lainnya.</h2>
						</div>
						<a
							href={resolve('/(public)/proyek')}
							class="text-sm font-medium text-red-600 hover:text-red-700"
						>
							Lihat semua &rarr;
						</a>
					</div>

					<div class="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
						{#each relatedProjects as item (item.slug)}
							<a
								href="{resolve('/(public)/proyek')}/{item.slug}"
								class="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-red-600/40 hover:shadow-md"
							>
								<span class="text-label-caps text-[10px] text-red-600">{item.category}</span>
								<h3
									class="text-heading-4 mt-2 line-clamp-2 text-black-950 transition-colors group-hover:text-red-600"
								>
									{item.title}
								</h3>
								<p class="mt-2 text-xs text-gray-500">{item.author}</p>
							</a>
						{/each}
					</div>
				</div>
			{/if}
		</div>
	</section>
{:else}
	<!-- State Jika Slug Tidak Ditemukan -->
	<section class="bg-gray-50 py-24">
		<div class="mx-auto max-w-xl px-4 text-center">
			<span class="text-label-caps text-red-600">404 • Proyek Tidak Ditemukan</span>
			<h1 class="text-heading-2 mt-3 text-black-950">Karya tidak tersedia.</h1>
			<p class="mt-3 text-sm text-gray-600">
				Tautan proyek mungkin sudah diubah atau belum dipublikasikan di etalase SPARK.
			</p>
			<a
				href={resolve('/(public)/proyek')}
				class="mt-7 inline-flex items-center gap-2 rounded-full bg-black-950 px-6 py-3 text-sm font-medium text-white hover:bg-black-800"
			>
				<ArrowLeft class="h-4 w-4" />
				Kembali ke Etalase Proyek
			</a>
		</div>
	</section>
{/if}

<style>
	.markdown-content :global(h2) {
		padding-top: 0.75rem;
		font-size: 1.375rem;
		line-height: 1.3;
		font-weight: 700;
		color: #0a0a0a;
	}

	.markdown-content :global(h3) {
		padding-top: 0.5rem;
		font-size: 1.125rem;
		line-height: 1.4;
		font-weight: 600;
		color: #0a0a0a;
	}

	.markdown-content :global(ul) {
		list-style-type: disc;
		padding-left: 1.5rem;
	}

	.markdown-content :global(ol) {
		list-style-type: decimal;
		padding-left: 1.5rem;
	}

	.markdown-content :global(a) {
		color: #dc2626;
		text-decoration: underline;
	}

	.markdown-content :global(code) {
		border-radius: 0.375rem;
		background-color: #f3f4f6;
		padding: 0.125rem 0.375rem;
		font-size: 0.875em;
		color: #111827;
	}
</style>
