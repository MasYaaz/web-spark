<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { agendaList } from '#lib/data/agenda.ts';
	import {
		ArrowLeft,
		Calendar,
		Clock,
		ExternalLink,
		MapPin,
		Share2,
		UserCheck
	} from '@lucide/svelte';

	let copied = $state(false);

	const agenda = $derived(agendaList.find((item) => item.slug === page.params.slug));

	const relatedAgendas = $derived(
		agendaList.filter((item) => item.slug !== page.params.slug).slice(0, 3)
	);

	function formatFullDate(dateInput: string) {
		const date = new Date(dateInput);
		return date.toLocaleDateString('id-ID', {
			weekday: 'long',
			day: 'numeric',
			month: 'long',
			year: 'numeric'
		});
	}

	function formatShortDate(dateInput: string) {
		const date = new Date(dateInput);
		return date.toLocaleDateString('id-ID', {
			day: 'numeric',
			month: 'short',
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
	<title>{agenda ? `${agenda.title} | Agenda SPARK` : 'Agenda Tidak Ditemukan | SPARK'}</title>
	<meta
		name="description"
		content={agenda?.summary ?? 'Detail jadwal kegiatan komunitas SPARK Sistem Informasi UINSA.'}
	/>
</svelte:head>

{#if agenda}
	<!-- ==========================================================================
1. HERO SECTION (DARK) + COVER / POSTER IMAGE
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
				<a href={resolve('/(public)/agenda')} class="transition-colors hover:text-white">
					Agenda
				</a>
				<span>/</span>
				<span class="line-clamp-1 text-gray-200">{agenda.title}</span>
			</nav>

			<div
				class="grid grid-cols-1 gap-8 {agenda.coverUrl
					? 'lg:grid-cols-12 lg:items-center lg:gap-12'
					: ''}"
			>
				<!-- Kolom Kiri: Metadata, Judul, & Ringkasan -->
				<div class={agenda.coverUrl ? 'lg:col-span-7' : 'max-w-4xl'}>
					<div class="flex flex-wrap items-center gap-2.5">
						<span
							class="text-label-caps inline-flex rounded-full bg-red-600 px-3 py-1 text-[10px] font-bold text-white"
						>
							{agenda.category}
						</span>
						<span
							class="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-gray-200"
						>
							{agenda.status}
						</span>
					</div>

					<h1 class="text-heading-1 sm:text-display-l mt-4 text-white">
						{agenda.title}
					</h1>

					<p class="text-body-l mt-4 text-gray-300">
						{agenda.summary}
					</p>
				</div>

				<!-- Kolom Kanan: Poster / Cover Image di Hero -->
				{#if agenda.coverUrl}
					<div class="lg:col-span-5">
						<div
							class="overflow-hidden rounded-3xl border border-white/15 bg-black-900 shadow-[0_25px_50px_rgba(0,0,0,0.65)]"
						>
							<img
								src={agenda.coverUrl}
								alt={agenda.title}
								class="aspect-16/10 w-full object-cover object-top"
							/>
						</div>
					</div>
				{/if}
			</div>
		</div>
	</section>

	<!-- ==========================================================================
2. KONTEN UTAMA & PANEL REGISTRASI / KONTAK
	     ========================================================================== -->
	<section class="bg-gray-50 py-12 lg:py-16">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
				<!-- Kolom Kiri: Deskripsi Kegiatan -->
				<div class="space-y-8 lg:col-span-8">
					<div class="rounded-3xl border border-gray-200 bg-white p-7 sm:p-10">
						<h2 class="text-heading-3 text-black-950">Deskripsi Kegiatan</h2>

						<div class="mt-5 space-y-4 text-base leading-relaxed text-gray-700">
							{#each agenda.description as paragraph, i (i)}
								<p>{paragraph}</p>
							{/each}

							{#if agenda.component}
								{@const Content = agenda.component}
								<div class="prose max-w-none text-gray-700">
									<Content />
								</div>
							{/if}
						</div>

						<div class="mt-8 border-t border-gray-100 pt-6">
							<a
								href={resolve('/(public)/agenda')}
								class="inline-flex items-center gap-2 text-sm font-medium text-black-950 transition-colors hover:text-red-600"
							>
								<ArrowLeft class="h-4 w-4" />
								Kembali ke daftar agenda
							</a>
						</div>
					</div>
				</div>

				<!-- Kolom Kanan: Kartu Info Jadwal & CTA Pendaftaran / Kontak -->
				<aside class="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
					<div class="rounded-3xl border border-gray-200 bg-white p-7 shadow-xs">
						<span class="text-label-caps text-red-600">Informasi Pelaksanaan</span>

						<dl class="mt-5 space-y-4">
							<div class="flex items-start gap-3.5">
								<div
									class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600"
								>
									<Calendar class="h-4 w-4" />
								</div>
								<div>
									<dt class="text-xs font-medium text-gray-500">Tanggal</dt>
									<dd class="mt-0.5 text-sm font-semibold text-black-950">
										{formatFullDate(agenda.date)}
									</dd>
								</div>
							</div>

							<div class="flex items-start gap-3.5">
								<div
									class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600"
								>
									<Clock class="h-4 w-4" />
								</div>
								<div>
									<dt class="text-xs font-medium text-gray-500">Waktu</dt>
									<dd class="mt-0.5 text-sm font-semibold text-black-950">
										{agenda.time}
									</dd>
								</div>
							</div>

							<div class="flex items-start gap-3.5">
								<div
									class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600"
								>
									<MapPin class="h-4 w-4" />
								</div>
								<div>
									<dt class="text-xs font-medium text-gray-500">Lokasi / Platform</dt>
									<dd class="mt-0.5 text-sm font-semibold text-black-950">
										{agenda.location}
									</dd>
								</div>
							</div>

							{#if agenda.speaker}
								<div class="flex items-start gap-3.5">
									<div
										class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600"
									>
										<UserCheck class="h-4 w-4" />
									</div>
									<div>
										<dt class="text-xs font-medium text-gray-500">Pemateri / Penyelenggara</dt>
										<dd class="mt-0.5 text-sm font-semibold text-black-950">
											{agenda.speaker}
										</dd>
									</div>
								</div>
							{/if}
						</dl>

						<div class="mt-7 space-y-2.5 border-t border-gray-100 pt-6">
							{#if agenda.registrationUrl}
								<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
								<a
									href={agenda.registrationUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
								>
									{agenda.registrationLabel ?? 'Daftar Sekarang'}
									<ExternalLink class="h-4 w-4" />
								</a>
							{/if}

							<button
								type="button"
								onclick={copyLink}
								class="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-medium text-black-950 transition-colors hover:border-black-950"
							>
								<Share2 class="h-4 w-4" />
								{copied ? 'Tautan tersalin!' : 'Bagikan agenda ini'}
							</button>
						</div>
					</div>
				</aside>
			</div>

			<!-- Agenda Lainnya -->
			{#if relatedAgendas.length > 0}
				<div class="mt-16 border-t border-gray-200 pt-12">
					<div class="flex items-center justify-between">
						<div>
							<span class="text-label-caps text-red-600">Agenda Lainnya</span>
							<h2 class="text-heading-3 mt-1 text-black-950">Kegiatan terdekat lainnya.</h2>
						</div>
						<a
							href={resolve('/(public)/agenda')}
							class="text-sm font-medium text-red-600 hover:text-red-700"
						>
							Lihat semua &rarr;
						</a>
					</div>

					<div class="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
						{#each relatedAgendas as item (item.slug)}
							<a
								href="{resolve('/(public)/agenda')}/{item.slug}"
								class="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-red-600/40 hover:shadow-md"
							>
								<span class="text-label-caps text-[10px] text-red-600">{item.category}</span>
								<h3
									class="text-heading-4 mt-2 line-clamp-2 text-black-950 transition-colors group-hover:text-red-600"
								>
									{item.title}
								</h3>
								<p class="mt-3 text-xs text-gray-500">
									{formatShortDate(item.date)} &bull; {item.location}
								</p>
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
			<span class="text-label-caps text-red-600">404 • Agenda Tidak Ditemukan</span>
			<h1 class="text-heading-2 mt-3 text-black-950">Jadwal kegiatan tidak tersedia.</h1>
			<p class="mt-3 text-sm text-gray-600">
				Tautan agenda mungkin sudah dipindahkan atau belum tersedia di daftar kegiatan SPARK.
			</p>
			<a
				href={resolve('/(public)/agenda')}
				class="mt-7 inline-flex items-center gap-2 rounded-full bg-black-950 px-6 py-3 text-sm font-medium text-white hover:bg-black-800"
			>
				<ArrowLeft class="h-4 w-4" />
				Kembali ke Daftar Agenda
			</a>
		</div>
	</section>
{/if}
