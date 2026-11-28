<script lang="ts">
	import { slide } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Icon from '#lib/assets/favicon.svg';

	let isMobileMenuOpen = $state(false);

	const navLinks = [
		{ name: 'Beranda', href: '/beranda' as const },
		{ name: 'Profil', href: '/profil' as const },
		{ name: 'Agenda', href: '/agenda' as const },
		{ name: 'Project', href: '/project' as const }
	];

	function isActive(href: string, currentPath: string) {
		return currentPath === href || currentPath.startsWith(`${href}/`);
	}
</script>

<header class="sticky top-0 z-50 w-full border-b border-black-800 bg-black-950/90 backdrop-blur-md">
	<div class="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
		<!-- Logo SPARK -->
		<a
			href={resolve('/beranda')}
			onclick={() => (isMobileMenuOpen = false)}
			class="flex items-center gap-2.5 text-white"
		>
			<img src={Icon} alt="Logo SPARK" class="h-8" />
			<span class="font-display text-2xl font-bold tracking-wider uppercase">SPARK</span>
		</a>

		<!-- Desktop Navigation -->
		<nav class="hidden items-center gap-8 md:flex" aria-label="Navigasi Utama">
			{#each navLinks as link (link.href)}
				<a
					href={resolve(link.href)}
					class="text-sm font-semibold transition-colors hover:font-bold {isActive(
						link.href,
						page.url.pathname
					)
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
				href="{resolve('/profil')}#gabung"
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
					<a
						href={resolve(link.href)}
						onclick={() => (isMobileMenuOpen = false)}
						class="rounded-lg px-3 py-2.5 text-base font-medium transition-colors {isActive(
							link.href,
							page.url.pathname
						)
							? 'bg-black-900 text-red-500'
							: 'text-gray-400 hover:bg-black-900 hover:text-white'}"
					>
						{link.name}
					</a>
				{/each}
			</nav>
			<div class="mt-5 border-t border-black-800 pt-5">
				<a
					href="{resolve('/profil')}#gabung"
					onclick={() => (isMobileMenuOpen = false)}
					class="block w-full rounded-full bg-red-600 px-5 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-red-700"
				>
					Gabung Sekarang
				</a>
			</div>
		</div>
	{/if}
</header>
