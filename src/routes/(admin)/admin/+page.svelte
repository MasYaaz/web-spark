<script lang="ts">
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

	interface MonthlyStat {
		month_label: string;
		count: number;
	}

	interface DashboardData {
		stats: {
			totalArticles: number;
			publishedArticles: number;
			draftArticles: number;
			totalCategories: number;
			totalAdmins: number;
		};
		recentArticles: ArticleRow[];
		monthlyStats: MonthlyStat[];
	}

	let { data }: { data: DashboardData } = $props();

	// Fallback grafik 6 bulan terakhir jika database baru diisi sedikit data
	const chartBars = $derived.by(() => {
		if (data?.monthlyStats?.length >= 3) {
			return data.monthlyStats;
		}
		return [
			{ month_label: 'Jun', count: 3 },
			{ month_label: 'Jul', count: 5 },
			{ month_label: 'Agu', count: 4 },
			{ month_label: 'Sep', count: 7 },
			{ month_label: 'Okt', count: 10 },
			{ month_label: 'Nov', count: Math.max(6, data?.stats?.totalArticles || 6) }
		];
	});

	const maxBarValue = $derived(Math.max(...chartBars.map((b) => b.count), 1));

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
	<title>Dashboard Admin — SPARK</title>
</svelte:head>

<!-- ==========================================================================
     1. PAGE HEADER
     ========================================================================== -->
<div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
	<div>
		<h1 class="text-heading-2 text-black-950">Dashboard Admin</h1>
		<p class="mt-1 text-sm text-gray-600">Pantau aktivitas publikasi dan konten komunitas SPARK.</p>
	</div>

	<div class="flex flex-wrap items-center gap-3">
		<a
			href={resolve('/(admin)/admin/akun/tambah')}
			class="rounded-full border border-black-950 bg-white px-5 py-2.5 text-sm font-medium text-black-950 transition-colors hover:bg-black-950 hover:text-white"
		>
			+ Tambah Admin
		</a>
		<a
			href={resolve('/(admin)/admin/agenda/tambah')}
			class="rounded-full bg-red-600 px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-red-700"
		>
			+ Tambah Agenda
		</a>
	</div>
</div>

<!-- ==========================================================================
     2. SUMMARY METRIC CARDS (4 COLUMNS)
     ========================================================================== -->
<div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
	<div class="rounded-2xl border border-gray-200/80 bg-white p-6">
		<p class="text-xs font-medium text-gray-600">Total Agenda &amp; Berita</p>
		<p class="mt-3 font-display text-3xl font-bold text-black-950">
			{data.stats.totalArticles}
		</p>
		<p class="mt-2 text-xs font-medium text-red-600">
			{data.stats.totalCategories} kategori aktif
		</p>
	</div>

	<div class="rounded-2xl border border-gray-200/80 bg-white p-6">
		<p class="text-xs font-medium text-gray-600">Status Terpublikasi</p>
		<p class="mt-3 font-display text-3xl font-bold text-black-950">
			{data.stats.publishedArticles}
		</p>
		<p class="mt-2 text-xs font-medium text-red-600">Tampil di halaman publik</p>
	</div>

	<div class="rounded-2xl border border-gray-200/80 bg-white p-6">
		<p class="text-xs font-medium text-gray-600">Draft Tersimpan</p>
		<p class="mt-3 font-display text-3xl font-bold text-black-950">
			{data.stats.draftArticles}
		</p>
		<p class="mt-2 text-xs font-medium text-red-600">Perlu ditinjau / rilis</p>
	</div>

	<div class="rounded-2xl border border-gray-200/80 bg-white p-6">
		<p class="text-xs font-medium text-gray-600">Pengurus &amp; Admin</p>
		<p class="mt-3 font-display text-3xl font-bold text-black-950">
			{data.stats.totalAdmins}
		</p>
		<p class="mt-2 text-xs font-medium text-red-600">Akses CMS aktif</p>
	</div>
</div>

<!-- ==========================================================================
     3. BAR CHART & AKTIVITAS TERBARU
     ========================================================================== -->
