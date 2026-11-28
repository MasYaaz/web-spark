<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';

	interface Category {
		id: string;
		name: string;
	}

	let {
		data,
		form
	}: {
		data: { categories: Category[] };
		form: { error?: string; values?: Record<string, string | null> } | null;
	} = $props();

	let isSubmitting = $state(false);
</script>

<svelte:head>
	<title>Tambah Agenda Baru — Admin SPARK</title>
</svelte:head>

<div class="mb-6">
	<a
		href={resolve('/(admin)/admin/agenda')}
		class="text-xs font-medium text-gray-600 transition-colors hover:text-black-950"
	>
		&larr; Kembali ke Daftar Agenda
	</a>
	<h1 class="text-heading-2 mt-2 text-black-950">Tambah Agenda / Berita Baru</h1>
</div>

{#if form?.error}
	<div class="mb-6 rounded-2xl border border-red-600/30 bg-red-50 px-4 py-3.5 text-sm text-red-700">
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
	class="space-y-6 rounded-3xl border border-gray-200/80 bg-white p-6 sm:p-8"
>
	<div class="grid grid-cols-1 gap-6 md:grid-cols-2">
		<!-- Judul -->
		<div class="md:col-span-2">
			<label for="title" class="block text-sm font-medium text-black-950">
				Judul Agenda / Artikel <span class="text-red-600">*</span>
			</label>
			<input
				id="title"
				name="title"
				type="text"
				required
				value={form?.values?.title ?? ''}
				placeholder="Contoh: Workshop UI/UX dengan Figma"
				class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-black-950 focus:border-red-600 focus:outline-none"
			/>
		</div>

		<!-- Kategori -->
		<div>
			<label for="category_id" class="block text-sm font-medium text-black-950">Kategori</label>
			<select
				id="category_id"
				name="category_id"
				value={form?.values?.categoryId ?? ''}
				class="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-black-950 focus:border-red-600 focus:outline-none"
			>
				<option value="">-- Pilih Kategori --</option>
				{#each data.categories as cat (cat.id)}
					<option value={cat.id}>{cat.name}</option>
				{/each}
			</select>
		</div>

		<!-- Tanggal Jadwal / Publikasi -->
		<div>
			<label for="published_at" class="block text-sm font-medium text-black-950">
				Tanggal Pelaksanaan / Publikasi
			</label>
			<input
				id="published_at"
				name="published_at"
				type="datetime-local"
				value={form?.values?.publishedAtInput ?? ''}
				class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-black-950 focus:border-red-600 focus:outline-none"
			/>
		</div>

		<!-- URL Gambar Cover -->
		<div>
			<label for="cover_image_url" class="block text-sm font-medium text-black-950">
				URL Gambar Sampul (Opsional)
			</label>
			<input
				id="cover_image_url"
				name="cover_image_url"
				type="url"
				value={form?.values?.coverImageUrl ?? ''}
				placeholder="https://..."
				class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-black-950 focus:border-red-600 focus:outline-none"
			/>
		</div>

		<!-- Status -->
		<div>
			<label for="status" class="block text-sm font-medium text-black-950">Status Publikasi</label>
			<select
				id="status"
				name="status"
				value={form?.values?.status ?? 'published'}
				class="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-black-950 focus:border-red-600 focus:outline-none"
			>
				<option value="published">Published (Tampil Publik)</option>
				<option value="draft">Draft (Simpan Sementara)</option>
			</select>
		</div>
	</div>

	<!-- Ringkasan / Excerpt -->
	<div>
		<label for="excerpt" class="block text-sm font-medium text-black-950">
			Ringkasan Singkat (Excerpt)
		</label>
		<textarea
			id="excerpt"
			name="excerpt"
			rows="2"
			placeholder="Deskripsi singkat yang tampil di kartu agenda..."
			class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-black-950 focus:border-red-600 focus:outline-none"
			>{form?.values?.excerpt ?? ''}</textarea
		>
	</div>

	<!-- Isi Lengkap -->
	<div>
		<label for="content" class="block text-sm font-medium text-black-950">
			Detail &amp; Deskripsi Kegiatan <span class="text-red-600">*</span>
		</label>
		<textarea
			id="content"
			name="content"
			rows="8"
			required
			placeholder="Tuliskan detail materi, lokasi, narasumber, atau rundown acara..."
			class="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-black-950 focus:border-red-600 focus:outline-none"
			>{form?.values?.content ?? ''}</textarea
		>
	</div>

	<!-- Submit -->
	<div class="flex items-center justify-end gap-3 border-t border-gray-100 pt-5">
		<a
			href={resolve('/(admin)/admin/agenda')}
			class="rounded-full border border-gray-300 px-6 py-2.5 text-sm font-medium text-black-950 hover:border-black-950"
		>
			Batal
		</a>
		<button
			type="submit"
			disabled={isSubmitting}
			class="rounded-full bg-red-600 px-7 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-red-700 disabled:opacity-60"
		>
			{isSubmitting ? 'Menyimpan...' : 'Simpan Agenda'}
		</button>
	</div>
</form>
