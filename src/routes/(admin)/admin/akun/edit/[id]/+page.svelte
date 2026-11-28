<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';

	let {
		data,
		form
	}: {
		data: { targetAdmin: { username: string } };
		form: { error?: string } | null;
	} = $props();

	let isSubmitting = $state(false);
</script>

<svelte:head>
	<title>Edit Akun Admin — SPARK</title>
</svelte:head>

<div class="mb-6">
	<a
		href={resolve('/(admin)/admin/akun')}
		class="text-xs font-medium text-gray-600 transition-colors hover:text-black-950"
	>
		&larr; Kembali ke Manajemen Akun
	</a>
	<h1 class="text-heading-2 mt-2 text-black-950">Edit Akun Admin</h1>
</div>

{#if form?.error}
	<div
		class="mb-6 max-w-xl rounded-2xl border border-red-600/30 bg-red-50 px-4 py-3.5 text-sm text-red-700"
	>
		{form.error}
	</div>
{/if}

<form
	method="POST"
	use:enhance={() => {
		isSubmitting = true;
		return async ({ update }) => {
			await update();
			isSubmitting = false;
		};
	}}
	class="max-w-xl space-y-5 rounded-3xl border border-gray-200/80 bg-white p-6 sm:p-8"
>
	<div>
		<label for="username" class="block text-sm font-medium text-black-950">
			Username <span class="text-red-600">*</span>
		</label>
		<input
			id="username"
			name="username"
			type="text"
			required
			minlength="3"
			value={data.targetAdmin.username}
			class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-black-950 focus:border-red-600 focus:outline-none"
		/>
	</div>

	<div class="border-t border-gray-100 pt-4">
		<p class="text-xs text-gray-500">
			Kosongkan kolom di bawah ini jika tidak ingin mengganti password.
		</p>
	</div>

	<div>
		<label for="password" class="block text-sm font-medium text-black-950">
			Password Baru (Opsional)
		</label>
		<input
			id="password"
			name="password"
			type="password"
			minlength="6"
			placeholder="Minimal 6 karakter"
			class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-black-950 focus:border-red-600 focus:outline-none"
		/>
	</div>

	<div>
		<label for="confirm_password" class="block text-sm font-medium text-black-950">
			Konfirmasi Password Baru
		</label>
		<input
			id="confirm_password"
			name="confirm_password"
			type="password"
			minlength="6"
			placeholder="Ulangi password baru"
			class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-black-950 focus:border-red-600 focus:outline-none"
		/>
	</div>

	<div class="flex items-center justify-end gap-3 border-t border-gray-100 pt-5">
		<a
			href={resolve('/(admin)/admin/akun')}
			class="rounded-full border border-gray-300 px-6 py-2.5 text-sm font-medium text-black-950 hover:border-black-950"
		>
			Batal
		</a>
		<button
			type="submit"
			disabled={isSubmitting}
			class="rounded-full bg-red-600 px-7 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-red-700 disabled:opacity-60"
		>
			{isSubmitting ? 'Menyimpan...' : 'Simpan Perubahan'}
		</button>
	</div>
</form>
