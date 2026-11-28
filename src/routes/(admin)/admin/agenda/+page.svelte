<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';

	interface ArticleRow {
		id: string;
		title: string;
		slug: string;
		status: 'published' | 'draft';
		published_at: string | Date | null;
		created_at: string | Date;
		category_name?: string | null;
		author_name?: string | null;
	}

	let {
		data,
		form
	}: {
		data: { articles: ArticleRow[] };
		form: { error?: string; success?: boolean } | null;
	} = $props();

	let searchQuery = $state('');
	let statusFilter = $state<'all' | 'published' | 'draft'>('all');

	const filteredArticles = $derived.by(() => {
		return (data?.articles ?? []).filter((item) => {
			const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
			const q = searchQuery.trim().toLowerCase();
			const matchesSearch =
				q === '' ||
				item.title.toLowerCase().includes(q) ||
				(item.category_name ?? '').toLowerCase().includes(q);
			return matchesStatus && matchesSearch;
		});
	});

	function formatDate(dateInput: string | Date | null) {
		if (!dateInput) return 'Belum dijadwalkan';
		return new Date(dateInput).toLocaleDateString('id-ID', {
			day: 'numeric',
			month: 'short',
			year: 'numeric'
		});
	}
</script>

<svelte:head>
	<title>Kelola Agenda &amp; Berita — Admin SPARK</title>
</svelte:head>

<div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
	<div>
		<h1 class="text-heading-2 text-black-950">Kelola Agenda &amp; Berita</h1>
		<p class="mt-1 text-sm text-gray-600">
			Buat, perbarui, dan publikasikan kegiatan komunitas SPARK.
		</p>
	</div>

	<a
		href={resolve('/(admin)/admin/agenda/tambah')}
		class="inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-red-700"
	>
		+ Tambah Agenda
	</a>
</div>

{#if form?.error}
	<div class="mt-6 rounded-2xl border border-red-600/30 bg-red-50 px-4 py-3 text-sm text-red-700">
		{form.error}
	</div>
{/if}

<div class="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
	<div class="flex items-center gap-2">
		{#each [{ id: 'all', label: 'Semua' }, { id: 'published', label: 'Published' }, { id: 'draft', label: 'Draft' }] as tab (tab.id)}
			<button
				type="button"
				onclick={() => (statusFilter = tab.id as 'all' | 'published' | 'draft')}
				class="rounded-full px-4 py-2 text-xs font-medium transition-colors {statusFilter === tab.id
					? 'bg-black-950 text-white'
					: 'border border-gray-200 bg-white text-gray-700 hover:border-black-950'}"
			>
				{tab.label}
			</button>
		{/each}
	</div>

	<input
		type="search"
		bind:value={searchQuery}
		placeholder="Cari judul agenda atau kategori..."
		class="w-full rounded-full border border-gray-200 bg-white px-4 py-2.5 text-sm text-black-950 placeholder-gray-400 focus:border-red-600 focus:outline-none sm:w-72"
	/>
</div>

<div class="mt-6 overflow-hidden rounded-2xl border border-gray-200/80 bg-white">
	<div class="overflow-x-auto">
		<table class="w-full border-collapse text-left text-sm">
			<thead>
				<tr
					class="border-b border-gray-200 bg-gray-50 text-[11px] font-bold tracking-wider text-gray-500 uppercase"
				>
					<th class="px-6 py-4">Judul</th>
					<th class="px-6 py-4">Kategori</th>
					<th class="px-6 py-4">Tanggal</th>
					<th class="px-6 py-4">Status</th>
					<th class="px-6 py-4 text-right">Aksi</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-gray-200">
				{#if filteredArticles.length > 0}
					{#each filteredArticles as item (item.id)}
						<tr class="transition-colors hover:bg-gray-50/70">
							<td class="px-6 py-4">
								<p class="font-semibold text-black-950">{item.title}</p>
								<p class="mt-0.5 text-xs text-gray-500">/{item.slug}</p>
							</td>
							<td class="px-6 py-4 text-gray-700">{item.category_name || 'Umum'}</td>
							<td class="px-6 py-4 text-gray-700">
								{formatDate(item.published_at ?? item.created_at)}
							</td>
							<td class="px-6 py-4">
								{#if item.status === 'published'}
									<span
										class="rounded-full bg-black-950 px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase"
									>
										Published
									</span>
								{:else}
									<span
										class="rounded-full bg-red-50 px-3 py-1 text-[10px] font-bold tracking-wider text-red-600 uppercase"
									>
										Draft
									</span>
								{/if}
							</td>
							<td class="px-6 py-4 text-right">
								<div class="inline-flex items-center gap-2">
									<a
										href={resolve('/(admin)/admin/agenda/edit/[id]', { id: String(item.id) })}
										class="rounded-full bg-black-950 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-black-800"
									>
										Edit
									</a>
									<form
										method="POST"
										action="?/delete"
										use:enhance={({ cancel }) => {
											if (!confirm(`Hapus agenda "${item.title}" secara permanen?`)) {
												cancel();
											}
										}}
									>
										<input type="hidden" name="id" value={item.id} />
										<button
											type="submit"
											class="rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-600 hover:text-white"
										>
											Hapus
										</button>
									</form>
								</div>
							</td>
						</tr>
					{/each}
				{:else}
					<tr>
						<td colspan="5" class="px-6 py-12 text-center text-sm text-gray-600">
							Tidak ada data agenda yang sesuai.
						</td>
					</tr>
				{/if}
			</tbody>
		</table>
	</div>
</div>
