<script lang="ts">
	import { onDestroy, onMount, untrack } from 'svelte';
	import { Editor } from '@tiptap/core';
	import StarterKit from '@tiptap/starter-kit';
	import Highlight from '@tiptap/extension-highlight';
	import Placeholder from '@tiptap/extension-placeholder';
	import TextAlign from '@tiptap/extension-text-align';
	import Typography from '@tiptap/extension-typography';
	import {
		Undo2,
		Redo2,
		Heading2,
		Heading3,
		Pilcrow,
		Bold,
		Italic,
		Strikethrough,
		Code,
		Highlighter,
		List,
		ListOrdered,
		Quote,
		SquareCode,
		Minus,
		Link2,
		TextAlignStart,
		TextAlignCenter,
		TextAlignEnd,
		TextAlignJustify
	} from '@lucide/svelte';

	let {
		name = 'content',
		value = '',
		placeholder = 'Tuliskan detail materi, lokasi, narasumber, atau rundown acara...',
		editable = true
	}: {
		name?: string;
		value?: string;
		placeholder?: string;
		editable?: boolean;
	} = $props();

	let element: HTMLDivElement | undefined = $state();
	let editor = $state<Editor | undefined>();
	let htmlContent = $state(untrack(() => value));
	let transactionTick = $state(0);

	// Pantau hanya jika prop `value` dari parent berubah
	let lastExternalValue = untrack(() => value);
	$effect(() => {
		if (value !== lastExternalValue) {
			lastExternalValue = value;
			htmlContent = value;
			if (editor && editor.getHTML() !== value) {
				editor.commands.setContent(value, { emitUpdate: false });
			}
		}
	});

	onMount(() => {
		if (!element) return;

		editor = new Editor({
			element,
			editable,
			extensions: [
				StarterKit.configure({
					link: { openOnClick: false, enableClickSelection: true },
					heading: { levels: [2, 3] }
				}),
				TextAlign.configure({ types: ['heading', 'paragraph'] }),
				Highlight.configure({ multicolor: true }),
				Typography,
				Placeholder.configure({ placeholder })
			],
			content: value,
			editorProps: {
				attributes: {
					autocomplete: 'off',
					autocorrect: 'off',
					autocapitalize: 'off',
					'aria-label': 'Area penulisan konten',
					class: 'rich-editor'
				}
			},
			onTransaction: () => {
				transactionTick += 1;
			},
			onUpdate: ({ editor: current }) => {
				htmlContent = current.isEmpty ? '' : current.getHTML();
			}
		});
	});

	onDestroy(() => {
		editor?.destroy();
	});

	function active(type: string, attrs?: Record<string, unknown>) {
		void transactionTick;
		return editor?.isActive(type, attrs) ?? false;
	}

	function run(command: (instance: Editor) => void) {
		if (editor) command(editor);
	}

	function setLink() {
		if (!editor) return;
		const previous = editor.getAttributes('link').href as string | undefined;
		const url = window.prompt('Masukkan URL tautan:', previous ?? 'https://');
		if (url === null) return;
		if (!url.trim()) {
			editor.chain().focus().extendMarkRange('link').unsetLink().run();
		} else {
			editor.chain().focus().extendMarkRange('link').setLink({ href: url.trim() }).run();
		}
	}

	const alignOptions = [
		{ id: 'left', label: 'Rata Kiri', icon: TextAlignStart },
		{ id: 'center', label: 'Rata Tengah', icon: TextAlignCenter },
		{ id: 'right', label: 'Rata Kanan', icon: TextAlignEnd },
		{ id: 'justify', label: 'Rata Kiri-Kanan', icon: TextAlignJustify }
	] as const;
</script>

