<!-- Renders one project or exhibition:
     a full-width title row (title aligned with column 2), then
     :::intro in the first column and :::images in the other three. -->
<script lang="ts">
	import type { Component } from 'svelte';

	let { title, Content }: { title: string; Content?: Component } = $props();
</script>

<svelte:head>
	<title>{title} · Caja Peters</title>
</svelte:head>

{#if Content}
	<article class="entry grid">
		<!-- spans the whole page; column 1 stays empty so the title lines up with the images -->
		<div class="title">
			<h1>{title}</h1>
		</div>

		<Content />
	</article>
{/if}

<style>
	.entry {
		align-items: start;
	}
	h1 {
		margin-bottom: 0;
	}

	@media (min-width: 900px) {
		/* rows have no gap: every :::images block is its own row, spaced with margin-bottom,
		   so the intro can span all of them without empty gaps adding up */
		.entry {
			row-gap: 0;
		}

		.title {
			grid-column: 1 / -1;
			display: grid;
			grid-template-columns: subgrid;
			margin-bottom: var(--gutter);
		}

		.title h1 {
			grid-column: 2 / -1;
		}

		/* spans the rows of all image blocks (up to 50), so it stays beside every one
		   of them and stays sticky while you scroll through them */
		.entry :global(.intro) {
			grid-column: 1;
			grid-row: 2 / span 50;
			position: sticky;
			top: var(--gutter);
		}

		/* line the top of the first line of text up with the top of the images:
		   no margin, and text-box trims the line-height space above the capitals */
		.entry :global(.intro > :first-child) {
			margin-top: 0;
			text-box: trim-start cap alphabetic;
		}

		.entry :global(.images) {
			grid-column: 2 / -1;
			margin-bottom: var(--gutter);
		}
	}
</style>
