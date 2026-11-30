<script lang="ts">
	import { resolve } from '$app/paths';
	import SevaImg from '#lib/assets/anggota/seva.webp';
</script>

<svelte:head>
	<title>Mengenal ESP - Detail Modul - SPARK</title>
</svelte:head>

<!-- Full dark background wrapper -->
<div class="relative min-h-screen bg-black-950 overflow-hidden">
	<!-- Decorative diagonal stripes - top left -->
	<div class="absolute top-0 left-0 w-80 h-80 pointer-events-none opacity-60">
		<div class="absolute top-6 -left-10 w-72 h-1.5 bg-red-600 rotate-[-40deg] rounded-full"></div>
		<div class="absolute top-14 -left-6 w-60 h-1.5 bg-red-600 rotate-[-40deg] rounded-full"></div>
		<div class="absolute top-22 -left-2 w-48 h-1.5 bg-red-600 rotate-[-40deg] rounded-full"></div>
		<div class="absolute top-30 left-2 w-36 h-1.5 bg-red-600 rotate-[-40deg] rounded-full"></div>
	</div>

	<!-- Decorative diagonal stripes - top right -->
	<div class="absolute top-0 right-0 w-80 h-80 pointer-events-none opacity-60">
		<div class="absolute top-6 -right-10 w-72 h-1.5 bg-red-600 rotate-[40deg] rounded-full"></div>
		<div class="absolute top-14 -right-6 w-60 h-1.5 bg-red-600 rotate-[40deg] rounded-full"></div>
		<div class="absolute top-22 -right-2 w-48 h-1.5 bg-red-600 rotate-[40deg] rounded-full"></div>
		<div class="absolute top-30 right-2 w-36 h-1.5 bg-red-600 rotate-[40deg] rounded-full"></div>
	</div>

	<!-- Dot pattern - left -->
	<div class="absolute top-32 left-6 pointer-events-none opacity-30">
		<div class="grid grid-cols-4 gap-2">
			{#each Array(20) as _}
				<div class="w-1.5 h-1.5 rounded-full bg-red-500"></div>
			{/each}
		</div>
	</div>

	<!-- Large S watermark -->
	<div class="absolute top-16 right-8 pointer-events-none select-none">
		<span class="text-[200px] font-display font-extrabold leading-none text-white/[0.04]">S</span>
	</div>

	<!-- Bottom decorative stripes -->
	<div class="absolute bottom-0 left-0 w-96 h-64 pointer-events-none opacity-50">
		<div class="absolute bottom-8 -left-16 w-80 h-1.5 bg-red-600 rotate-[35deg] rounded-full"></div>
		<div class="absolute bottom-16 -left-10 w-64 h-1.5 bg-red-600 rotate-[35deg] rounded-full"></div>
		<div class="absolute bottom-24 -left-4 w-52 h-1.5 bg-red-600 rotate-[35deg] rounded-full"></div>
	</div>
	<div class="absolute bottom-0 right-0 w-96 h-64 pointer-events-none opacity-50">
		<div class="absolute bottom-8 -right-16 w-80 h-1.5 bg-red-600 rotate-[-35deg] rounded-full"></div>
		<div class="absolute bottom-16 -right-10 w-64 h-1.5 bg-red-600 rotate-[-35deg] rounded-full"></div>
		<div class="absolute bottom-24 -right-4 w-52 h-1.5 bg-red-600 rotate-[-35deg] rounded-full"></div>
	</div>

	<!-- Main content -->
	<div class="relative z-10 mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
		<!-- Header -->
		<div class="mb-8">
			<div class="mb-6">
				<a href={resolve('/(public)/belajar')} class="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-red-400 transition-colors">
					<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
					</svg>
					Kembali ke Menu Belajar
				</a>
			</div>
			<h1 class="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
				Modul <span class="text-red-500">Pembelajaran</span>
			</h1>
			<p class="mt-4 text-base text-gray-200 leading-relaxed max-w-3xl">
				Modul ini digunakan untuk mengenalkan secara detail mengenai ESP32 yang digunakan dalam proyek IoT, diambil dari open source publik dan dimodifikasi serta disesuaikan agar selaras dengan yang digunakan pada komunitas SPARK.
			</p>
		</div>

		<!-- Author Card -->
		<div class="mb-8 rounded-2xl border border-black-700 bg-black-900/80 backdrop-blur-sm p-6 shadow-2xl">
			<div class="flex flex-col sm:flex-row items-center gap-6">
				<div class="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-full border-2 border-red-600/50 bg-black-950 shadow-lg">
					<img src={SevaImg} alt="svanggryp" class="h-full w-full object-cover object-center" />
				</div>
				<div class="flex-1 text-center sm:text-left w-full">
					<h3 class="text-xl font-bold text-white">Dimodifikasi oleh <span class="text-red-500 font-extrabold">svanggryp</span></h3>
					<p class="mt-1.5 text-sm text-gray-200 leading-relaxed">
						Modifikasi dan Penyesuaian materi agar selaras dengan standar dan kebutuhan pembelajaran di komunitas SPARK.
					</p>
					<div class="mt-4 flex flex-wrap justify-center sm:justify-start gap-3">
						<a href="https://github.com/MrPewX/esp32-labs" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-lg bg-black-800 px-4 py-2.5 text-xs font-semibold text-white border border-black-600 hover:border-red-600 hover:bg-black-700 transition-all shadow-sm">
							<svg class="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
							<span>Repository GitHub Modifikasi</span>
						</a>
						<a href="https://dsc.gg/sparkuinsa" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-red-700 transition-all shadow-sm border border-red-500">
							<svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03z"/></svg>
							<span>Discord Resmi SPARK</span>
						</a>
					</div>
				</div>
			</div>
		</div>

		<!-- Live Preview -->
		<div class="mb-8 rounded-2xl border border-black-700 bg-black-900/80 backdrop-blur-sm p-6 shadow-2xl">
			<div class="flex items-center justify-between mb-4">
				<h2 class="text-lg font-bold text-white flex items-center gap-2">
					<span class="h-3 w-3 rounded-full bg-red-600 animate-pulse"></span>
					Live Preview Web ESP Labs
				</h2>
				<a href="https://esp32-labs-eta.vercel.app/#/?lang=id" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 rounded-lg border border-black-600 bg-black-800 px-4 py-2 text-xs font-semibold text-white hover:border-red-600 hover:bg-black-700 transition-all shadow-sm">
					<svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
						<path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
					</svg>
					Buka Fullscreen ↗
				</a>
			</div>
			<!-- Static preview image instead of iframe (site blocks embedding) -->
			<a href="https://esp32-labs-eta.vercel.app/#/?lang=id" target="_blank" rel="noopener noreferrer" class="group/preview relative block w-full overflow-hidden rounded-xl border border-black-700 shadow-inner">
				<img
					src="/esp-labs-preview.jpg"
					alt="ESP32 Labs Preview"
					class="w-full object-cover object-top transition-transform duration-500 group-hover/preview:scale-[1.02]"
				/>
				<!-- Hover overlay -->
				<div class="absolute inset-0 bg-black-950/0 group-hover/preview:bg-black-950/40 transition-all duration-300 flex items-center justify-center">
					<div class="opacity-0 group-hover/preview:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-3">
						<div class="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-white shadow-xl">
							<svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
								<path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
							</svg>
						</div>
						<span class="text-white font-semibold text-sm">Buka ESP Labs →</span>
					</div>
				</div>
			</a>
			<p class="mt-3 text-xs text-center text-gray-400">
				Klik preview di atas atau buka langsung ke <a href="https://esp32-labs-eta.vercel.app/#/?lang=id" target="_blank" class="text-red-400 underline hover:text-red-300">esp32-labs-eta.vercel.app</a>.
			</p>
		</div>

		<!-- Contribution -->
		<div class="rounded-2xl border border-black-700 bg-black-900/80 backdrop-blur-sm p-6 text-center shadow-xl">
			<h3 class="text-lg font-bold text-white">Ingin Berkontribusi?</h3>
			<p class="mt-1.5 text-sm text-gray-200 max-w-2xl mx-auto">
				Silakan laporkan saran atau kendala melalui Discord resmi SPARK di <a href="https://dsc.gg/sparkuinsa" target="_blank" class="text-red-400 font-semibold underline hover:text-red-300">dsc.gg/sparkuinsa</a> atau melalui repository GitHub terkait.
			</p>
		</div>
	</div>
</div>
