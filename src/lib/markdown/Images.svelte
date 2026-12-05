<!-- A block of images in columns 2–4. Choose the layout in markdown:
       :::images             one image per row, full width (the default)
       :::images(layout=2)   two side by side
       :::images(layout=3)   three side by side
     An entry can have several :::images blocks, each with its own layout. -->
<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children, layout = 'full' }: { children?: Snippet; layout?: string } = $props();
</script>

<div class="images layout-{layout}">
	{@render children?.()}
</div>

<style>
	.images {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--gutter);
	}

	/* side by side only on wide screens; on phones every layout is one per row */
	@media (min-width: 900px) {
		.layout-2 {
			grid-template-columns: repeat(2, 1fr);
		}

		.layout-3 {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	.images :global(img) {
		width: 100%;
		height: auto;
	}
</style>
