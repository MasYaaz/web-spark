<script lang="ts">
	import { resolve } from '$app/paths';

	interface AgendaItem {
		id?: string;
		title: string;
		slug: string;
		excerpt?: string | null;
		cover_image_url?: string | null;
		published_at: string | Date | null;
		category_name?: string | null;
	}

	let { data }: { data: { agendas: AgendaItem[] } } = $props();

	const fallbackAgendas: AgendaItem[] = [
		{
			slug: 'workshop-ui-ux-figma',
			category_name: 'WORKSHOP',
			title: 'Workshop UI/UX dengan Figma',
			published_at: '2026-11-21T09:00:00Z'
		},
		{
			slug: 'seminar-karier-teknologi',
			category_name: 'SEMINAR',
			title: 'Seminar Karier di Dunia Teknologi',
			published_at: '2026-12-05T13:00:00Z'
		},
		{
			slug: 'spark-hackathon-24-jam',
			category_name: 'HACKATHON',
			title: 'SPARK Hackathon 24 Jam',
			published_at: '2026-12-19T08:00:00Z'
		}
	];

	const displayAgendas = $derived(data?.agendas?.length > 0 ? data.agendas : fallbackAgendas);

	const featuredProjects = [
		{
			slug: 'aplikasi-absensi-pintar',
			title: 'Aplikasi Absensi Pintar',
			author: 'Oleh Rizky Pratama',
			tags: ['React', 'Python', 'IoT'],
			visual: 'sphere'
		},
		{
			slug: 'platform-event-kampus',
			title: 'Platform Event Kampus',
			author: 'Oleh Anisa Rahmawati',
			tags: ['SvelteKit', 'PostgreSQL', 'Tailwind'],
			visual: 'ring'
		},
		{
			slug: 'dashboard-analitik-komunitas',
			title: 'Dashboard Analitik Komunitas',
			author: 'Oleh Fajar Wicaksono',
			tags: ['Next.js', 'AI', 'Analytics'],
			visual: 'cube'
		}
	];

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
</script>

<svelte:head>
	<title>SPARK — Bangun. Belajar. Berkarya Bersama.</title>
	<meta
		name="description"
		content="SPARK adalah rumah bagi mahasiswa dan pengembang muda peminatan Sistem Informasi untuk berkolaborasi, berbagi ilmu, dan melahirkan karya digital nyata."
	/>
</svelte:head>

<!-- ==========================================================================
     1. HERO SECTION (DARK)
     ========================================================================== -->
