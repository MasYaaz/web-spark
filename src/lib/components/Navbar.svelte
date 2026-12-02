<script lang="ts">
	import { slide } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Icon from '#lib/assets/favicon.svg';

	let isMobileMenuOpen = $state(false);
	let scrollY = $state(0);

	const isScrolled = $derived(scrollY > 10);

	const navLinks = [
		{ name: 'Beranda', href: '/(public)/beranda' as const },
		{ name: 'Profil', href: '/(public)/profil' as const },
		{ name: 'Agenda', href: '/(public)/agenda' as const },
		{ name: 'Berita', href: '/(public)/berita' as const },
		{ name: 'Proyek', href: '/(public)/proyek' as const },
		{ name: 'Belajar', href: '/(public)/belajar' as const }
	];

	function isActive(routeId: (typeof navLinks)[number]['href']) {
		const resolvedPath = resolve(routeId);
		const currentPath = page.url.pathname;

		return (
			page.route.id === routeId ||
			page.route.id?.startsWith(`${routeId}/`) ||
			currentPath === resolvedPath ||
			currentPath.startsWith(`${resolvedPath}/`)
		);
	}
</script>

<svelte:window bind:scrollY />

<header
	class="sticky top-0 z-50 w-full border-b transition-colors duration-300 {isScrolled
		? 'bg-black-950/85 backdrop-blur-md'
		: 'bg-black-950'}"
>
	<div class="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
		<!-- Logo SPARK -->
		<a
			href={resolve('/(public)/beranda')}
			onclick={() => (isMobileMenuOpen = false)}
			class="flex items-center gap-2.5 text-white"
		>
			<img src={Icon} alt="Logo SPARK" class="h-8" />
			<span class="font-display text-2xl font-bold tracking-wider uppercase">SPARK</span>
		</a>

		<!-- Desktop Navigation -->
		<nav class="hidden items-center gap-8 md:flex" aria-label="Navigasi Utama">
			{#each navLinks as link (link.href)}
				{@const active = isActive(link.href)}
				<a
					href={resolve(link.href)}
					aria-current={active ? 'page' : undefined}
					class="text-sm font-semibold transition-colors hover:font-bold {active
						? 'text-red-500 hover:text-red-600'
						: 'text-gray-200 hover:text-white'}"
				>
					{link.name}
				</a>
			{/each}
		</nav>

		<!-- Desktop Action Buttons -->
		<div class="hidden items-center gap-3 md:flex">
			<a
				href="{resolve('/(public)/profil')}#gabung"
				class="rounded-full bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-700"
			>
				Gabung Sekarang
			</a>
		</div>

		<!-- Animated Mobile Menu Button -->
		<button
			type="button"
			onclick={() => (isMobileMenuOpen = !isMobileMenuOpen)}
			class="inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-black-800 hover:text-white md:hidden"
			aria-expanded={isMobileMenuOpen}
			aria-label={isMobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
		>
			<div class="relative h-5 w-5">
				<span
					class="absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out {isMobileMenuOpen
						? 'top-2.5 rotate-45'
						: 'top-1.5 rotate-0'}"
				></span>
				<span
					class="absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out {isMobileMenuOpen
						? 'top-2.5 -rotate-45'
						: 'top-3.5 rotate-0'}"
				></span>
			</div>
		</button>
	</div>

	<!-- Animated Mobile Dropdown Menu -->
	{#if isMobileMenuOpen}
		<div
			transition:slide={{ duration: 260, easing: cubicOut }}
			class="overflow-hidden border-t border-black-800 bg-black-950 px-4 pt-4 pb-6 md:hidden"
		>
			<nav class="flex flex-col gap-2">
				{#each navLinks as link (link.href)}
					{@const active = isActive(link.href)}
					<a
						href={resolve(link.href)}
						onclick={() => (isMobileMenuOpen = false)}
						aria-current={active ? 'page' : undefined}
						class="rounded-lg px-3 py-2.5 text-base font-medium transition-colors {active
							? 'bg-black-900 text-red-500'
							: 'text-gray-400 hover:bg-black-900 hover:text-white'}"
					>
						{link.name}
					</a>
				{/each}
			</nav>
			<div class="mt-5 border-t border-black-800 pt-5">
				<a
					href="{resolve('/(public)/profil')}#gabung"
					onclick={() => (isMobileMenuOpen = false)}
					class="block w-full rounded-full bg-red-600 px-5 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-red-700"
				>
					Gabung Sekarang
				</a>
			</div>
		</div>
	{/if}
</header>
