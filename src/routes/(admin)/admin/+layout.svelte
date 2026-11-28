<script lang="ts">
	import type { Snippet } from 'svelte';
	import { slide } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Icon from '#lib/assets/favicon.svg';
	import {
		LayoutDashboard,
		CalendarDays,
		Users,
		ExternalLink,
		LogOut,
		PanelLeftClose,
		PanelLeftOpen
	} from '@lucide/svelte';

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
	let isSidebarCollapsed = $state(false);

	const menuItems = [
		{
			name: 'Dashboard',
			route: '/(admin)/admin' as const,
			path: '/admin',
			exact: true,
			icon: LayoutDashboard
		},
		{
			name: 'Kelola Agenda',
			route: '/(admin)/admin/agenda' as const,
			path: '/admin/agenda',
			exact: false,
			icon: CalendarDays
		},
		{
			name: 'Manajemen Akun',
			route: '/(admin)/admin/akun' as const,
			path: '/admin/akun',
			exact: false,
			icon: Users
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
		class="hidden shrink-0 flex-col justify-between bg-black-950 py-6 text-white transition-all duration-300 ease-out lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex {isSidebarCollapsed
			? 'w-20 px-3'
			: 'w-64 px-5'}"
	>
		<div>
			<!-- Header Brand + Smooth Sliding Toggle -->
			<div
				class="relative transition-all duration-300 ease-out {isSidebarCollapsed ? 'h-21' : 'h-10'}"
			>
				<!-- Logo & Teks Brand -->
				<a
					href={resolve('/(admin)/admin')}
					class="flex h-10 items-center transition-all duration-300 ease-out {isSidebarCollapsed
						? 'justify-center px-0'
						: 'justify-start px-2'}"
					title="SPARK Area Admin"
				>
					<img src={Icon} alt="Logo SPARK" class="h-6 w-6 shrink-0 object-contain" />
					<div
						class="overflow-hidden whitespace-nowrap transition-all duration-300 ease-out {isSidebarCollapsed
							? 'ml-0 max-w-0 opacity-0'
							: 'ml-2.5 max-w-37.5 opacity-100'}"
					>
						<span
							class="block font-display text-lg leading-none font-bold tracking-wider uppercase"
						>
							SPARK
						</span>
						<span class="mt-1 block text-[10px] font-bold tracking-[0.14em] text-red-500 uppercase">
							Area Admin
						</span>
					</div>
				</a>

				<!-- Tombol Toggle yang Meluncur Mulus ke Bawah Logo -->
				<button
					type="button"
					onclick={() => (isSidebarCollapsed = !isSidebarCollapsed)}
					class="absolute inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-all duration-300 ease-out hover:bg-black-900 hover:text-white {isSidebarCollapsed
						? 'top-12 left-1/2 -translate-x-1/2'
						: 'top-1 right-1 translate-x-0'}"
					aria-label={isSidebarCollapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
					title={isSidebarCollapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
				>
					{#if isSidebarCollapsed}
						<PanelLeftOpen class="h-4 w-4 transition-transform duration-300" />
					{:else}
						<PanelLeftClose class="h-4 w-4 transition-transform duration-300" />
					{/if}
				</button>
			</div>

			<!-- Navigation Menu -->
			<nav class="mt-7 space-y-1.5" aria-label="Menu Admin">
				{#each menuItems as item (item.route)}
					{@const active = isMenuActive(item, page.url.pathname)}
					{@const MenuIcon = item.icon}
					<a
						href={resolve(item.route)}
						title={isSidebarCollapsed ? item.name : undefined}
						class="flex items-center rounded-xl py-3 text-sm font-medium transition-all duration-300 ease-out {isSidebarCollapsed
							? 'justify-center px-2'
							: 'px-4'} {active
							? 'bg-red-600 text-white shadow-sm'
							: 'text-gray-200 hover:bg-black-900 hover:text-white'}"
					>
						<MenuIcon class="h-4 w-4 shrink-0" />
						<span
							class="overflow-hidden whitespace-nowrap transition-all duration-300 ease-out {isSidebarCollapsed
								? 'ml-0 max-w-0 opacity-0'
								: 'ml-3 max-w-40 opacity-100'}"
						>
							{item.name}
						</span>
					</a>
				{/each}

				<a
					href={resolve('/(public)/beranda')}
					target="_blank"
					rel="noopener noreferrer"
					title={isSidebarCollapsed ? 'Lihat Situs Publik' : undefined}
					class="flex items-center rounded-xl py-3 text-sm font-medium text-gray-200 transition-all duration-300 ease-out hover:bg-black-900 hover:text-white {isSidebarCollapsed
						? 'justify-center px-2'
						: 'px-4'}"
				>
					<ExternalLink class="h-4 w-4 shrink-0" />
					<span
						class="overflow-hidden whitespace-nowrap transition-all duration-300 ease-out {isSidebarCollapsed
							? 'ml-0 max-w-0 opacity-0'
							: 'ml-3 max-w-40 opacity-100'}"
					>
						Lihat Situs Publik
					</span>
				</a>

				<form method="POST" action="/admin?/logout" class="pt-2">
					<button
						type="submit"
						title={isSidebarCollapsed ? 'Keluar' : undefined}
						class="flex w-full items-center rounded-xl py-3 text-left text-sm font-medium text-gray-200 transition-all duration-300 ease-out hover:bg-black-900 hover:text-red-500 {isSidebarCollapsed
							? 'justify-center px-2'
							: 'px-4'}"
					>
						<LogOut class="h-4 w-4 shrink-0" />
						<span
							class="overflow-hidden whitespace-nowrap transition-all duration-300 ease-out {isSidebarCollapsed
								? 'ml-0 max-w-0 opacity-0'
								: 'ml-3 max-w-40 opacity-100'}"
						>
							Keluar
						</span>
					</button>
				</form>
			</nav>
		</div>

		<!-- Bottom Admin Profile Card -->
		<div
			class="rounded-2xl border border-black-800 bg-black-900 transition-all duration-300 ease-out {isSidebarCollapsed
				? 'p-2'
				: 'p-3.5'}"
			title={isSidebarCollapsed
				? `${data?.admin?.username || 'Administrator'} (Administrator)`
				: undefined}
		>
			<div class="flex items-center {isSidebarCollapsed ? 'justify-center' : ''}">
				<div
					class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-red-500 via-red-600 to-red-900 font-display text-xs font-bold text-white uppercase shadow-inner"
				>
					{data?.admin?.username?.slice(0, 2) || 'AD'}
				</div>
				<div
					class="min-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 ease-out {isSidebarCollapsed
						? 'ml-0 max-w-0 opacity-0'
						: 'ml-3 max-w-37.5 opacity-100'}"
				>
					<p class="truncate text-sm font-semibold text-white">
						{data?.admin?.username || 'Administrator'}
					</p>
					<p class="text-xs text-gray-400">Administrator</p>
				</div>
			</div>
		</div>
	</aside>

	<!-- MAIN CONTENT AREA -->
	<div
		class="flex flex-1 flex-col transition-all duration-300 ease-out {isSidebarCollapsed
			? 'lg:pl-20'
			: 'lg:pl-64'}"
	>
		<!-- Mobile Header -->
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

		<!-- Mobile Dropdown Menu -->
		{#if isMobileSidebarOpen}
			<div
				transition:slide={{ duration: 240, easing: cubicOut }}
				class="border-b border-black-800 bg-black-950 px-4 pt-3 pb-5 text-white lg:hidden"
			>
				<nav class="space-y-1.5">
					{#each menuItems as item (item.route)}
						{@const active = isMenuActive(item, page.url.pathname)}
						{@const MenuIcon = item.icon}
						<a
							href={resolve(item.route)}
							onclick={() => (isMobileSidebarOpen = false)}
							class="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium {active
								? 'bg-red-600 text-white'
								: 'text-gray-200 hover:bg-black-900'}"
						>
							<MenuIcon class="h-4 w-4 shrink-0" />
							<span>{item.name}</span>
						</a>
					{/each}

					<form method="POST" action="/admin?/logout" class="pt-2">
						<button
							type="submit"
							class="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left text-sm font-medium text-red-400 hover:bg-black-900"
						>
							<LogOut class="h-4 w-4 shrink-0" />
							<span>Keluar ({data?.admin?.username})</span>
						</button>
					</form>
				</nav>
			</div>
		{/if}

		<!-- Page Content -->
		<main class="flex-1 p-5 sm:p-8 lg:p-10">
			<div class="mx-auto max-w-6xl">
				{@render children()}
			</div>
		</main>
	</div>
</div>
