<script lang="ts">
	import { resolve } from '$app/paths';

	const listBelajar = [
		{
			title: 'Mengenal ESP',
			description: 'Modul ini digunakan untuk mengenalkan secara detail mengenai ESP32 yang digunakan dalam proyek IoT, diambil dari open source public dan dimodifikasi serta disesuaikan agar selaras dengan kebutuhan komunitas SPARK.',
			href: '/(public)/belajar/mengenal-esp' as const,
			tag: 'Modul Utama',
			author: 'svanggryp',
			preview: '/esp-labs-preview.jpg'
		}
	];
</script>

<svelte:head>
	<title>Belajar - SPARK</title>
</svelte:head>

<!-- Dark background wrapper with decorative elements -->
<div class="relative min-h-screen bg-black-950 overflow-hidden">
	<!-- Gradient glow - top -->
	<div class="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none opacity-30">
		<div class="absolute inset-0 bg-gradient-to-b from-red-600/40 via-red-900/10 to-transparent blur-3xl rounded-full"></div>
	</div>

	<!-- Decorative diagonal stripes - top left -->
	<div class="absolute top-0 left-0 w-72 h-72 pointer-events-none opacity-50">
		<div class="absolute top-4 -left-8 w-64 h-1 bg-red-600 rotate-[-40deg] rounded-full"></div>
		<div class="absolute top-11 -left-4 w-52 h-1 bg-red-600 rotate-[-40deg] rounded-full"></div>
		<div class="absolute top-18 left-0 w-40 h-1 bg-red-600 rotate-[-40deg] rounded-full"></div>
	</div>

	<!-- Decorative diagonal stripes - top right -->
	<div class="absolute top-0 right-0 w-72 h-72 pointer-events-none opacity-50">
		<div class="absolute top-4 -right-8 w-64 h-1 bg-red-600 rotate-[40deg] rounded-full"></div>
		<div class="absolute top-11 -right-4 w-52 h-1 bg-red-600 rotate-[40deg] rounded-full"></div>
		<div class="absolute top-18 right-0 w-40 h-1 bg-red-600 rotate-[40deg] rounded-full"></div>
	</div>

	<!-- Dot pattern - left -->
	<div class="absolute top-28 left-6 pointer-events-none opacity-20">
		<div class="grid grid-cols-5 gap-2.5">
			{#each Array(25) as _}
				<div class="w-1.5 h-1.5 rounded-full bg-red-500"></div>
			{/each}
		</div>
	</div>

	<!-- Dot pattern - right -->
	<div class="absolute top-64 right-6 pointer-events-none opacity-20">
		<div class="grid grid-cols-5 gap-2.5">
			{#each Array(25) as _}
				<div class="w-1.5 h-1.5 rounded-full bg-red-500"></div>
			{/each}
		</div>
	</div>

	<!-- Large S watermark -->
	<div class="absolute top-10 right-10 pointer-events-none select-none">
		<span class="text-[250px] font-display font-extrabold leading-none text-white/[0.03]">S</span>
	</div>

	<!-- Subtle grid pattern overlay -->
	<div class="absolute inset-0 pointer-events-none opacity-[0.03]" style="background-image: url('data:image/svg+xml,%3Csvg width=%2240%22 height=%2240%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath d=%22M0 0h40v40H0z%22 fill=%22none%22 stroke=%22white%22 stroke-width=%220.5%22/%3E%3C/svg%3E');"></div>

	<!-- Main content -->
	<div class="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
		<div class="mb-10">
			<h1 class="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
				Pusat <span class="text-red-500">Belajar</span>
			</h1>
			<p class="mt-3 text-base text-gray-400 max-w-2xl">
				Pilih modul dan materi pembelajaran seputar sistem embedded, mikrokontroler, dan Internet of Things (IoT).
			</p>
		</div>

		<div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
			{#each listBelajar as item}
				<a
					href={resolve(item.href)}
					class="group relative flex flex-col overflow-hidden rounded-2xl border border-black-700 bg-black-900/80 backdrop-blur-sm shadow-xl transition-all duration-300 hover:border-red-600 hover:shadow-2xl hover:shadow-red-600/10 hover:-translate-y-1"
				>
					<!-- Preview Image -->
					<div class="relative h-48 w-full overflow-hidden">
						<img
							src={item.preview}
							alt="{item.title} preview"
							class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
						/>
						<!-- Gradient overlay -->
						<div class="absolute inset-0 bg-gradient-to-t from-black-950/80 via-black-950/20 to-transparent"></div>
						<!-- Tag badge on image -->
						<div class="absolute top-3 left-3">
							<span class="rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white shadow-lg backdrop-blur-sm">
								{item.tag}
							</span>
						</div>
						<!-- Icon on image -->
						<div class="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg bg-black-900/70 backdrop-blur-sm text-red-500 shadow-md group-hover:bg-red-600 group-hover:text-white transition-colors duration-300 border border-black-700/50">
							<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
							</svg>
						</div>
					</div>

					<!-- Content -->
					<div class="flex flex-1 flex-col justify-between p-5">
						<div>
							<h2 class="text-xl font-bold text-white group-hover:text-red-500 transition-colors duration-300">
								{item.title}
							</h2>
							<p class="mt-2 text-sm text-gray-400 leading-relaxed line-clamp-3">
								{item.description}
							</p>
						</div>

						<div class="mt-5 flex items-center justify-between border-t border-black-700 pt-4">
							<div class="flex items-center gap-2">
								<div class="h-6 w-6 rounded-full bg-red-900/50 flex items-center justify-center border border-red-800/30">
									<svg class="h-3 w-3 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
									</svg>
								</div>
								<span class="text-xs font-medium text-gray-500">Oleh <span class="text-white font-semibold">{item.author}</span></span>
							</div>
							<span class="flex items-center gap-1.5 text-sm font-semibold text-red-500 group-hover:text-red-400">
								<span>Buka Modul</span>
								<svg class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
								</svg>
							</span>
						</div>
					</div>
				</a>
			{/each}
		</div>
	</div>

	<!-- Bottom decorative stripes -->
	<div class="absolute bottom-0 left-0 w-80 h-48 pointer-events-none opacity-40">
		<div class="absolute bottom-6 -left-12 w-72 h-1 bg-red-600 rotate-[35deg] rounded-full"></div>
		<div class="absolute bottom-14 -left-6 w-56 h-1 bg-red-600 rotate-[35deg] rounded-full"></div>
	</div>
	<div class="absolute bottom-0 right-0 w-80 h-48 pointer-events-none opacity-40">
		<div class="absolute bottom-6 -right-12 w-72 h-1 bg-red-600 rotate-[-35deg] rounded-full"></div>
		<div class="absolute bottom-14 -right-6 w-56 h-1 bg-red-600 rotate-[-35deg] rounded-full"></div>
	</div>
</div>
