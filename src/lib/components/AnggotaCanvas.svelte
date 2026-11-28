<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import {
		GitFork,
		GripHorizontal,
		Hand,
		Maximize2,
		RotateCcw,
		Shuffle,
		UserRound,
		ZoomIn,
		ZoomOut
	} from '@lucide/svelte';
	import { initialTreeMembers, type CommunityMember } from '#lib/data/anggota.ts';
	import { SvelteSet } from 'svelte/reactivity';

	interface Props {
		initialMembers?: CommunityMember[];
		baseWidth?: number;
		baseHeight?: number;
		initialZoom?: number;
	}

	let {
		initialMembers = initialTreeMembers,
		baseWidth = 3600,
		baseHeight = 1750,
		initialZoom = 0.55
	}: Props = $props();

	const MIN_ZOOM = 0.4;
	const MAX_ZOOM = 1.5;
	const ZOOM_STEP = 0.15;

	let parentIdsWithChildren = $derived(
		new Set(initialMembers.map((m) => m.parentId).filter((id): id is string => id !== null))
	);

	// Gunakan $state agar perubahan posisi x, y, z saat drag tersimpan permanen
	let members = $state<CommunityMember[]>(
		untrack(() => structuredClone($state.snapshot(initialMembers)))
	);
	let scrollViewportEl = $state<HTMLDivElement | null>(null);
	let boardEl = $state<HTMLDivElement | null>(null);

	// State drag kartu node
	let activeId = $state<string | null>(null);
	let topZ = $state(40);
	let dragOrigin = {
		pointerX: 0,
		pointerY: 0,
		memberX: 0,
		memberY: 0
	};

	// State panning area kosong kanvas (seret latar / tahan Spasi)
	let isSpacePressed = $state(false);
	let isPanning = $state(false);
	let panStart = { x: 0, y: 0, scrollLeft: 0, scrollTop: 0 };

	let zoom = $state(untrack(() => initialZoom));

	// Himpunan ID node yang terhubung dengan node yang sedang di-drag
	let connectedHighlightIds = $derived.by(() => {
		const ids = new SvelteSet<string>();
		if (!activeId) return ids;
		ids.add(activeId);

		const activeMember = members.find((m) => m.id === activeId);
		if (activeMember?.parentId) {
			ids.add(activeMember.parentId);
		}
		for (const m of members) {
			if (m.parentId === activeId) {
				ids.add(m.id);
			}
		}
		return ids;
	});

	onMount(() => {
		centerScroll(false);

		function handleKeyDown(e: KeyboardEvent) {
			const tag = (e.target as HTMLElement)?.tagName;
			if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
			if (e.code === 'Space' && !e.repeat) {
				isSpacePressed = true;
			}
		}

		function handleKeyUp(e: KeyboardEvent) {
			if (e.code === 'Space') {
				isSpacePressed = false;
			}
		}

		window.addEventListener('keydown', handleKeyDown);
		window.addEventListener('keyup', handleKeyUp);

		return () => {
			window.removeEventListener('keydown', handleKeyDown);
			window.removeEventListener('keyup', handleKeyUp);
		};
	});

	// Garis penghubung Bezier antar node parent -> child secara real-time
	let connections = $derived.by(() => {
		const map = new Map(members.map((m) => [m.id, m]));
		const lines: { id: string; path: string; isHighlighted: boolean }[] = [];

		for (const child of members) {
			if (!child.parentId) continue;
			const parent = map.get(child.parentId);
			if (!parent) continue;

			const midY = (parent.y + child.y) / 2;
			const path = `M ${parent.x} ${parent.y} C ${parent.x} ${midY}, ${child.x} ${midY}, ${child.x} ${child.y}`;
			const isHighlighted = activeId === child.id || activeId === parent.id;

			lines.push({
				id: `${parent.id}-${child.id}`,
				path,
				isHighlighted
			});
		}
		return lines;
	});

	function setZoom(nextZoom: number) {
		const clamped = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(nextZoom.toFixed(2))));
		if (!scrollViewportEl || clamped === zoom) {
			zoom = clamped;
			return;
		}

		const ratio = clamped / zoom;
		const centerScrollX = scrollViewportEl.scrollLeft + scrollViewportEl.clientWidth / 2;
		const centerScrollY = scrollViewportEl.scrollTop + scrollViewportEl.clientHeight / 2;

		zoom = clamped;

		requestAnimationFrame(() => {
			if (!scrollViewportEl) return;
			scrollViewportEl.scrollLeft = centerScrollX * ratio - scrollViewportEl.clientWidth / 2;
			scrollViewportEl.scrollTop = centerScrollY * ratio - scrollViewportEl.clientHeight / 2;
		});
	}

	function handleWheelZoom(event: WheelEvent) {
		if (!event.ctrlKey && !event.metaKey) return;
		event.preventDefault();
		const delta = event.deltaY < 0 ? 0.1 : -0.1;
		setZoom(zoom + delta);
	}

	function centerScroll(smooth = true) {
		if (!scrollViewportEl) return;
		const targetLeft = Math.max(
			0,
			(scrollViewportEl.scrollWidth - scrollViewportEl.clientWidth) / 2
		);
		scrollViewportEl.scrollTo({
			left: targetLeft,
			top: 0,
			behavior: smooth ? 'smooth' : 'auto'
		});
	}

	// PANNING TAMPILAN SAAT MENYERET LATAR KANVAS / TAHAN SPASI
	function handleViewportPointerDown(event: PointerEvent) {
		if (!scrollViewportEl) return;
		const isMiddleButton = event.button === 1;
		if (
			!isSpacePressed &&
			!isMiddleButton &&
			event.target !== event.currentTarget &&
			event.target !== boardEl
		) {
			return;
		}

		event.preventDefault();
		scrollViewportEl.setPointerCapture(event.pointerId);
		isPanning = true;
		panStart = {
			x: event.clientX,
			y: event.clientY,
			scrollLeft: scrollViewportEl.scrollLeft,
			scrollTop: scrollViewportEl.scrollTop
		};
	}

	function handleViewportPointerMove(event: PointerEvent) {
		if (!isPanning || !scrollViewportEl) return;
		const dx = event.clientX - panStart.x;
		const dy = event.clientY - panStart.y;
		scrollViewportEl.scrollLeft = panStart.scrollLeft - dx;
		scrollViewportEl.scrollTop = panStart.scrollTop - dy;
	}

	function handleViewportPointerUp(event: PointerEvent) {
		if (!isPanning || !scrollViewportEl) return;
		if (scrollViewportEl.hasPointerCapture(event.pointerId)) {
			scrollViewportEl.releasePointerCapture(event.pointerId);
		}
		isPanning = false;
	}

	// DRAG & DROP KARTU NODE ANGGOTA (DELTA-BASED & ZOOM-AWARE)
	function handleNodePointerDown(event: PointerEvent, id: string) {
		if (isSpacePressed || event.button === 1) return;

		event.stopPropagation();
		const idx = members.findIndex((m) => m.id === id);
		if (idx === -1) return;

		const target = event.currentTarget as HTMLElement;
		target.setPointerCapture(event.pointerId);

		activeId = id;
		topZ += 1;
		members[idx].z = topZ;

		dragOrigin = {
			pointerX: event.clientX,
			pointerY: event.clientY,
			memberX: members[idx].x,
			memberY: members[idx].y
		};
	}

	function handleNodePointerMove(event: PointerEvent, id: string) {
		if (activeId !== id) return;
		const idx = members.findIndex((m) => m.id === id);
		if (idx === -1) return;

		// Hitung perpindahan piksel dalam ruang kanvas dasar (sebelum skala zoom)
		const deltaXPercent = ((event.clientX - dragOrigin.pointerX) / (baseWidth * zoom)) * 100;
		const deltaYPercent = ((event.clientY - dragOrigin.pointerY) / (baseHeight * zoom)) * 100;

		// Margin aman dalam persentase berdasarkan ukuran kartu (~224x220px)
		const padX = (130 / baseWidth) * 100;
		const padY = (125 / baseHeight) * 100;

		members[idx].x = Math.min(Math.max(padX, dragOrigin.memberX + deltaXPercent), 100 - padX);
		members[idx].y = Math.min(Math.max(padY, dragOrigin.memberY + deltaYPercent), 100 - padY);
	}

	function handleNodePointerUp(event: PointerEvent, id: string) {
		if (activeId !== id) return;
		const target = event.currentTarget as HTMLElement;
		if (target.hasPointerCapture(event.pointerId)) {
			target.releasePointerCapture(event.pointerId);
		}
		activeId = null;
	}

	function resetTree() {
		topZ = 40;
		zoom = initialZoom;
		members = structuredClone($state.snapshot(initialMembers));
		requestAnimationFrame(() => centerScroll(true));
	}

	function shuffleCanvas() {
		members = members.map((member, i) => ({
			...member,
			x: Math.round(8 + Math.random() * 84),
			y: Math.round(10 + Math.random() * 80),
			z: i + 1
		}));
	}
