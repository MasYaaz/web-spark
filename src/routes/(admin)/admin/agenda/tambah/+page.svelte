<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import Editor from '#lib/components/Editor.svelte';
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import { ArrowLeft, PanelRightClose, PanelRightOpen, SlidersHorizontal, X } from '@lucide/svelte';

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
	let isRightSidebarOpen = $state(false);

	onMount(() => {
		// Terbuka otomatis di desktop (lg >= 1024px), tertutup default di mobile/tablet
		isRightSidebarOpen = window.innerWidth >= 1024;
	});

	// Pecah nilai awal YYYY-MM-DDTHH:mm (jika ada) menjadi tanggal & jam terpisah
	const initialDateTime = untrack(() => form?.values?.publishedAtInput ?? '');
	let publishDate = $state(initialDateTime.split('T')[0] ?? '');
	let publishTime = $state(initialDateTime.split('T')[1]?.slice(0, 5) ?? '');

	// Gabungkan kembali menjadi format datetime-local untuk backend
	let combinedPublishedAt = $derived(publishDate ? `${publishDate}T${publishTime || '00:00'}` : '');
</script>

<svelte:head>
	<title>Tambah Agenda Baru — Admin SPARK</title>
</svelte:head>

<form
	method="POST"
	use:enhance={() => {
		isSubmitting = true;
		return async ({ update }) => {
			await update();
			isSubmitting = false;
		};
	}}
	class="transition-all duration-300 ease-out {isRightSidebarOpen ? 'lg:pr-80' : 'lg:pr-0'}"
