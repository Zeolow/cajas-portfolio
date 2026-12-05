<!-- Everything inside :::images: one plain block in columns 2–4, divide it up in EntryPage.svelte. -->
<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children?: Snippet } = $props();
</script>

<div class="images">
	{@render children?.()}
</div>
