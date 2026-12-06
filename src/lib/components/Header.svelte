<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { list } from '#lib/content.ts';

	// resolve() prefixes the base path, so links keep working on GitHub Pages.
	const links = [
		{ route: '/', label: 'Caja Peters' },
		{ route: '/cv', label: 'CV Public' },
		{ route: '/projects', label: 'Projects', collection: 'projects' },
		{ route: '/exhibitions', label: 'Exhibitions', collection: 'exhibitions' }
	] as const;

	const entries = { projects: list('projects'), exhibitions: list('exhibitions') };

	const in_section = (route: string) =>
		route === '/' ? page.route.id === '/' : !!page.route.id?.startsWith(route);
</script>

<header>
	<nav class="grid">
		{#each links as link (link.route)}
			<div>
				<a href={resolve(link.route)} aria-current={in_section(link.route) ? 'page' : undefined}>
					<h1>{link.label}</h1>
				</a>

				<!-- the list of entries shows only while you're in that section -->
				{#if 'collection' in link && in_section(link.route)}
					<ul>
						{#each entries[link.collection] as entry (entry.slug)}
							<li>
								<a
									href={resolve(`${link.route}/[slug]`, { slug: entry.slug })}
									aria-current={page.data.slug === entry.slug ? 'page' : undefined}
								>
									{entry.title}
								</a>
							</li>
						{/each}
					</ul>
				{/if}
			</div>
		{/each}
	</nav>
</header>

<style>
	a {
		color: inherit;
		text-decoration: none;
		color: #aaa
	}

	a[aria-current='page'] {
		color: black;
	}

	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	header {
		margin-bottom: 6rem;
	}

	@media (max-width: 899px) {
		h1 {
			margin-block: 0;
		}
	}
</style>
