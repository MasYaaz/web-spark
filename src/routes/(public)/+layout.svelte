<script lang="ts">
	import type { Snippet } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import Navbar from '#lib/components/Navbar.svelte';
	import Footer from '#lib/components/Footer.svelte';

	let { children }: { children: Snippet } = $props();

	// Sesuaikan urutan ini dengan urutan menu di Navbar kamu
	const routeOrder = ['/beranda', '/profil', '/agenda', '/berita', '/proyek'];

	function getRouteIndex(pathname: string): number {
		const cleanPath = pathname.replace(/\/$/, '') || '/beranda';
		return routeOrder.findIndex(
			(route) => cleanPath === route || cleanPath.startsWith(`${route}/`)
		);
	}

	function getDepth(pathname: string): number {
		return pathname
			.replace(/^\/|\/$/g, '')
			.split('/')
			.filter(Boolean).length;
	}

	onNavigate((navigation) => {
		if (!document.startViewTransition || !navigation.from || !navigation.to) return;

		const fromPath = navigation.from.url.pathname.replace(/\/$/, '') || '/beranda';
		const toPath = navigation.to.url.pathname.replace(/\/$/, '') || '/beranda';

		// 1. Jika mengklik halaman yang sedang aktif, jangan animasikan
		if (fromPath === toPath) return;

		// 2. Tentukan arah transisi (forward = geser ke kiri, backward = geser ke kanan)
		const fromIdx = getRouteIndex(fromPath);
		const toIdx = getRouteIndex(toPath);

		let direction: 'forward' | 'backward' = 'forward';

		if (fromIdx !== -1 && toIdx !== -1 && fromIdx !== toIdx) {
			direction = toIdx > fromIdx ? 'forward' : 'backward';
		} else if (fromIdx === toIdx && fromIdx !== -1) {
			// Pindah di dalam bagian yang sama (misal: /agenda -> /agenda/slug vs kembali)
			direction = getDepth(toPath) >= getDepth(fromPath) ? 'forward' : 'backward';
		} else if (navigation.type === 'popstate' && (navigation.delta ?? 0) < 0) {
			// Tombol Back browser
			direction = 'backward';
		}

		document.documentElement.dataset.transitionDir = direction;

		return new Promise((resolve) => {
			const transition = document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});

			void transition.finished.finally(() => {
				delete document.documentElement.dataset.transitionDir;
			});
		});
	});
</script>

<div class="flex min-h-screen flex-col bg-white text-black-950">
	<Navbar />
	<main class="flex-1 overflow-x-hidden" style="view-transition-name: main-content;">
		{@render children()}
	</main>
	<Footer />
</div>
