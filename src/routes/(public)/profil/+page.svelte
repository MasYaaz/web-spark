<script lang="ts">
	import AnggotaCanvas from '#lib/components/AnggotaCanvas.svelte';
	import { resolve } from '$app/paths';

	const misiList = [
		'Menyelenggarakan pelatihan dan workshop praktis di bidang Internet of Things (IoT) serta Machine Learning.',
		'Mendorong riset terapan dan bedah studi kasus nyata untuk menghasilkan solusi teknologi tepat guna.',
		'Memfasilitasi proyek kolaboratif antar mahasiswa Program Studi Sistem Informasi UINSA dari purwarupa hingga implementasi.',
		'Membangun jejaring aktif bersama dosen pembimbing, HIMAPROSIF UINSA, alumni, dan praktisi industri.'
	];

	const milestones = [
		{
			year: 'Mei 2025',
			title: 'Pertemuan Perdana SPARK',
			description:
				'Komunitas SPARK (Specialized Knowledge & Research) resmi menggelar pertemuan perdana di Surabaya untuk memperkenalkan perangkat IoT dan menyatukan visi mahasiswa Sistem Informasi UINSA.'
		},
		{
			year: '2025',
			title: 'SI TALK 2025 & Penguatan Riset',
			description:
				'Memperkenalkan SPARK sebagai komunitas IoT Sistem Informasi lewat gelar wicara SI TALK 2025 bersama HIMAPROSIF UINSA serta memulai agenda studi kasus.'
		},
		{
			year: 'Akhir 2025',
			title: 'Ekspansi ke Machine Learning',
			description:
				'Memperluas cakupan riset dan eksplorasi teknis dengan merambah bidang Machine Learning untuk mendukung pengembangan sistem cerdas.'
		},
		{
			year: '2026',
			title: 'Platform & Etalase Proyek',
			description:
				'Meluncurkan portal komunitas SPARK untuk mendokumentasikan agenda, riset, dan karya kolaboratif mahasiswa Sistem Informasi UINSA.'
		}
	];
</script>

<svelte:head>
	<title>Profil Komunitas | SPARK SI UINSA</title>
	<meta
		name="description"
		content="Mengenal SPARK (Specialized Knowledge & Research) Program Studi Sistem Informasi UIN Sunan Ampel Surabaya: visi, misi, perjalanan komunitas IoT dan Machine Learning, serta struktur pengurus dan anggota SPARK."
	/>
</svelte:head>

<!-- ==========================================================================
1. HERO SECTION (DARK)
     ========================================================================== -->
<section class="relative overflow-hidden bg-black-950 pt-10 pb-20 text-white lg:pt-16 lg:pb-24">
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
					<span class="text-gray-200">Profil</span>
				</nav>

				<span class="text-label-caps text-red-500">
					Specialized Knowledge &amp; Research • SI UINSA
				</span>

				<h1 class="text-heading-1 sm:text-display-xl mt-3 text-white">
					Mengenal SPARK lebih dekat.
				</h1>

				<p class="text-body-l mt-5 max-w-2xl text-gray-200">
					Komunitas mahasiswa Program Studi Sistem Informasi, UIN Sunan Ampel Surabaya yang berfokus
					pada pengembangan <strong class="font-semibold text-white">
						Internet of Things (IoT)
					</strong>, <strong class="font-semibold text-white">Machine Learning</strong>, dan riset
					teknologi kolaboratif.
				</p>
			</div>

			<!-- Right Decorative Profile Visual (Desktop) -->
			<div class="hidden items-center justify-end lg:col-span-5 lg:flex" aria-hidden="true">
				<div class="relative flex h-68 w-68 items-center justify-center">
					<!-- Ambient Red Glow -->
					<div class="absolute h-56 w-56 rounded-full bg-red-600/25 blur-3xl"></div>

					<!-- Kartu Lapisan Belakang -->
					<div
						class="absolute h-48 w-44 translate-x-5 -translate-y-3 rotate-6 rounded-3xl border border-white/10 bg-black-900/90 shadow-xl"
					></div>

					<!-- Kartu Profil Utama -->
					<div
						class="relative flex h-52 w-46 -rotate-3 flex-col items-center justify-between rounded-3xl border border-white/15 bg-linear-to-b from-black-800 to-black-950 p-5 shadow-[0_25px_50px_rgba(225,29,46,0.3)]"
					>
						<!-- Lanyard / Notch -->
						<div class="h-1.5 w-10 rounded-full bg-white/15"></div>

						<!-- Avatar Komunitas 3D -->
						<div
							class="flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-red-500 via-red-600 to-red-900 shadow-lg shadow-red-600/30"
						>
							<svg class="h-11 w-11 text-white" viewBox="0 0 24 24" fill="none">
								<circle cx="12" cy="8" r="3.5" fill="currentColor" />
								<path
									d="M5.5 19.5C5.5 16.2 8.4 14 12 14C15.6 14 18.5 16.2 18.5 19.5"
									stroke="currentColor"
									stroke-width="2.4"
									stroke-linecap="round"
								/>
							</svg>
						</div>

						<!-- Placeholder Bar Identitas -->
						<div class="w-full space-y-2 text-center">
							<div class="mx-auto h-2.5 w-24 rounded-full bg-white/85"></div>
							<div class="mx-auto h-2 w-16 rounded-full bg-red-500/80"></div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- ==========================================================================
