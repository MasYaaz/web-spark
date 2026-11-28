<script lang="ts">
	import type { Snippet } from 'svelte';
	import { slide } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Icon from '#lib/assets/favicon.svg';

	interface AdminUser {
		username: string;
	}

	let {
		data,
		children
	}: {
		data: { admin: AdminUser };
		children: Snippet;
	} = $props();

	let isMobileSidebarOpen = $state(false);

	const menuItems = [
		{
			name: 'Dashboard',
			route: '/(admin)/admin' as const,
			path: '/admin',
			exact: true
		},
		{
			name: 'Kelola Agenda',
			route: '/(admin)/admin/agenda' as const,
			path: '/admin/agenda',
			exact: false
		},
		{
			name: 'Manajemen Akun',
			route: '/(admin)/admin/akun' as const,
			path: '/admin/akun',
			exact: false
		}
	];

	function isMenuActive(item: { path: string; exact: boolean }, currentPath: string) {
		if (item.exact) {
			return currentPath === item.path;
		}
		return currentPath === item.path || currentPath.startsWith(`${item.path}/`);
	}
</script>

<div class="flex min-h-screen bg-gray-50 text-black-950">
	<!-- DESKTOP SIDEBAR -->
	<aside
		class="hidden w-64 shrink-0 flex-col justify-between bg-black-950 px-5 py-7 text-white lg:fixed lg:inset-y-0 lg:left-0 lg:flex"
	>
		<div>
			<a href={resolve('/(admin)/admin')} class="flex items-center gap-2.5 px-2">
				<img src={Icon} alt="Logo SPARK" class="h-6 w-6 object-contain" />
				<div>
					<span class="block font-display text-lg leading-none font-bold tracking-wider uppercase">
						SPARK
					</span>
					<span class="mt-1 block text-[10px] font-bold tracking-[0.14em] text-red-500 uppercase">
						Area Admin
					</span>
				</div>
			</a>

			<nav class="mt-9 space-y-1.5" aria-label="Menu Admin">
				{#each menuItems as item (item.route)}
					{@const active = isMenuActive(item, page.url.pathname)}
					<a
						href={resolve(item.route)}
						class="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors {active
							? 'bg-red-600 text-white shadow-sm'
							: 'text-gray-200 hover:bg-black-900 hover:text-white'}"
					>
						<span
							class="h-1.5 w-1.5 rounded-full {active ? 'bg-white' : 'bg-gray-500'}"
							aria-hidden="true"
						></span>
						<span>{item.name}</span>
					</a>
				{/each}

				<a
					href={resolve('/(public)/beranda')}
					target="_blank"
					rel="noopener noreferrer"
					class="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-200 transition-colors hover:bg-black-900 hover:text-white"
				>
					<span class="h-1.5 w-1.5 rounded-full bg-gray-500" aria-hidden="true"></span>
					<span>Lihat Situs Publik ↗</span>
				</a>

				<form method="POST" action="/admin?/logout" class="pt-2">
					<button
						type="submit"
						class="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-gray-200 transition-colors hover:bg-black-900 hover:text-red-500"
					>
						<span class="h-1.5 w-1.5 rounded-full bg-gray-500" aria-hidden="true"></span>
						<span>Keluar</span>
					</button>
				</form>
			</nav>
		</div>

		<div class="rounded-2xl border border-black-800 bg-black-900 p-3.5">
			<div class="flex items-center gap-3">
				<div
					class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-red-500 via-red-600 to-red-900 font-display text-sm font-bold text-white uppercase shadow-inner"
				>
					{data?.admin?.username?.slice(0, 2) || 'AD'}
				</div>
				<div class="min-w-0">
					<p class="truncate text-sm font-semibold text-white">
						{data?.admin?.username || 'Administrator'}
					</p>
					<p class="text-xs text-gray-400">Administrator</p>
				</div>
			</div>
		</div>
	</aside>

	<!-- MAIN CONTENT AREA -->
	<div class="flex flex-1 flex-col lg:pl-64">
		<header
			class="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-black-800 bg-black-950 px-4 text-white lg:hidden"
		>
			<a href={resolve('/(admin)/admin')} class="flex items-center gap-2.5">
				<img src={Icon} alt="Logo SPARK" class="h-6 w-6 object-contain" />
				<span class="font-display text-lg font-bold tracking-wider uppercase">SPARK</span>
				<span
					class="rounded bg-red-600/20 px-2 py-0.5 text-[10px] font-bold text-red-500 uppercase"
				>
					Admin
				</span>
			</a>

			<button
				type="button"
				onclick={() => (isMobileSidebarOpen = !isMobileSidebarOpen)}
				class="inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-200 hover:bg-black-800"
				aria-label="Toggle Menu Admin"
			>
				<div class="relative h-5 w-5">
					<span
						class="absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 {isMobileSidebarOpen
							? 'top-2.5 rotate-45'
							: 'top-1.5'}"
					></span>
					<span
						class="absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 {isMobileSidebarOpen
							? 'top-2.5 -rotate-45'
							: 'top-3.5'}"
					></span>
				</div>
			</button>
		</header>

		{#if isMobileSidebarOpen}
			<div
				transition:slide={{ duration: 240, easing: cubicOut }}
				class="border-b border-black-800 bg-black-950 px-4 pt-3 pb-5 text-white lg:hidden"
			>
				<nav class="space-y-1.5">
					{#each menuItems as item (item.route)}
						{@const active = isMenuActive(item, page.url.pathname)}
						<a
							href={resolve(item.route)}
							onclick={() => (isMobileSidebarOpen = false)}
							class="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium {active
								? 'bg-red-600 text-white'
								: 'text-gray-200 hover:bg-black-900'}"
						>
							<span class="h-1.5 w-1.5 rounded-full {active ? 'bg-white' : 'bg-gray-500'}"></span>
							<span>{item.name}</span>
						</a>
					{/each}

					<form method="POST" action="/admin?/logout" class="pt-2">
						<button
							type="submit"
							class="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left text-sm font-medium text-red-400 hover:bg-black-900"
						>
							<span class="h-1.5 w-1.5 rounded-full bg-red-500"></span>
							<span>Keluar ({data?.admin?.username})</span>
						</button>
					</form>
				</nav>
			</div>
		{/if}

		<main class="flex-1 p-5 sm:p-8 lg:p-10">
			<div class="mx-auto max-w-6xl">
				{@render children()}
			</div>
		</main>
	</div>
</div>