>
	<!-- AREA PENULISAN UTAMA (KIRI) -->
	<div class="mx-auto max-w-4xl">
		<!-- Navigasi Kembali & Tombol Simpan Cepat Desktop -->
		<div class="mb-4 flex items-center justify-between gap-4">
			<a
				href={resolve('/(admin)/admin/agenda')}
				class="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 transition-colors hover:text-black-950"
			>
				<ArrowLeft class="h-3.5 w-3.5" />
				<span>Kembali ke Daftar Agenda</span>
			</a>

			<!-- Tombol Simpan Cepat di Atas saat Sidebar Kanan Ditutup (Desktop) -->
			{#if !isRightSidebarOpen}
				<button
					type="submit"
					disabled={isSubmitting}
					class="hidden rounded-full bg-red-600 px-5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-red-700 disabled:opacity-60 lg:inline-flex"
				>
					{isSubmitting ? 'Menyimpan...' : 'Simpan Agenda'}
				</button>
			{/if}
		</div>

		{#if form?.error}
			<div
				class="mb-6 rounded-2xl border border-red-600/30 bg-red-50 px-4 py-3.5 text-sm text-red-700"
			>
				{form.error}
			</div>
		{/if}

		<!-- Area Fokus Menulis: Input Judul Langsung & Isi -->
		<div class="space-y-6">
			<!-- Input Judul Langsung (Menggantikan Heading Halaman) -->
			<div>
				<label for="title" class="sr-only">Judul Agenda / Artikel</label>
				<input
					id="title"
					name="title"
					type="text"
					required
					value={form?.values?.title ?? ''}
					placeholder="Tulis judul agenda atau artikel..."
					class="w-full border-0 border-b border-gray-200 bg-transparent px-0 py-2.5 font-display text-2xl font-bold tracking-tight text-black-950 placeholder:text-gray-400 focus:border-red-600 focus:ring-0 focus:outline-none sm:text-3xl"
				/>
			</div>

			<!-- Isi Lengkap (Tiptap Rich Text Editor) -->
			<div>
				<p class="sr-only">Detail &amp; Deskripsi Kegiatan</p>
				<Editor
					name="content"
					value={form?.values?.content ?? ''}
					placeholder="Tuliskan detail materi, lokasi, narasumber, atau rundown acara..."
				/>
			</div>
		</div>

		<!-- Tombol Simpan Cepat untuk Mobile (di bawah editor, diberi ruang untuk FAB) -->
		<div class="mt-6 flex items-center justify-start gap-3 pb-16 lg:hidden">
			<button
				type="submit"
				disabled={isSubmitting}
				class="rounded-full bg-red-600 px-6 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-red-700 disabled:opacity-60"
			>
				{isSubmitting ? 'Menyimpan...' : 'Simpan Agenda'}
			</button>
			<a
				href={resolve('/(admin)/admin/agenda')}
				class="rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-black-950"
			>
				Batal
			</a>
		</div>
	</div>

	<!-- FLOATING TOGGLE BUTTON MOBILE (KANAN BAWAH) -->
	{#if !isRightSidebarOpen}
		<button
			type="button"
			onclick={() => (isRightSidebarOpen = true)}
			class="fixed right-5 bottom-5 z-30 inline-flex h-13 w-13 items-center justify-center rounded-full bg-black-950 text-white shadow-lg transition-transform hover:scale-105 active:scale-95 lg:hidden"
			aria-label="Buka pengaturan agenda"
			title="Pengaturan & Publikasi"
		>
			<SlidersHorizontal class="h-5 w-5" />
		</button>
	{/if}

	<!-- BACKDROP MOBILE PANEL -->
	{#if isRightSidebarOpen}
		<button
			type="button"
			aria-label="Tutup panel pengaturan"
			onclick={() => (isRightSidebarOpen = false)}
			class="fixed inset-0 z-40 bg-black-950/50 backdrop-blur-[1px] lg:hidden"
		></button>
	{/if}

	<!-- SIDEBAR KANAN (COLLAPSIBLE INSPECTOR PANEL + EDGE TOGGLE) -->
	<aside
		class="fixed inset-y-0 right-0 z-50 flex w-80 max-w-[88vw] flex-col border-l border-gray-200 bg-white transition-transform duration-300 ease-out lg:z-20 {isRightSidebarOpen
			? 'translate-x-0 shadow-2xl lg:shadow-none'
			: 'translate-x-full'}"
		aria-label="Pengaturan Agenda"
	>
		<!-- Tombol Toggle Menempel di Sisi Kiri Sidebar Kanan (Desktop) -->
		<button
			type="button"
			onclick={() => (isRightSidebarOpen = !isRightSidebarOpen)}
			class="absolute top-6 -left-10 hidden h-10 w-10 items-center justify-center rounded-l-xl border border-r-0 border-gray-200 bg-white text-gray-600 shadow-sm transition-colors hover:bg-gray-50 hover:text-black-950 lg:flex"
			aria-expanded={isRightSidebarOpen}
			aria-label={isRightSidebarOpen ? 'Tutup sidebar pengaturan' : 'Buka sidebar pengaturan'}
			title={isRightSidebarOpen ? 'Tutup sidebar pengaturan' : 'Buka sidebar pengaturan'}
		>
			{#if isRightSidebarOpen}
				<PanelRightClose class="h-4 w-4" />
			{:else}
				<PanelRightOpen class="h-4 w-4" />
			{/if}
		</button>

		<!-- Header Sidebar Kanan -->
		<div class="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 px-6">
			<div>
				<span class="block text-xs font-bold tracking-[0.12em] text-black-950 uppercase">
					Pengaturan Agenda
				</span>
				<span class="block text-[11px] text-gray-500">Metadata &amp; Publikasi</span>
			</div>

			<button
				type="button"
				onclick={() => (isRightSidebarOpen = false)}
				class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-black-950 lg:hidden"
				aria-label="Tutup"
			>
				<X class="h-4 w-4" />
			</button>
		</div>

		<!-- Body Sidebar Kanan (Scrollable) -->
		<div class="flex-1 space-y-5 overflow-y-auto p-6">
			<!-- Status -->
			<div>
				<label for="status" class="block text-xs font-semibold text-black-950">
					Status Publikasi
				</label>
				<select
					id="status"
					name="status"
					value={form?.values?.status ?? 'published'}
					class="mt-1.5 w-full rounded-xl border border-gray-200 bg-gray-50/70 px-3.5 py-2.5 text-sm text-black-950 focus:border-red-600 focus:bg-white focus:outline-none"
				>
					<option value="published">Published (Tampil Publik)</option>
					<option value="draft">Draft (Simpan Sementara)</option>
				</select>
			</div>

			<!-- Kategori -->
			<div>
				<label for="category_id" class="block text-xs font-semibold text-black-950">
					Kategori
				</label>
				<select
					id="category_id"
					name="category_id"
					value={form?.values?.categoryId ?? ''}
					class="mt-1.5 w-full rounded-xl border border-gray-200 bg-gray-50/70 px-3.5 py-2.5 text-sm text-black-950 focus:border-red-600 focus:bg-white focus:outline-none"
				>
					<option value="">-- Pilih Kategori --</option>
					{#each data.categories as cat (cat.id)}
						<option value={cat.id}>{cat.name}</option>
					{/each}
				</select>
			</div>

			<!-- Tanggal & Waktu Jadwal / Publikasi -->
			<div>
				<span class="block text-xs font-semibold text-black-950">
					Tanggal &amp; Jam Pelaksanaan
				</span>
				<input type="hidden" name="published_at" value={combinedPublishedAt} />
				<div class="mt-1.5 grid grid-cols-5 gap-2">
					<input
						id="published_date"
						type="date"
						aria-label="Tanggal pelaksanaan"
						bind:value={publishDate}
						class="col-span-3 w-full rounded-xl border border-gray-200 bg-gray-50/70 px-3 py-2.5 text-xs text-black-950 focus:border-red-600 focus:bg-white focus:outline-none"
					/>
					<input
						id="published_time"
						type="time"
						aria-label="Jam pelaksanaan"
						bind:value={publishTime}
						class="col-span-2 w-full rounded-xl border border-gray-200 bg-gray-50/70 px-2.5 py-2.5 text-xs text-black-950 focus:border-red-600 focus:bg-white focus:outline-none"
					/>
				</div>
			</div>

			<hr class="border-gray-100" />

			<!-- URL Gambar Cover -->
			<div>
				<label for="cover_image_url" class="block text-xs font-semibold text-black-950">
					URL Gambar Sampul (Opsional)
				</label>
				<input
					id="cover_image_url"
					name="cover_image_url"
					type="url"
					value={form?.values?.coverImageUrl ?? ''}
					placeholder="https://..."
					class="mt-1.5 w-full rounded-xl border border-gray-200 bg-gray-50/70 px-3.5 py-2.5 text-sm text-black-950 focus:border-red-600 focus:bg-white focus:outline-none"
				/>
			</div>

			<!-- Ringkasan / Excerpt -->
			<div>
				<label for="excerpt" class="block text-xs font-semibold text-black-950">
					Ringkasan Singkat (Excerpt)
				</label>
				<textarea
					id="excerpt"
					name="excerpt"
					rows="4"
					placeholder="Deskripsi singkat yang tampil di kartu agenda..."
					class="mt-1.5 w-full rounded-xl border border-gray-200 bg-gray-50/70 px-3.5 py-2.5 text-sm text-black-950 focus:border-red-600 focus:bg-white focus:outline-none"
					>{form?.values?.excerpt ?? ''}</textarea
				>
			</div>
		</div>

		<!-- Footer Sidebar Kanan (Tombol Aksi Permanen di Bawah) -->
		<div class="shrink-0 space-y-2.5 border-t border-gray-200 bg-gray-50/80 p-5">
			<button
				type="submit"
				disabled={isSubmitting}
				class="w-full rounded-full bg-red-600 px-6 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-red-700 disabled:opacity-60"
			>
				{isSubmitting ? 'Menyimpan...' : 'Simpan Agenda'}
			</button>
			<a
				href={resolve('/(admin)/admin/agenda')}
				class="block w-full rounded-full border border-gray-300 bg-white px-6 py-2.5 text-center text-sm font-medium text-black-950 transition-colors hover:border-black-950"
			>
				Batal
			</a>
		</div>
	</aside>
</form>
