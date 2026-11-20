<!-- A course document: setup, capstone, datasets, the instructor guide. Markdown, rendered at build time. -->
<script lang="ts">
	import 'katex/dist/katex.min.css';
	import { SectionHeader } from '@cyberpunk-apps/neondeck';
	import Seo from '#lib/components/Seo.svelte';
	import Prose from '#lib/components/Prose.svelte';

	let { data } = $props();
	const { semester, doc, docs } = $derived(data);
</script>

<Seo title="{doc.title} · Semester {semester.n}" description={doc.description} />

<div class="content">
	<nav class="crumbs nd-meta" aria-label="Breadcrumb"><a href="/teaching">/teaching</a> / <a href="/teaching/{semester.slug}">Semester {semester.n}</a> / <span>{doc.title}</span></nav>
	<SectionHeader index="0{semester.n}" zh={doc.zh} title={doc.title} />
	{#if doc.description}<p class="lede">{doc.description}</p>{/if}
	<Prose html={doc.html} />
	<nav class="more nd-meta" aria-label="Course documents">
		<span>Semester {semester.n}:</span>
		<a href="/teaching/{semester.slug}">Weekly plan</a>
		<a href="/teaching/{semester.slug}/syllabus">Syllabus</a>
		{#each docs.filter((d) => d.slug !== doc.slug) as d (d.slug)}<a href="/teaching/{semester.slug}/{d.slug}">{d.title}</a>{/each}
	</nav>
</div>

<style>
	.content { max-width: var(--nd-content-max); margin: 0 auto; padding: var(--nd-space-12) var(--nd-gutter) 0; }
	.crumbs a { text-decoration: none; }
	.lede { max-width: 65ch; color: var(--nd-text-dim); font-size: var(--nd-text-lg); }
	.content :global(.prose a) { color: var(--nd-accent-2); }
	.content :global(.prose :not(pre) > code) { font-family: var(--nd-font-mono); font-size: 0.9em; color: var(--nd-gold); overflow-wrap: anywhere; }
	.content :global(.prose h2), .content :global(.prose h3) { scroll-margin-top: calc(var(--nd-topbar-h) + var(--nd-space-4)); }
	.content :global(.prose table) { display: block; overflow-x: auto; }
	.more { display: flex; flex-wrap: wrap; gap: var(--nd-space-4); margin-top: var(--nd-space-12); padding-top: var(--nd-space-4); border-top: 1px solid var(--nd-line); }
	.more a { color: var(--nd-accent-2); text-decoration: none; padding: 2px 0; }
	.more a:hover { text-decoration: underline; }
</style>