<div class="editor-shell focus-within:border-red-600" class:readonly={!editable}>
	<input type="hidden" {name} value={htmlContent} />

	{#if editable}
		<div class="toolbar" aria-label="Formatting toolbar">
			<!-- History -->
			<div class="toolbar-group">
				<button
					type="button"
					aria-label="Undo"
					title="Undo"
					disabled={!(transactionTick >= 0 && editor?.can().undo())}
					onclick={() => run((e) => e.chain().focus().undo().run())}
				>
					<Undo2 class="h-4 w-4" />
				</button>
				<button
					type="button"
					aria-label="Redo"
					title="Redo"
					disabled={!(transactionTick >= 0 && editor?.can().redo())}
					onclick={() => run((e) => e.chain().focus().redo().run())}
				>
					<Redo2 class="h-4 w-4" />
				</button>
			</div>

			<span class="divider"></span>

			<!-- Headings & Paragraph -->
			<div class="toolbar-group">
				<button
					type="button"
					class:active={active('heading', { level: 2 })}
					aria-label="Heading 2"
					title="Subjudul Besar (H2)"
					onclick={() => run((e) => e.chain().focus().toggleHeading({ level: 2 }).run())}
				>
					<Heading2 class="h-4 w-4" />
				</button>
				<button
					type="button"
					class:active={active('heading', { level: 3 })}
					aria-label="Heading 3"
					title="Subjudul Kecil (H3)"
					onclick={() => run((e) => e.chain().focus().toggleHeading({ level: 3 }).run())}
				>
					<Heading3 class="h-4 w-4" />
				</button>
				<button
					type="button"
					class:active={active('paragraph')}
					aria-label="Paragraf"
					title="Paragraf Normal"
					onclick={() => run((e) => e.chain().focus().setParagraph().run())}
				>
					<Pilcrow class="h-4 w-4" />
				</button>
			</div>

			<span class="divider"></span>

			<!-- Text Formatting -->
			<div class="toolbar-group">
				<button
					type="button"
					class:active={active('bold')}
					aria-label="Tebal"
					title="Tebal (Bold)"
					onclick={() => run((e) => e.chain().focus().toggleBold().run())}
				>
					<Bold class="h-4 w-4" />
				</button>
				<button
					type="button"
					class:active={active('italic')}
					aria-label="Miring"
					title="Miring (Italic)"
					onclick={() => run((e) => e.chain().focus().toggleItalic().run())}
				>
					<Italic class="h-4 w-4" />
				</button>
				<button
					type="button"
					class:active={active('strike')}
					aria-label="Coret"
					title="Coret (Strikethrough)"
					onclick={() => run((e) => e.chain().focus().toggleStrike().run())}
				>
					<Strikethrough class="h-4 w-4" />
				</button>
				<button
					type="button"
					class:active={active('code')}
					aria-label="Kode Inline"
					title="Kode Inline"
					onclick={() => run((e) => e.chain().focus().toggleCode().run())}
				>
					<Code class="h-4 w-4" />
				</button>
				<button
					type="button"
					class:active={active('highlight')}
					aria-label="Sorot Teks"
					title="Sorot Teks (Highlight)"
					onclick={() => run((e) => e.chain().focus().toggleHighlight({ color: '#fde68a' }).run())}
				>
					<Highlighter class="h-4 w-4" />
				</button>
			</div>

			<span class="divider"></span>

			<!-- Lists & Blocks -->
			<div class="toolbar-group">
				<button
					type="button"
					class:active={active('bulletList')}
					aria-label="Daftar Poin"
					title="Daftar Poin"
					onclick={() => run((e) => e.chain().focus().toggleBulletList().run())}
				>
					<List class="h-4 w-4" />
				</button>
				<button
					type="button"
					class:active={active('orderedList')}
					aria-label="Daftar Bernomor"
					title="Daftar Bernomor"
					onclick={() => run((e) => e.chain().focus().toggleOrderedList().run())}
				>
					<ListOrdered class="h-4 w-4" />
				</button>
				<button
					type="button"
					class:active={active('blockquote')}
					aria-label="Kutipan"
					title="Kutipan (Quote)"
					onclick={() => run((e) => e.chain().focus().toggleBlockquote().run())}
				>
					<Quote class="h-4 w-4" />
				</button>
				<button
					type="button"
					class:active={active('codeBlock')}
					aria-label="Blok Kode"
					title="Blok Kode"
					onclick={() => run((e) => e.chain().focus().toggleCodeBlock().run())}
				>
					<SquareCode class="h-4 w-4" />
				</button>
				<button
					type="button"
					aria-label="Garis Pemisah"
					title="Garis Pemisah"
					onclick={() => run((e) => e.chain().focus().setHorizontalRule().run())}
				>
					<Minus class="h-4 w-4" />
				</button>
			</div>

			<span class="divider"></span>

			<!-- Alignment & Link -->
			<div class="toolbar-group">
				{#each alignOptions as item (item.id)}
					{@const AlignIcon = item.icon}
					<button
						type="button"
						class:active={active('textAlign', { textAlign: item.id })}
						aria-label={item.label}
						title={item.label}
						onclick={() => run((e) => e.chain().focus().setTextAlign(item.id).run())}
					>
						<AlignIcon class="h-4 w-4" />
					</button>
				{/each}
				<button
					type="button"
					class:active={active('link')}
					aria-label="Tautan"
					title="Sisipkan Tautan"
					onclick={setLink}
				>
					<Link2 class="h-4 w-4" />
				</button>
			</div>
		</div>
	{/if}

	<div bind:this={element} class="editor-content"></div>
</div>

<style>
	.editor-shell {
		overflow: hidden;
		border: 1px solid #e5e7eb;
		border-radius: 1rem;
		background: white;
		color: #111827;
		transition: border-color 0.15s ease;
	}
	.toolbar {
		position: sticky;
		top: 0;
		z-index: 2;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.3rem;
		padding: 0.5rem 0.65rem;
		border-bottom: 1px solid #e5e7eb;
		background: #f9fafb;
	}
	.toolbar-group {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.2rem;
	}
	.toolbar button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: 2rem;
		min-height: 2rem;
		padding: 0.35rem;
		border: 0;
		border-radius: 0.5rem;
		background: transparent;
		color: #374151;
		cursor: pointer;
		transition:
			background-color 0.15s ease,
			color 0.15s ease;
	}
	.toolbar button:hover:not(:disabled) {
		background: #e5e7eb;
		color: #111827;
	}
	.toolbar button.active {
		background: #111827;
		color: white;
	}
	.toolbar button:disabled {
		opacity: 0.35;
		cursor: default;
	}
	.toolbar button:focus-visible {
		outline: 2px solid #dc2626;
		outline-offset: 1px;
	}
	.divider {
		width: 1px;
		height: 1.35rem;
		margin: 0 0.2rem;
		background: #d1d5db;
	}
	.editor-content {
		min-height: 260px;
		padding: 1rem;
	}
	:global(.rich-editor) {
		min-height: 260px;
		outline: none;
		line-height: 1.65;
	}
	:global(.rich-editor p.is-editor-empty:first-child::before) {
		float: left;
		height: 0;
		color: #9ca3af;
		content: attr(data-placeholder);
		pointer-events: none;
	}
	:global(.rich-editor h2) {
		margin: 1.15em 0 0.45em;
		font-size: 1.4rem;
		font-weight: 700;
		line-height: 1.3;
	}
	:global(.rich-editor h3) {
		margin: 1em 0 0.4em;
		font-size: 1.15rem;
		font-weight: 600;
		line-height: 1.35;
	}
	:global(.rich-editor p) {
		margin-bottom: 0.75rem;
	}
	:global(.rich-editor ul),
	:global(.rich-editor ol) {
		margin-bottom: 0.75rem;
		padding-left: 1.5rem;
	}
	:global(.rich-editor ul) {
		list-style: disc;
	}
	:global(.rich-editor ol) {
		list-style: decimal;
	}
	:global(.rich-editor blockquote) {
		margin: 0.85rem 0;
		padding-left: 1rem;
		border-left: 3px solid #dc2626;
		color: #4b5563;
		font-style: italic;
	}
	:global(.rich-editor code) {
		padding: 0.15rem 0.35rem;
		border-radius: 0.3rem;
		background: #f3f4f6;
		font-size: 0.875em;
		color: #dc2626;
	}
	:global(.rich-editor pre) {
		overflow-x: auto;
		margin: 0.85rem 0;
		padding: 0.85rem 1rem;
		border-radius: 0.6rem;
		background: #111827;
		color: #f9fafb;
	}
	:global(.rich-editor pre code) {
		padding: 0;
		background: transparent;
		color: inherit;
	}
	:global(.rich-editor a) {
		color: #dc2626;
		text-decoration: underline;
	}
	:global(.rich-editor mark) {
		padding: 0.1rem 0.25rem;
		border-radius: 0.2rem;
	}
	:global(.rich-editor hr) {
		margin: 1.5rem 0;
		border: 0;
		border-top: 1px solid #e5e7eb;
	}
	@media (max-width: 520px) {
		.toolbar {
			gap: 0.2rem;
		}
		.divider {
			display: none;
		}
		.toolbar button {
			min-width: 1.85rem;
			min-height: 1.85rem;
			padding: 0.25rem;
		}
		.editor-content {
			padding: 0.85rem;
		}
	}
</style>