2. VISI & MISI (WHITE)
     ========================================================================== -->
<section id="visi-misi" class="scroll-mt-20 bg-white py-16 lg:py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
			<!-- Visi Card (Dark) -->
			<div
				class="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-black-950 p-8 text-white sm:p-10 lg:col-span-5"
			>
				<div>
					<span class="text-label-caps text-red-500">Visi</span>
					<h2 class="text-heading-3 mt-4 leading-snug text-white">
						Menjadi wadah kolaboratif mahasiswa Sistem Informasi UINSA yang produktif, risetif, dan
						solutif di bidang Internet of Things dan Machine Learning.
					</h2>
				</div>

				<!-- 3D Red Isometric Cube Accent -->
				<div class="mt-10 flex items-center justify-start" aria-hidden="true">
					<svg
						class="h-24 w-24 drop-shadow-[0_20px_30px_rgba(225,29,46,0.4)]"
						viewBox="0 0 200 200"
					>
						<polygon points="100,20 175,62 100,104 25,62" fill="#FF3B47" />
						<polygon points="25,62 100,104 100,185 25,143" fill="#E11D2E" />
						<polygon points="175,62 100,104 100,185 175,143" fill="#9F121E" />
					</svg>
				</div>
			</div>

			<!-- Misi Card (Light Gray) -->
			<div
				class="flex flex-col justify-center rounded-3xl border border-gray-200/80 bg-gray-50 p-8 sm:p-10 lg:col-span-7"
			>
				<span class="text-label-caps text-red-600">Misi</span>

				<ol class="mt-6 space-y-5">
					{#each misiList as misi, index (misi)}
						<li class="flex items-start gap-4">
							<span
								class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600 font-display text-xs font-bold text-white"
							>
								{index + 1}
							</span>
							<p class="text-body-m pt-0.5 text-black-800">{misi}</p>
						</li>
					{/each}
				</ol>
			</div>
		</div>
	</div>
</section>

<!-- ==========================================================================
3. SEJARAH / MILESTONE (DARK)
     ========================================================================== -->
<section id="sejarah" class="scroll-mt-20 bg-black-950 py-20 text-white lg:py-28">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div>
			<span class="text-label-caps text-red-500">Perjalanan SPARK</span>
			<h2 class="text-heading-2 mt-2 text-white">Langkah awal dan perkembangan komunitas.</h2>
		</div>

		<!-- Timeline Grid (Vertical left-border on mobile, Horizontal top-border on desktop) -->
		<div class="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
			{#each milestones as item (item.year)}
				<div class="border-l-2 border-red-600 pl-5 lg:border-t-2 lg:border-l-0 lg:pt-6 lg:pl-0">
					<p class="font-display text-2xl font-bold text-red-500 sm:text-3xl">
						{item.year}
					</p>
					<h3 class="text-heading-4 mt-2 text-white">{item.title}</h3>
					<p class="mt-2 text-sm leading-relaxed text-gray-200">
						{item.description}
					</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ==========================================================================
4. KANVAS INTERAKTIF TREE PENGURUS & ANGGOTA SPARK
     ========================================================================== -->
<section id="anggota" class="scroll-mt-20 bg-white py-20 lg:py-28">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Header Bersih -->
		<div>
			<span class="text-label-caps text-red-600">Pengurus &amp; Anggota Komunitas</span>
			<h2 class="text-heading-2 mt-2 text-black-950">Orang-orang di balik SPARK.</h2>
			<p class="mt-2 text-sm text-gray-600">
				Seret latar kanvas untuk menggeser tampilan, atau tarik kartu anggota untuk mengatur ulang
				susunan.
			</p>
		</div>

		<AnggotaCanvas />
	</div>
</section>

<!-- ==========================================================================
5. INFO GABUNG KOMUNITAS (#gabung)
     ========================================================================== -->
<section id="gabung" class="scroll-mt-20 bg-gray-50 py-16 lg:py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div
			class="flex flex-col items-start justify-between gap-8 rounded-3xl border border-gray-200 bg-white p-8 shadow-xs sm:p-12 lg:flex-row lg:items-center"
		>
			<div class="max-w-2xl">
				<span class="text-label-caps text-red-600">Bergabung Bersama Kami</span>
				<h2 class="text-heading-2 mt-2 text-black-950">Tertarik menjadi bagian dari SPARK?</h2>
				<p class="text-body-m mt-3 text-gray-600">
					Terbuka bagi mahasiswa Program Studi Sistem Informasi UIN Sunan Ampel Surabaya yang ingin
					belajar, berdiskusi, dan berkolaborasi dalam proyek IoT maupun Machine Learning.
				</p>
			</div>

			<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
				<a
					href="https://discord.com"
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-red-700"
				>
					Gabung Server Discord
				</a>
				<a
					href={resolve('/(public)/agenda')}
					class="inline-flex items-center justify-center rounded-full border border-black-950 px-7 py-3.5 text-sm font-medium text-black-950 transition-colors hover:bg-black-950 hover:text-white"
				>
					Lihat Agenda Terdekat
				</a>
			</div>
		</div>
	</div>
</section>