</script>

<!-- Viewport Kanvas + Kontrol Melayang di Dalam -->
<div class="relative mt-8">
	<!-- Floating Icon-Only Toolbar di Pojok Kanan Atas Dalam Kanvas -->
	<div
		class="absolute top-3.5 right-3.5 z-30 flex items-center gap-1 rounded-full border border-gray-200/90 bg-white/95 p-1 shadow-md backdrop-blur-md"
		role="toolbar"
		aria-label="Kontrol kanvas anggota"
	>
		<button
			type="button"
			onclick={() => setZoom(zoom - ZOOM_STEP)}
			disabled={zoom <= MIN_ZOOM}
			class="inline-flex h-8 w-8 items-center justify-center rounded-full text-black-950 transition-colors hover:bg-gray-100 disabled:opacity-40"
			aria-label="Perkecil kanvas"
			title="Zoom Out"
		>
			<ZoomOut class="h-4 w-4" />
		</button>

		<button
			type="button"
			onclick={() => setZoom(initialZoom)}
			class="min-w-11 px-1 text-center font-mono text-[11px] font-bold text-black-950 transition-colors hover:text-red-600"
			aria-label="Reset zoom"
			title="Reset Zoom ({Math.round(zoom * 100)}%)"
		>
			{Math.round(zoom * 100)}%
		</button>

		<button
			type="button"
			onclick={() => setZoom(zoom + ZOOM_STEP)}
			disabled={zoom >= MAX_ZOOM}
			class="inline-flex h-8 w-8 items-center justify-center rounded-full text-black-950 transition-colors hover:bg-gray-100 disabled:opacity-40"
			aria-label="Perbesar kanvas"
			title="Zoom In"
		>
			<ZoomIn class="h-4 w-4" />
		</button>

		<span class="mx-0.5 h-4 w-px bg-gray-200" aria-hidden="true"></span>

		<button
			type="button"
			onclick={() => centerScroll(true)}
			class="inline-flex h-8 w-8 items-center justify-center rounded-full text-black-950 transition-colors hover:bg-gray-100"
			aria-label="Pusatkan tampilan kanvas"
			title="Pusatkan Tampilan"
		>
			<Maximize2 class="h-4 w-4" />
		</button>

		<button
			type="button"
			onclick={resetTree}
			class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black-950 text-white transition-colors hover:bg-black-800"
			aria-label="Susunan Tree"
			title="Susunan Tree"
		>
			<GitFork class="h-4 w-4" />
		</button>

		<button
			type="button"
			onclick={shuffleCanvas}
			class="inline-flex h-8 w-8 items-center justify-center rounded-full text-black-950 transition-colors hover:bg-gray-100"
			aria-label="Acak posisi kartu"
			title="Acak Posisi"
		>
			<Shuffle class="h-4 w-4" />
		</button>

		<button
			type="button"
			onclick={resetTree}
			class="inline-flex h-8 w-8 items-center justify-center rounded-full text-black-950 transition-colors hover:bg-gray-100"
			aria-label="Reset kanvas"
			title="Reset Kanvas"
		>
			<RotateCcw class="h-4 w-4" />
		</button>
	</div>

	<!-- Scrollable Viewport (Tanpa Scrollbar Terlihat) -->
	<div
		bind:this={scrollViewportEl}
		onwheel={handleWheelZoom}
		onpointerdown={handleViewportPointerDown}
		onpointermove={handleViewportPointerMove}
		onpointerup={handleViewportPointerUp}
		onpointercancel={handleViewportPointerUp}
		class="no-scrollbar h-145 w-full touch-none overflow-auto rounded-3xl border border-gray-200/90 bg-gray-50/90 shadow-inner select-none sm:h-160 lg:h-175 {isPanning
			? 'cursor-grabbing'
			: 'cursor-grab'}"
		role="region"
		aria-label="Kanvas interaktif pengurus dan anggota komunitas SPARK"
	>
		<!-- Wrapper Ukuran Aktual Setelah Zoom -->
		<div
			style="width: {baseWidth * zoom}px; height: {baseHeight * zoom}px;"
			class="relative shrink-0"
		>
			<!-- Papan Kanvas Dasar -->
			<div
				bind:this={boardEl}
				style="width: {baseWidth}px; height: {baseHeight}px; transform: scale({zoom}); transform-origin: 0 0;"
				class="relative bg-[radial-gradient(#cbd5e1_1.2px,transparent_1.2px)] bg-size-[22px_22px]"
			>
				<!-- SVG Garis Penghubung Tree -->
				<svg
					viewBox="0 0 100 100"
					preserveAspectRatio="none"
					class="pointer-events-none absolute inset-0 h-full w-full"
					aria-hidden="true"
				>
					{#each connections as conn (conn.id)}
						<path
							d={conn.path}
							fill="none"
							vector-effect="non-scaling-stroke"
							stroke={conn.isHighlighted ? '#E11D2E' : '#94A3B8'}
							stroke-width={conn.isHighlighted ? '3' : '1.75'}
							stroke-dasharray={conn.isHighlighted ? 'none' : '4 3'}
							class="transition-colors duration-200"
						/>
					{/each}
				</svg>

				<!-- Node Kartu Pengurus & Anggota -->
				<!-- Node Kartu Pengurus & Anggota -->
				{#each members as person (person.id)}
					{@const isDragging = activeId === person.id}
					{@const isRelated = connectedHighlightIds.has(person.id)}
					{@const isRoot = person.parentId === null}
					{@const isCore = person.parentId === 'ketua'}
					<div
						role="button"
						tabindex="0"
						aria-label="Node {person.name}, geser untuk memindahkan"
						onpointerdown={(e) => handleNodePointerDown(e, person.id)}
						onpointermove={(e) => handleNodePointerMove(e, person.id)}
						onpointerup={(e) => handleNodePointerUp(e, person.id)}
						onpointercancel={(e) => handleNodePointerUp(e, person.id)}
						style="left: {person.x}%; top: {person.y}%; z-index: {person.z};"
						class="group absolute flex w-56 -translate-x-1/2 -translate-y-1/2 touch-none flex-col items-center overflow-visible rounded-2xl border px-4 pt-3.5 pb-4 text-center select-none {isRoot
							? 'border-black-950 bg-linear-to-b from-black-900 to-black-950 text-white'
							: isCore
								? 'border-gray-300/90 bg-white text-black-950'
								: 'border-gray-200/95 bg-white text-black-950'} {isSpacePressed
							? isPanning
								? 'cursor-grabbing'
								: 'cursor-grab'
							: isDragging
								? 'cursor-grabbing border-red-600 shadow-2xl ring-4 ring-red-600/20'
								: isRelated
									? 'border-red-500/70 shadow-lg ring-2 ring-red-500/15'
									: 'cursor-grab shadow-[0_8px_24px_-6px_rgba(15,23,42,0.08)] hover:border-red-600/50 hover:shadow-xl'}"
					>
						<!-- Aksen Garis Atas Kartu -->
						<div
							class="pointer-events-none absolute inset-x-6 top-0 h-0.75 rounded-b-full {isRoot
								? 'bg-red-600'
								: isCore
									? 'bg-black-950'
									: 'bg-red-500/75 opacity-60 group-hover:opacity-100'}"
							aria-hidden="true"
						></div>

						<!-- Port Konektor Atas (Kecuali Root) -->
						{#if !isRoot}
							<span
								class="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white shadow-xs {isDragging ||
								isRelated
									? 'bg-red-600'
									: 'bg-red-500'}"
								aria-hidden="true"
							></span>
						{/if}

						<!-- Indikator Grip -->
						<div
							class="mb-2 flex items-center justify-center rounded-full px-2 py-0.5 {isRoot
								? 'text-gray-500 group-hover:text-gray-300'
								: 'text-gray-300 group-hover:text-gray-500'}"
						>
							<GripHorizontal class="h-3.5 w-3.5" />
						</div>

						<!-- Avatar / Icon Placeholder -->
						<div
							class="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full p-0.5 ring-2 {isRoot
								? 'bg-white/5 ring-red-500/60'
								: isCore
									? 'bg-gray-50 ring-black-950/15'
									: 'bg-gray-50 ring-gray-200 group-hover:ring-red-500/30'}"
						>
							{#if person.photoUrl}
								<img
									src={person.photoUrl}
									alt={person.name}
									draggable="false"
									class="h-full w-full rounded-full object-cover"
								/>
							{:else}
								<div
									class="flex h-full w-full items-center justify-center rounded-full {isRoot
										? 'bg-white/10 text-red-400'
										: 'bg-gray-100 text-gray-500'}"
									aria-hidden="true"
								>
									<UserRound class="h-7 w-7" strokeWidth={1.75} />
								</div>
							{/if}
						</div>

						<!-- Nama Anggota -->
						<h3
							class="mt-3 line-clamp-2 min-h-9 font-display text-[13px] leading-snug font-bold tracking-tight {isRoot
								? 'text-white'
								: 'text-black-950'}"
						>
							{person.name}
						</h3>

						<!-- Divisi / Fokus -->
						<p
							class="mt-0.5 line-clamp-1 text-[11px] font-medium {isRoot
								? 'text-gray-300'
								: 'text-gray-500'}"
						>
							{person.focus}
						</p>

						<!-- Badge Jabatan / Bidang -->
						<span
							class="text-label-caps mt-3 inline-flex items-center rounded-full px-2.5 py-1 text-[8.5px] font-bold tracking-wider {isRoot
								? 'bg-red-600 text-white shadow-xs shadow-red-600/30'
								: isCore
									? 'bg-black-950 text-white'
									: 'border border-red-100 bg-red-50/90 text-red-600'}"
						>
							{person.badge}
						</span>

						<!-- Port Konektor Bawah (Untuk Node yang Punya Cabang) -->
						{#if parentIdsWithChildren.has(person.id)}
							<span
								class="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white shadow-xs {isDragging ||
								isRelated
									? 'bg-red-600'
									: 'bg-black-950'}"
								aria-hidden="true"
							></span>
						{/if}
					</div>
				{/each}
			</div>
		</div>
	</div>

	<!-- Petunjuk Penggunaan Melayang di Sudut Kanan Bawah Viewport -->
	<div
		class="pointer-events-none absolute right-4 bottom-4 z-20 flex items-center gap-1.5 rounded-full border border-gray-200/90 bg-white/95 px-3.5 py-1.5 text-[11px] font-medium text-gray-600 shadow-sm backdrop-blur-md"
	>
		<Hand class="h-3.5 w-3.5 text-red-600" />
		<span>Seret latar untuk geser • Tarik kartu untuk pindah • Ctrl+Scroll zoom</span>
	</div>
</div>

<style>
	/* Sembunyikan scrollbar native pada viewport kanvas */
	.no-scrollbar {
		-ms-overflow-style: none;
		scrollbar-width: none;
	}
	.no-scrollbar::-webkit-scrollbar {
		display: none;
	}
</style>
