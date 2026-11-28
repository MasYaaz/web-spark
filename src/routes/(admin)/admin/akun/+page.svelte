<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';

	interface AdminRow {
		id: string;
		username: string;
		created_at: string | Date;
	}

	let {
		data,
		form
	}: {
		data: { admins: AdminRow[]; currentAdminId: string };
		form: { error?: string; success?: boolean } | null;
	} = $props();

	function formatDate(dateInput: string | Date) {
		return new Date(dateInput).toLocaleDateString('id-ID', {
			day: 'numeric',
			month: 'short',
			year: 'numeric'
		});
	}
</script>

<svelte:head>
	<title>Manajemen Akun Admin — SPARK</title>
</svelte:head>

<div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
	<div>
		<h1 class="text-heading-2 text-black-950">Manajemen Akun Admin</h1>
		<p class="mt-1 text-sm text-gray-600">
			Kelola pengurus yang memiliki akses ke portal CMS SPARK.
		</p>
	</div>

	<a
		href={resolve('/(admin)/admin/akun/tambah')}
		class="inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-red-700"
	>
		+ Tambah Akun Admin
	</a>
</div>

{#if form?.error}
	<div class="mt-6 rounded-2xl border border-red-600/30 bg-red-50 px-4 py-3 text-sm text-red-700">
		{form.error}
	</div>
{/if}

<div class="mt-8 overflow-hidden rounded-2xl border border-gray-200/80 bg-white">
	<div class="overflow-x-auto">
		<table class="w-full border-collapse text-left text-sm">
			<thead>
				<tr
					class="border-b border-gray-200 bg-gray-50 text-[11px] font-bold tracking-wider text-gray-500 uppercase"
				>
					<th class="px-6 py-4">Username</th>
					<th class="px-6 py-4">Tanggal Dibuat</th>
					<th class="px-6 py-4">Peran</th>
					<th class="px-6 py-4 text-right">Aksi</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-gray-200">
				{#each data.admins as admin (admin.id)}
					<tr class="transition-colors hover:bg-gray-50/70">
						<td class="px-6 py-4">
							<div class="flex items-center gap-3">
								<div
									class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-red-500 via-red-600 to-red-900 font-display text-xs font-bold text-white uppercase"
								>
									{admin.username.slice(0, 2)}
								</div>
								<div>
									<p class="font-semibold text-black-950">
										{admin.username}
										{#if String(admin.id) === String(data.currentAdminId)}
											<span
												class="ml-2 rounded-full bg-red-50 px-2.5 py-0.5 text-[10px] font-bold text-red-600"
											>
												Akun Anda
											</span>
										{/if}
									</p>
								</div>
							</div>
						</td>
						<td class="px-6 py-4 text-gray-700">{formatDate(admin.created_at)}</td>
						<td class="px-6 py-4">
							<span
								class="rounded-full bg-black-950 px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase"
							>
								Administrator
							</span>
						</td>
						<td class="px-6 py-4 text-right">
							<div class="inline-flex items-center gap-2">
								<a
									href={resolve('/(admin)/admin/akun/edit/[id]', { id: String(admin.id) })}
									class="rounded-full bg-black-950 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-black-800"
								>
									Edit
								</a>
								{#if String(admin.id) !== String(data.currentAdminId)}
									<form
										method="POST"
										action="?/delete"
										use:enhance={({ cancel }) => {
											if (!confirm(`Hapus akun admin "${admin.username}"?`)) {
												cancel();
											}
										}}
									>
										<input type="hidden" name="id" value={admin.id} />
										<button
											type="submit"
											class="rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-600 hover:text-white"
										>
											Hapus
										</button>
									</form>
								{/if}
							</div>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</div>
