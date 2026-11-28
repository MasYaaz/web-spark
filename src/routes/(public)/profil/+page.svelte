<script lang="ts">
	import { resolve } from '$app/paths';

	const misiList = [
		'Menyelenggarakan pelatihan dan workshop teknologi secara rutin.',
		'Mendorong kolaborasi proyek nyata lintas divisi dan angkatan.',
		'Menyediakan etalase untuk memamerkan karya anggota ke publik.',
		'Membangun jejaring dengan alumni, industri, dan komunitas lain.'
	];

	const milestones = [
		{
			year: '2022',
			title: 'SPARK Berdiri',
			description: 'Dibentuk oleh sekelompok mahasiswa yang gemar membangun produk digital.'
		},
		{
			year: '2023',
			title: 'Divisi Terbentuk',
			description: 'Web, Mobile, UI/UX, dan Data menjadi pilar utama belajar anggota.'
		},
		{
			year: '2024',
			title: 'Hackathon Pertama',
			description: 'Menyelenggarakan hackathon 24 jam pertama dengan 40 peserta aktif.'
		},
		{
			year: '2026',
			title: '120+ Anggota',
			description: 'Etalase proyek publik diluncurkan bersama jejaring alumni dan industri.'
		}
	];

	const pengurusList = [
		{
			name: 'Aditya Nugraha',
			role: 'Ketua Umum',
			badge: 'KETUA',
			photoUrl: ''
		},
		{
			name: 'Salsabila Putri',
			role: 'Wakil Ketua',
			badge: 'WAKIL',
			photoUrl: ''
		},
		{
			name: 'Fajar Ramadhan',
			role: 'Sekretaris',
			badge: 'SEKRETARIS',
			photoUrl: ''
		},
		{
			name: 'Nabila Azzahra',
			role: 'Bendahara',
			badge: 'BENDAHARA',
			photoUrl: ''
		},
		{
			name: 'Rizky Pratama',
			role: 'Kepala Divisi',
			badge: 'WEB DEV',
			photoUrl: ''
		},
		{
			name: 'Dinda Maharani',
			role: 'Kepala Divisi',
			badge: 'UI/UX',
			photoUrl: ''
		},
		{
			name: 'Bagas Wicaksono',
			role: 'Kepala Divisi',
			badge: 'MOBILE',
			photoUrl: ''
		},
		{
			name: 'Citra Lestari',
			role: 'Kepala Divisi',
			badge: 'DATA',
			photoUrl: ''
		}
	];
</script>

<svelte:head>
	<title>Profil &amp; Struktur Pengurus — SPARK</title>
	<meta
		name="description"
		content="Mengenal SPARK lebih dekat: visi, misi, perjalanan komunitas dari tahun ke tahun, dan struktur pengurus SPARK."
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

				<span class="text-label-caps text-red-500">Profil Komunitas</span>

				<h1 class="text-heading-1 sm:text-display-xl mt-3 text-white">
					Mengenal SPARK lebih dekat.
				</h1>

				<p class="text-body-l mt-5 max-w-xl text-gray-200">
					Visi, misi, perjalanan, dan orang-orang di balik komunitas SPARK.
				</p>
			</div>

			<!-- Right Decorative 3D Ring (Desktop) -->
			<div class="hidden items-center justify-end lg:col-span-5 lg:flex" aria-hidden="true">
				<div class="relative flex h-64 w-64 items-center justify-center">
					<div class="absolute h-56 w-56 rounded-full bg-red-600/25 blur-3xl"></div>
					<div
						class="relative h-44 w-44 rounded-full border-26 border-red-600 bg-linear-to-tr from-red-900/40 to-transparent shadow-[0_25px_50px_rgba(225,29,46,0.35)]"
					></div>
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
						Menjadi komunitas teknologi yang melahirkan inovator muda berdampak dan berdaya saing.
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
			<span class="text-label-caps text-red-500">Sejarah</span>
			<h2 class="text-heading-2 mt-2 text-white">Perjalanan SPARK dari tahun ke tahun.</h2>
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
     4. STRUKTUR PENGURUS (WHITE)
     ========================================================================== -->
<section id="pengurus" class="scroll-mt-20 bg-white py-20 lg:py-28">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div>
			<span class="text-label-caps text-red-600">Struktur Pengurus</span>
			<h2 class="text-heading-2 mt-2 text-black-950">Orang-orang di balik SPARK.</h2>
		</div>

		<!-- Pengurus Cards Grid (2 columns on mobile, 4 columns on desktop) -->
		<div class="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
			{#each pengurusList as person (person.name)}
				<div
					class="flex flex-col items-center rounded-2xl border border-gray-200/90 bg-white px-4 py-7 text-center transition-all hover:-translate-y-1 hover:shadow-md sm:px-6 sm:py-8"
				>
					<!-- Avatar / Red Sphere Placeholder -->
					{#if person.photoUrl}
						<img
							src={person.photoUrl}
							alt={person.name}
							class="h-20 w-20 rounded-full object-cover shadow-md sm:h-24 sm:w-24"
						/>
					{:else}
						<div
							class="h-20 w-20 rounded-full bg-linear-to-br from-red-500 via-red-600 to-red-900 shadow-inner sm:h-24 sm:w-24"
							aria-hidden="true"
						></div>
					{/if}

					<h3 class="mt-5 font-display text-base font-bold text-black-950 sm:text-lg">
						{person.name}
					</h3>
					<p class="mt-1 text-xs text-gray-600 sm:text-sm">{person.role}</p>

					<span
						class="text-label-caps mt-4 inline-block rounded-full bg-red-50 px-3 py-1 text-[10px] font-bold text-red-600 sm:text-xs"
					>
						{person.badge}
					</span>
				</div>
			{/each}
		</div>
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
					Diskusi harian, informasi rekrutmen anggota baru, dan kolaborasi proyek dilakukan melalui
					server Discord resmi SPARK. Gabung sekarang untuk terhubung dengan pengurus dan anggota
					lainnya.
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
