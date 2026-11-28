<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import Icon from '#lib/assets/favicon.svg';

	interface ActionData {
		username?: string;
		error?: string;
	}

	let { form }: { form: ActionData | null } = $props();

	let isSubmitting = $state(false);
	let showPassword = $state(false);
</script>

<svelte:head>
	<title>Login Admin — SPARK</title>
	<meta name="description" content="Portal masuk pengurus dan administrator komunitas SPARK." />
</svelte:head>

<div class="flex min-h-screen flex-col bg-white lg:flex-row">
	<!-- ==========================================================================
	     LEFT / TOP VISUAL PANEL (DARK)
	     ========================================================================== -->
	<div
		class="relative flex flex-col justify-between overflow-hidden bg-black-950 px-6 pt-6 pb-12 text-white sm:px-12 lg:w-1/2 lg:p-14"
	>
		<!-- Top Brand Header -->
		<div class="relative z-10 flex items-center justify-between">
			<a href={resolve('/(public)/beranda')} class="flex items-center gap-2.5 text-white">
				<img src={Icon} alt="SPARK" class="h-5 w-5 object-contain" />
				<span class="font-display text-lg font-bold tracking-wider uppercase">SPARK</span>
			</a>

			<a
				href={resolve('/(public)/beranda')}
				class="text-xs font-medium text-gray-400 transition-colors hover:text-white"
			>
				&larr; Kembali ke Beranda
			</a>
		</div>

		<!-- Mobile Header Text + Favicon Visual -->
		<div class="relative z-10 mt-10 text-center lg:hidden">
			<h1 class="text-heading-1 text-white">Masuk ke SPARK</h1>
			<p class="text-body-m mx-auto mt-2 max-w-sm text-gray-200">
				Kelola agenda, artikel, dan konten CMS komunitas.
			</p>

			<div class="relative mt-8 flex items-center justify-center" aria-hidden="true">
				<div class="absolute h-44 w-44 rounded-full bg-red-600/25 blur-3xl"></div>
				<img
					src={Icon}
					alt=""
					class="relative z-10 h-40 w-40 object-contain drop-shadow-[0_20px_35px_rgba(225,29,46,0.4)]"
				/>
			</div>
		</div>

		<!-- Desktop Center Favicon Visual -->
		<div
			class="relative my-auto hidden items-center justify-center py-12 lg:flex"
			aria-hidden="true"
		>
			<div class="relative flex h-80 w-80 items-center justify-center">
				<!-- Ambient Red Glow -->
				<div class="absolute h-72 w-72 rounded-full bg-red-600/25 blur-3xl"></div>

				<!-- Favicon Visual -->
				<img
					src={Icon}
					alt=""
					class="relative z-10 h-64 w-64 object-contain drop-shadow-[0_25px_45px_rgba(225,29,46,0.4)]"
				/>
			</div>
		</div>

		<!-- Desktop Bottom Copy -->
		<div class="relative z-10 hidden max-w-md lg:block">
			<h2 class="text-heading-3 leading-snug text-white">
				Masuk untuk mengelola agenda dan publikasi SPARK.
			</h2>
			<p class="mt-2.5 text-sm text-gray-200">
				Portal khusus pengurus dan administrator konten komunitas SPARK.
			</p>
		</div>
	</div>

	<!-- ==========================================================================
	     RIGHT / BOTTOM FORM PANEL (WHITE)
	     ========================================================================== -->
	<div class="flex flex-1 items-center justify-center px-6 py-12 sm:px-12 lg:w-1/2 lg:px-20">
		<div class="w-full max-w-md">
			<!-- Desktop Title -->
			<div class="hidden lg:block">
				<span class="text-label-caps text-red-600">Portal Admin</span>
				<h1 class="text-heading-2 mt-2 text-black-950">Selamat datang kembali</h1>
				<p class="text-body-m mt-2 text-gray-600">Masuk menggunakan akun administrator SPARK.</p>
			</div>

			<!-- Error Alert -->
			{#if form?.error}
				<div
					class="mt-6 rounded-2xl border border-red-600/30 bg-red-50 px-4 py-3.5 text-sm text-red-700"
					role="alert"
				>
					{form.error}
				</div>
			{/if}

			<!-- Login Form -->
			<form
				method="POST"
				use:enhance={() => {
					isSubmitting = true;
					return async ({ update }) => {
						await update();
						isSubmitting = false;
					};
				}}
				class="space-y-5 lg:mt-8"
			>
				<!-- Username -->
				<div>
					<label for="username" class="block text-sm font-medium text-black-950"> Username </label>
					<input
						id="username"
						name="username"
						type="text"
						required
						autocomplete="username"
						value={form?.username ?? ''}
						placeholder="Masukkan username admin"
						class="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-black-950 placeholder-gray-400 transition-colors focus:border-red-600 focus:outline-none"
					/>
				</div>

				<!-- Password -->
				<div>
					<label for="password" class="block text-sm font-medium text-black-950"> Password </label>
					<div class="relative mt-2">
						<input
							id="password"
							name="password"
							type={showPassword ? 'text' : 'password'}
							required
							autocomplete="current-password"
							placeholder="Masukkan password"
							class="w-full rounded-xl border border-gray-200 bg-white py-3 pr-12 pl-4 text-sm text-black-950 placeholder-gray-400 transition-colors focus:border-red-600 focus:outline-none"
						/>
						<button
							type="button"
							onclick={() => (showPassword = !showPassword)}
							class="absolute top-1/2 right-3.5 -translate-y-1/2 text-xs font-medium text-gray-600 hover:text-black-950"
						>
							{showPassword ? 'Tutup' : 'Lihat'}
						</button>
					</div>
				</div>

				<!-- Remember Me -->
				<div class="flex items-center justify-between pt-1">
					<label class="inline-flex cursor-pointer items-center gap-2.5 text-sm text-gray-600">
						<input
							type="checkbox"
							name="remember"
							class="h-4 w-4 rounded border-gray-200 text-red-600 focus:ring-red-600"
						/>
						<span>Ingat saya</span>
					</label>
				</div>

				<!-- Submit Button -->
				<button
					type="submit"
					disabled={isSubmitting}
					class="w-full rounded-full bg-red-600 px-6 py-3.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
				>
					{isSubmitting ? 'Memproses...' : 'Masuk'}
				</button>
			</form>
		</div>
	</div>
</div>
