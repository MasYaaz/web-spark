<script lang="ts">
	interface Props {
		categories: string[];
		selected?: string;
		variant?: 'light' | 'dark';
		onSelect?: (category: string) => void;
	}

	let { categories, selected = $bindable('Semua'), variant = 'light', onSelect }: Props = $props();

	function handleSelect(category: string) {
		selected = category;
		onSelect?.(category);
	}
</script>

<div
	class="-mx-4 no-scrollbar flex items-center gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:gap-2.5 sm:px-0"
>
	{#each categories as category (category)}
		{@const isSelected = selected === category}
		<button
			type="button"
			onclick={() => handleSelect(category)}
			class="shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:px-5 sm:py-2 sm:text-sm {isSelected
				? 'bg-red-600 text-white shadow-xs'
				: variant === 'dark'
					? 'border border-black-800 bg-black-900 text-gray-200 hover:border-black-600 hover:text-white'
					: 'border border-gray-200 bg-white text-black-800 hover:border-black-950'}"
		>
			{category}
		</button>
	{/each}
</div>

<style>
	.no-scrollbar {
		-ms-overflow-style: none;
		scrollbar-width: none;
	}

	.no-scrollbar::-webkit-scrollbar {
		display: none;
	}
</style>
