<script lang="ts">
	import '@fontsource/inter/400.css';
	import '#lib/styles/global.css';
	import favicon from '#lib/assets/favicon.svg';
	import favicon_png from '#lib/assets/favicon.png';
	import touch_icon from '#lib/assets/apple-touch-icon.png';
	import Header from '#lib/components/Header.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<!-- browser tab icon: SVG where supported, PNG otherwise; touch icon for phone home screens -->
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<link rel="icon" href={favicon_png} type="image/png" />
	<link rel="apple-touch-icon" href={touch_icon} />
</svelte:head>

<Header />

<main>
	{@render children()}
</main>
