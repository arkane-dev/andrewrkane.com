<!-- A semester's extended reading: core texts, deep dives, and general reading. -->
<script lang="ts">
	import { SectionHeader } from '@cyberpunk-apps/neondeck';
	import Seo from '#lib/components/Seo.svelte';
	import ReadingItem from '#lib/components/ReadingItem.svelte';
	import { about } from '#lib';

	let { data } = $props();
	const { semester, meta, sections, chapterSlugs } = $derived(data);
	const count = (s: (typeof sections)[number]) => s.groups.reduce((n, g) => n + g.items.length, 0);
	const total = $derived(sections.reduce((n, s) => n + count(s), 0));
	const chapterHref = (n: number) => (chapterSlugs[n] ? `/books/${meta.slug}/${chapterSlugs[n]}` : undefined);
</script>

<Seo title="Extended reading · Semester {semester.n}" description="Extended reading for {meta.title}: core texts, deep dives, and general reading, {total} entries, each tied to the chapters it supports." />

<div class="content">
	<nav class="crumbs nd-meta" aria-label="Breadcrumb"><a href="/teaching">/teaching</a> / <a href="/teaching/{semester.slug}">Semester {semester.n}</a> / <span>Extended reading</span></nav>
	<SectionHeader index="0{semester.n}" zh="书单" title="Extended reading" meta="{total} entries" />
	<p class="lede">
		Further reading for {meta.title}. Core texts expand on the book. Deep dives go far into one area. General reading widens the view. Each entry links to the chapters it supports.
	</p>
	<p class="affiliate nd-meta">Amazon links are paid links. {about.affiliate}</p>
	<nav class="jump nd-meta" aria-label="Sections">
		{#each sections as s (s.id)}<a href="#{s.id}">{s.title} · {count(s)}</a>{/each}
	</nav>

	{#each sections as s, i (s.id)}
		<section id={s.id}>
			<SectionHeader index={String(i + 2).padStart(2, '0')} zh={s.zh} title={s.title} meta="{count(s)} entries" />
			<p class="intro">{s.intro}</p>
			{#each s.groups as g (g.title)}
				{#if g.title}<h3>{g.title}</h3>{/if}
				<ul class="list">
					{#each g.items as item (item.cite)}<ReadingItem {item} {chapterHref} />{/each}
				</ul>
			{/each}
		</section>
	{/each}
</div>

<style>
	.content { max-width: var(--nd-content-max); margin: 0 auto; padding: var(--nd-space-12) var(--nd-gutter) 0; }
	.crumbs a { text-decoration: none; }
	.lede { max-width: 65ch; color: var(--nd-text-dim); }
	.affiliate { margin: var(--nd-space-2) 0 0; color: var(--nd-text-mute); }
	.jump { display: flex; flex-wrap: wrap; gap: var(--nd-space-5); margin: var(--nd-space-4) 0 var(--nd-space-4); }
	.jump a { color: var(--nd-accent-2); text-decoration: none; padding: 2px 0; }
	.jump a:hover { text-decoration: underline; }
	section { margin-top: var(--nd-space-12); scroll-margin-top: var(--nd-space-12); }
	.intro { max-width: 65ch; color: var(--nd-text-dim); }
	h3 { margin: var(--nd-space-8) 0 var(--nd-space-2); font-size: var(--nd-text-lg); color: var(--nd-accent); }
	.list { margin: 0; padding: 0; max-width: 80ch; border-top: 1px solid var(--nd-line); }
</style>
