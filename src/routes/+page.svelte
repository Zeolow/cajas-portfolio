<script lang="ts">
	import { resolve } from '$app/paths';
	import { list } from '#lib/content.ts';

	// Both lists come from the markdown files in src/content, sorted by `order`.
	const projects = list('projects');
	const exhibitions = list('exhibitions');
</script>

<svelte:head>
	<title>Caja Peters</title>
</svelte:head>
<section class="grid">
	
	<div>
		<p>My design practice revolves around the supply chain of materials—from resource extraction and growth to processing and designing production systems that align with ecological systems, leverage local resources and waste streams.</p>
		<p>Central is the development of tools for a new material culture, as a method to reorient design itself as a regenerative force. In order for it to serve as a framework to create genuinely resilient, equitable, environmtally attuned pathways.</p>
		<p>Feel free to reach out with any questions, comments and thoughts you would like to share. I'm happy to hear from you!</p>
		<p>Caja</p>
	</div>

	
	<div class="wide-only">
		<p>Teaching Assistant in the <a href="https://www.zhdk.ch/en/degree-programmes/design/masters-programme-in-design/ma-design-industrial-design" target="_blank" rel="noopener noreferrer">MA Industrial Design</a> together with <a href="https://www.wintdesignlab.de/projects" target="_blank" rel="noopener noreferrer">WINT Design Lab</a><br>
			 Zurich University of Arts, CH</p>
		<p>Exhibition Organisation and Curation <a href="https://materialarchiv.ch/de/ma:event_63878323-9c52-4069-996e-eb05b114c38a?type=all" target="_blank" rel="noopener noreferrer">What is Material?</a>, and Archiving Work <br>
			Material-Archiv, ZHdK, CH </p>
		<p>MA Major Industrial Design, Minor in Experimental Interaction & <a href="https://material.zhdk.ch" Co-Creation target="_blank" rel="noopener noreferrer">Biological Co-Creation</a><br>
			Zurich University of Arts, CH </p>
		<p>Digital Communication & Website <br>
			Kaufhaus Peters GmbH, DE </p>
		<p>Intern and Employee in Product Design, Development, and Brand Building <br>
			act‘ble GmbH, DE</p>
	</div>
	<div class="wide-only">
		{#each projects as entry (entry.slug)}
			<p><a href={resolve('/projects/[slug]', { slug: entry.slug })}>{entry.title}</a></p>
		{/each}
	</div>
	<div class="wide-only">
		{#each exhibitions as entry (entry.slug)}
			<p><a href={resolve('/exhibitions/[slug]', { slug: entry.slug })}>{entry.title}</a></p>
		{/each}
	</div>
	
</section>


<style>
	.small-only {
		display: none;
	}
	@media (max-width: 899px) {
		.wide-only {
			display: none;
		}

		.small-only {
			display: block;
		}
	}
</style>