<section class="relative overflow-hidden bg-black-950 pt-12 pb-20 text-white lg:pt-20 lg:pb-28">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
			<!-- Left Copy & Stats -->
			<div class="lg:col-span-6">
				<span
					class="text-label-caps mb-5 inline-block rounded-full bg-red-600/20 px-3.5 py-1.5 text-red-500 lg:hidden"
				>
					Komunitas Sistem Informasi
				</span>

				<h1 class="text-heading-1 sm:text-display-xl text-white">
					Bangun. Belajar. Berkarya Bersama.
				</h1>

				<p class="text-body-l mt-6 max-w-xl text-gray-100">
					SPARK adalah rumah bagi mahasiswa dan pengembang muda untuk berkolaborasi, berbagi ilmu,
					dan melahirkan karya digital nyata di bidang teknologi &amp; Sistem Informasi.
				</p>

				<!-- CTA Buttons -->
				<div class="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
					<a
						href="{resolve('/profil')}#gabung"
						class="rounded-full bg-red-600 px-7 py-3.5 text-center text-sm font-medium text-white transition-colors hover:bg-red-700"
					>
						Gabung Komunitas
					</a>
					<a
						href={resolve('/project')}
						class="rounded-full border border-black-600 px-7 py-3.5 text-center text-sm font-medium text-white transition-colors hover:border-white hover:bg-black-900"
					>
						Lihat Etalase Project
					</a>
				</div>

				<!-- Metrics -->
				<div class="mt-12 grid grid-cols-3 gap-6 border-t border-black-800 pt-8 sm:max-w-md">
					<div>
						<p class="font-display text-2xl font-bold text-white sm:text-3xl">120+</p>
						<p class="mt-1 text-xs text-gray-100">Anggota aktif</p>
					</div>
					<div>
						<p class="font-display text-2xl font-bold text-white sm:text-3xl">48</p>
						<p class="mt-1 text-xs text-gray-100">Proyek diselesaikan</p>
					</div>
					<div>
						<p class="font-display text-2xl font-bold text-white sm:text-3xl">25</p>
						<p class="mt-1 text-xs text-gray-100">Kegiatan per tahun</p>
					</div>
				</div>
			</div>

			<!-- Right 3D Geometric Visual Composition -->
			<div class="relative flex items-center justify-center lg:col-span-6">
				<div class="relative h-80 w-full max-w-md sm:h-96" aria-hidden="true">
					<!-- Ambient Red Glow -->
					<div
						class="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/20 blur-3xl"
					></div>

					<!-- 4-Point Red Spark Star (Top Left) -->
					<svg
						class="absolute top-4 left-8 h-14 w-14 text-red-600 drop-shadow-[0_10px_20px_rgba(225,29,46,0.4)]"
						viewBox="0 0 24 24"
						fill="currentColor"
					>
						<path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
					</svg>

					<!-- Metallic White Ring (Top Right) -->
					<div
						class="absolute top-2 right-6 h-20 w-20 rounded-full border-[14px] border-gray-200 bg-transparent shadow-[0_15px_30px_rgba(0,0,0,0.6)]"
					></div>

					<!-- Dark Isometric Platform -->
					<div
						class="absolute bottom-6 left-1/2 h-44 w-44 -translate-x-1/2 rotate-45 rounded-2xl border border-black-700 bg-gradient-to-br from-black-800 to-black-950 shadow-2xl"
					></div>

					<!-- Main 3D Red Isometric Cube -->
					<svg
						class="absolute top-1/2 left-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_25px_35px_rgba(0,0,0,0.8)]"
						viewBox="0 0 200 200"
					>
						<polygon points="100,20 175,62 100,104 25,62" fill="#FF3B47" />
						<polygon points="25,62 100,104 100,185 25,143" fill="#E11D2E" />
						<polygon points="175,62 100,104 100,185 175,143" fill="#9F121E" />
					</svg>

					<!-- Glossy Red Sphere (Bottom Left) -->
					<div
						class="absolute bottom-14 left-6 h-16 w-16 rounded-full bg-gradient-to-br from-red-500 via-red-600 to-red-900 shadow-[0_15px_25px_rgba(0,0,0,0.7)]"
					></div>

					<!-- Mini White Cube (Bottom Right) -->
					<svg class="absolute right-8 bottom-8 h-12 w-12 drop-shadow-xl" viewBox="0 0 100 100">
						<polygon points="50,10 90,32 50,54 10,32" fill="#FFFFFF" />
						<polygon points="10,32 50,54 50,92 10,70" fill="#E4E4E4" />
						<polygon points="90,32 50,54 50,92 90,70" fill="#A3A3A3" />
					</svg>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- ==========================================================================
     2. TENTANG KAMI / PILAR KOMUNITAS (WHITE)
     ========================================================================== -->
<section class="bg-white py-20 lg:py-28">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
			<!-- Left Heading -->
			<div class="lg:col-span-5">
				<span class="text-label-caps text-red-600">Tentang Kami</span>
				<h2 class="text-heading-2 mt-3 text-black-950">Tempat ide tumbuh jadi produk nyata.</h2>
				<p class="text-body-m mt-4 text-gray-600">
					Kami mempertemukan anggota dari berbagai latar, belajar lewat proyek nyata di bidang AI,
					IoT, dan Cybersecurity—bukan sekadar teori.
				</p>
				<div class="mt-7">
					<a
						href={resolve('/profil')}
						class="inline-flex items-center rounded-full bg-black-950 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-black-800"
					>
						Kenali SPARK
					</a>
				</div>
			</div>

			<!-- Right 3 Pillar Cards -->
			<div class="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-7">
				<!-- Card 1 -->
				<div
					class="rounded-2xl border border-gray-200/80 bg-gray-50 p-6 transition-shadow hover:shadow-md"
				>
					<div class="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50">
						<svg class="h-7 w-7" viewBox="0 0 100 100">
							<polygon points="50,10 90,32 50,54 10,32" fill="#FF3B47" />
							<polygon points="10,32 50,54 50,92 10,70" fill="#E11D2E" />
							<polygon points="90,32 50,54 50,92 90,70" fill="#B3121F" />
						</svg>
					</div>
					<h3 class="text-heading-4 text-black-950">Belajar Bersama</h3>
					<p class="mt-2 text-sm leading-relaxed text-gray-600">
						Workshop, mentoring, dan sesi berbagi ilmu rutin lintas peminatan Sistem Informasi.
					</p>
				</div>

				<!-- Card 2 -->
				<div
					class="rounded-2xl border border-gray-200/80 bg-gray-50 p-6 transition-shadow hover:shadow-md"
				>
					<div class="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gray-200/60">
						<svg class="h-7 w-7" viewBox="0 0 100 100">
							<polygon points="50,10 90,32 50,54 10,32" fill="#3A3A3A" />
							<polygon points="10,32 50,54 50,92 10,70" fill="#1B1B1B" />
							<polygon points="90,32 50,54 50,92 90,70" fill="#0A0A0A" />
						</svg>
					</div>
					<h3 class="text-heading-4 text-black-950">Kolaborasi Proyek</h3>
					<p class="mt-2 text-sm leading-relaxed text-gray-600">
						Tim lintas divisi membangun produk digital dan riset aplikatif dari nol hingga rilis.
					</p>
				</div>

				<!-- Card 3 -->
				<div
					class="rounded-2xl border border-gray-200/80 bg-gray-50 p-6 transition-shadow hover:shadow-md"
				>
					<div
						class="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-xs"
					>
						<svg class="h-7 w-7" viewBox="0 0 100 100">
							<polygon points="50,10 90,32 50,54 10,32" fill="#FFFFFF" />
							<polygon points="10,32 50,54 50,92 10,70" fill="#E4E4E4" />
							<polygon points="90,32 50,54 50,92 90,70" fill="#A3A3A3" />
						</svg>
					</div>
					<h3 class="text-heading-4 text-black-950">Jejaring Industri</h3>
					<p class="mt-2 text-sm leading-relaxed text-gray-600">
						Terhubung langsung dengan dosen pembimbing, alumni, dan praktisi profesional.
					</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- ==========================================================================
     3. AGENDA & KEGIATAN (LIGHT GRAY)
     ========================================================================== -->
