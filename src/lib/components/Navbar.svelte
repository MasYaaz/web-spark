<script lang="ts">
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
		<a href={resolve('/beranda')} class="flex items-center gap-2.5 text-white">
			<img src={Icon} alt="Logo SPARK" class="h-5 w-5" />
			<span class="font-display text-lg font-bold tracking-wider uppercase">SPARK</span>
		</a>

		<!-- Desktop Navigation -->
		<nav class="hidden items-center gap-8 md:flex" aria-label="Navigasi Utama">
			{#each navLinks as link (link.href)}
				<a
					href={resolve(link.href)}
					class="text-sm font-medium transition-colors {isActive(link.href, page.url.pathname)
						? 'text-red-500'
						: 'text-gray-400 hover:text-white'}"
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

		<!-- Mobile Menu Button -->
		<button
			type="button"
			onclick={() => (isMobileMenuOpen = !isMobileMenuOpen)}
			class="inline-flex items-center justify-center rounded-lg p-2 text-gray-400 hover:bg-black-800 hover:text-white md:hidden"
			aria-expanded={isMobileMenuOpen}
			aria-label="Buka menu navigasi"
		>
			{#if isMobileMenuOpen}
				<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
					<path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
				</svg>
			{:else}
				<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
					<path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 17h16" />
				</svg>
			{/if}
		</button>
	</div>

	<!-- Mobile Dropdown Menu -->
	{#if isMobileMenuOpen}
		<div class="border-t border-black-800 bg-black-950 px-4 pt-4 pb-6 md:hidden">
			<nav class="flex flex-col gap-3">
				{#each navLinks as link (link.href)}
					<a
						href={resolve(link.href)}
						onclick={() => (isMobileMenuOpen = false)}
						class="rounded-lg px-3 py-2 text-base font-medium transition-colors {isActive(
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
					class="block w-full rounded-full bg-red-600 px-5 py-3 text-center text-sm font-medium text-white hover:bg-red-700"
				>
					Gabung Sekarang
				</a>
			</div>
		</div>
	{/if}
</header>