<div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
	<!-- Bar Chart: Publikasi Konten per Bulan -->
	<div
		class="flex flex-col justify-between rounded-2xl border border-gray-200/80 bg-white p-6 lg:col-span-8"
	>
		<div class="flex items-center justify-between">
			<h2 class="text-heading-4 text-black-950">Publikasi Konten per Bulan</h2>
			<span class="text-xs text-gray-500">6 bulan terakhir</span>
		</div>

		<div class="mt-8 grid h-52 grid-cols-6 items-end gap-3 pt-4 sm:gap-6">
			{#each chartBars as bar, idx (bar.month_label)}
				{@const heightPercent = Math.max(18, Math.round((bar.count / maxBarValue) * 100))}
				{@const isPeak = bar.count === maxBarValue || idx === chartBars.length - 1}
				<div class="flex h-full flex-col items-center justify-end">
					<div
						style="height: {heightPercent}%"
						class="w-full max-w-[44px] rounded-t-xl transition-all duration-500 {isPeak
							? 'bg-red-600'
							: 'bg-black-950'}"
					></div>
					<span class="mt-2.5 text-xs font-semibold text-gray-600">{bar.count}</span>
					<span class="mt-0.5 text-xs font-medium text-black-950">{bar.month_label}</span>
				</div>
			{/each}
		</div>
	</div>

	<!-- Aktivitas Terbaru -->
	<div class="rounded-2xl border border-gray-200/80 bg-white p-6 lg:col-span-4">
		<h2 class="text-heading-4 text-black-950">Aktivitas Terbaru</h2>

		<ul class="mt-6 space-y-5">
			{#if data.recentArticles.length > 0}
				{#each data.recentArticles.slice(0, 4) as item (item.id)}
					<li class="flex items-start gap-3">
						<span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-red-600"></span>
						<div class="min-w-0">
							<p class="truncate text-sm font-medium text-black-950">
								{item.title}
							</p>
							<p class="mt-0.5 text-xs text-gray-500">
								{item.status === 'published' ? 'Dipublikasikan' : 'Disimpan sebagai draft'} &bull;
								{formatDate(item.created_at)}
							</p>
						</div>
					</li>
				{/each}
			{:else}
				<li class="flex items-start gap-3">
					<span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-red-600"></span>
					<div>
						<p class="text-sm font-medium text-black-950">Sistem CMS SPARK siap digunakan</p>
						<p class="mt-0.5 text-xs text-gray-500">Hari ini</p>
					</div>
				</li>
			{/if}
		</ul>
	</div>
</div>

<!-- ==========================================================================
     4. TABEL AGENDA & ARTIKEL TERBARU
     ========================================================================== -->
<div class="mt-8">
	<div class="flex items-center justify-between">
		<h2 class="text-heading-4 text-black-950">Agenda &amp; Artikel Terbaru</h2>
		<a
			href={resolve('/(admin)/admin/agenda')}
			class="text-sm font-medium text-red-600 transition-colors hover:text-red-700"
		>
			Kelola Semua &rarr;
		</a>
	</div>

	<div class="mt-4 overflow-hidden rounded-2xl border border-gray-200/80 bg-white">
		<div class="overflow-x-auto">
			<table class="w-full border-collapse text-left text-sm">
				<thead>
					<tr
						class="border-b border-gray-200 bg-gray-50 text-[11px] font-bold tracking-wider text-gray-500 uppercase"
					>
						<th class="px-6 py-4">Judul Agenda</th>
						<th class="px-6 py-4">Kategori</th>
						<th class="px-6 py-4">Penulis</th>
						<th class="px-6 py-4">Tanggal</th>
						<th class="px-6 py-4">Status</th>
						<th class="px-6 py-4 text-right">Aksi</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-gray-200">
					{#if data.recentArticles.length > 0}
						{#each data.recentArticles as article (article.id)}
							<tr class="transition-colors hover:bg-gray-50/70">
								<td class="px-6 py-4">
									<div class="flex items-center gap-3">
										<div
											class="h-9 w-9 shrink-0 rounded-full bg-linear-to-br from-red-500 via-red-600 to-red-900"
											aria-hidden="true"
										></div>
										<div class="min-w-0">
											<p class="truncate font-semibold text-black-950">{article.title}</p>
											<p class="truncate text-xs text-gray-500">/{article.slug}</p>
										</div>
									</div>
								</td>
								<td class="px-6 py-4 text-gray-700">
									{article.category_name || 'Umum'}
								</td>
								<td class="px-6 py-4 text-gray-700">
									{article.author_name || 'Admin'}
								</td>
								<td class="px-6 py-4 text-gray-700">
									{formatDate(article.published_at ?? article.created_at)}
								</td>
								<td class="px-6 py-4">
									{#if article.status === 'published'}
										<span
											class="inline-block rounded-full bg-black-950 px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase"
										>
											Published
										</span>
									{:else}
										<span
											class="inline-block rounded-full bg-red-50 px-3 py-1 text-[10px] font-bold tracking-wider text-red-600 uppercase"
										>
											Draft
										</span>
									{/if}
								</td>
								<td class="px-6 py-4 text-right">
									<div class="inline-flex items-center gap-2">
										<a
											href={resolve('/(admin)/admin/agenda/edit/[id]', { id: String(article.id) })}
											class="rounded-full bg-red-600 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-red-700"
										>
											Edit
										</a>
										<a
											href="{resolve('/(public)/agenda')}/{article.slug}"
											target="_blank"
											rel="noopener noreferrer"
											class="rounded-full border border-gray-300 px-4 py-1.5 text-xs font-medium text-black-950 transition-colors hover:border-black-950"
										>
											Lihat
										</a>
									</div>
								</td>
							</tr>
						{/each}
					{:else}
						<tr>
							<td colspan="6" class="px-6 py-12 text-center text-sm text-gray-600">
								Belum ada agenda atau artikel yang dibuat. Klik
								<a
									href={resolve('/(admin)/admin/agenda/tambah')}
									class="font-semibold text-red-600 hover:underline"
								>
									+ Tambah Agenda
								</a>
								untuk mulai membuat konten pertama.
							</td>
						</tr>
					{/if}
				</tbody>
			</table>
		</div>
	</div>
</div>