<section class="bg-gray-50 py-20 lg:py-28">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Section Header -->
		<div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
			<div>
				<span class="text-label-caps text-red-600">Agenda &amp; Kegiatan</span>
				<h2 class="text-heading-2 mt-2 text-black-950">Kegiatan yang bisa kamu ikuti.</h2>
			</div>
			<a
				href={resolve('/agenda')}
				class="hidden items-center gap-1.5 rounded-full border border-black-950 px-5 py-2.5 text-sm font-medium text-black-950 transition-colors hover:bg-black-950 hover:text-white sm:inline-flex"
			>
				Semua Agenda <span aria-hidden="true">&rarr;</span>
			</a>
		</div>

		<!-- Cards Grid -->
		<div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
			{#each displayAgendas as item, idx (item.slug)}
				{@const badge = formatBadgeDate(item.published_at)}
				<article
					class="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all hover:-translate-y-1 hover:shadow-lg"
				>
					<!-- Card Banner Header -->
					<div
						class="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-black-950 via-black-900 to-red-900 p-6"
					>
						<!-- Date Badge -->
						<div
							class="absolute top-4 left-4 flex h-12 w-11 flex-col items-center justify-center rounded-xl bg-white text-center shadow-md"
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
							<!-- Geometric Accent Icon -->
							<svg
								class="h-16 w-16 drop-shadow-2xl transition-transform duration-300 group-hover:scale-110"
								viewBox="0 0 100 100"
							>
								{#if idx === 0}
									<polygon points="50,10 90,32 50,54 10,32" fill="#FF3B47" />
									<polygon points="10,32 50,54 50,92 10,70" fill="#E11D2E" />
									<polygon points="90,32 50,54 50,92 90,70" fill="#9F121E" />
								{:else if idx === 1}
									<polygon points="50,10 90,32 50,54 10,32" fill="#3A3A3A" />
									<polygon points="10,32 50,54 50,92 10,70" fill="#1B1B1B" />
									<polygon points="90,32 50,54 50,92 90,70" fill="#0A0A0A" />
								{:else}
									<polygon points="50,10 90,32 50,54 10,32" fill="#FFFFFF" />
									<polygon points="10,32 50,54 50,92 10,70" fill="#E4E4E4" />
									<polygon points="90,32 50,54 50,92 90,70" fill="#A3A3A3" />
								{/if}
							</svg>
						{/if}
					</div>

					<!-- Card Content -->
					<div class="flex flex-1 flex-col justify-between p-6">
						<div>
							<span class="text-label-caps text-red-600">
								{item.category_name || 'KEGIATAN'}
							</span>
							<h3 class="text-heading-4 mt-2 line-clamp-2 text-black-950">
								{item.title}
							</h3>
							<p class="mt-2 text-xs text-gray-600">
								{formatFullDate(item.published_at)}
							</p>
						</div>

						<div class="mt-5 pt-2">
							<a
								href="{resolve('/agenda')}/{item.slug}"
								class="inline-flex items-center gap-1 text-sm font-medium text-red-600 transition-colors hover:text-red-700"
							>
								Lihat detail <span aria-hidden="true">&rarr;</span>
							</a>
						</div>
					</div>
				</article>
			{/each}
		</div>

		<!-- Mobile "Semua Agenda" Button -->
		<div class="mt-8 sm:hidden">
			<a
				href={resolve('/agenda')}
				class="inline-flex items-center gap-1.5 rounded-full border border-black-950 px-6 py-3 text-sm font-medium text-black-950"
			>
				Semua Agenda <span aria-hidden="true">&rarr;</span>
			</a>
		</div>
	</div>
</section>

<!-- ==========================================================================
     4. ETALASE PROJECT (DARK)
     ========================================================================== -->
<section class="bg-black-950 py-20 text-white lg:py-28">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Section Header -->
		<div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
			<div>
				<span class="text-label-caps text-red-500">Etalase Project</span>
				<h2 class="text-heading-2 mt-2 text-white">Karya terbaik anggota SPARK.</h2>
			</div>
			<a
				href={resolve('/project')}
				class="hidden items-center gap-1.5 rounded-full border border-black-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-black-900 sm:inline-flex"
			>
				Jelajahi Project <span aria-hidden="true">&rarr;</span>
			</a>
		</div>

		<!-- Project Cards Grid -->
		<div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
			{#each featuredProjects as project (project.slug)}
				<a
					href="{resolve('/project')}/{project.slug}"
					class="group flex flex-col overflow-hidden rounded-2xl border border-black-800 bg-black-900 transition-all hover:-translate-y-1 hover:border-black-600"
				>
					<!-- Project Visual Thumbnail -->
					<div
						class="flex h-48 items-center justify-center bg-gradient-to-br from-black-800 via-black-900 to-red-900 p-6"
					>
						{#if project.visual === 'sphere'}
							<div
								class="h-20 w-20 rounded-full bg-gradient-to-br from-red-500 via-red-600 to-red-900 shadow-2xl transition-transform duration-300 group-hover:scale-110"
							></div>
						{:else if project.visual === 'ring'}
							<div
								class="h-20 w-20 rounded-full border-[14px] border-gray-200 shadow-2xl transition-transform duration-300 group-hover:scale-110"
							></div>
						{:else}
							<svg
								class="h-20 w-20 drop-shadow-2xl transition-transform duration-300 group-hover:scale-110"
								viewBox="0 0 100 100"
							>
								<polygon points="50,10 90,32 50,54 10,32" fill="#FF3B47" />
								<polygon points="10,32 50,54 50,92 10,70" fill="#E11D2E" />
								<polygon points="90,32 50,54 50,92 90,70" fill="#9F121E" />
							</svg>
						{/if}
					</div>

					<!-- Project Info -->
					<div class="flex flex-1 flex-col justify-between p-6">
						<div>
							<h3 class="text-heading-4 text-white transition-colors group-hover:text-red-500">
								{project.title}
							</h3>
							<p class="mt-1.5 text-xs text-gray-100">{project.author}</p>
						</div>

						<div class="mt-5 flex flex-wrap gap-2">
							{#each project.tags as tag (tag)}
								<span
									class="rounded-full border border-black-700 bg-black-800 px-3 py-1 text-xs text-gray-100"
								>
									{tag}
								</span>
							{/each}
						</div>
					</div>
				</a>
			{/each}
		</div>

		<!-- Mobile "Jelajahi Project" Button -->
		<div class="mt-8 sm:hidden">
			<a
				href={resolve('/project')}
				class="inline-flex items-center gap-1.5 rounded-full border border-black-600 px-6 py-3 text-sm font-medium text-white"
			>
				Jelajahi Project <span aria-hidden="true">&rarr;</span>
			</a>
		</div>
	</div>
</section>

<!-- ==========================================================================
     5. CALL TO ACTION (CTA) BANNER
     ========================================================================== -->
<section class="bg-black-950 pb-20 lg:bg-white lg:py-20">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div
			class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-red-700 via-red-600 to-red-500 px-6 py-12 text-center text-white shadow-xl sm:px-12 lg:flex lg:items-center lg:justify-between lg:px-16 lg:py-16 lg:text-left"
		>
			<div class="relative z-10 max-w-xl">
				<h2 class="text-heading-2 text-white">Siap bergabung dengan SPARK?</h2>
				<p class="text-body-m mt-3 text-red-50">
					Daftar sekarang, kenali komunitasnya, dan mulai berkarya bersama 120+ anggota lain.
				</p>

				<div class="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row lg:justify-start">
					<a
						href="{resolve('/profil')}#gabung"
						class="rounded-full bg-black-950 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-black-800"
					>
						Daftar Jadi Anggota
					</a>
					<a
						href={resolve('/profil')}
						class="hidden rounded-full border border-white/40 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10 sm:inline-block"
					>
						Pelajari Dulu
					</a>
				</div>
			</div>

			<!-- Right Decorative 3D Shapes (Desktop) -->
			<div class="relative mt-10 hidden items-center gap-6 lg:mt-0 lg:flex" aria-hidden="true">
				<div class="h-28 w-28 rounded-full border-[18px] border-gray-200 shadow-2xl"></div>
				<svg class="h-20 w-20 text-red-900/80" viewBox="0 0 24 24" fill="currentColor">
					<path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
				</svg>
			</div>
		</div>
	</div>
</section>
