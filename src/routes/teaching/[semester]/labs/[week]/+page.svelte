<!-- One week's lab: apply the chapter to a new dataset, with a clear deliverable. -->
<script lang="ts">
	import 'katex/dist/katex.min.css';
	import { SectionHeader, Tag } from '@cyberpunk-apps/neondeck';
	import Seo from '#lib/components/Seo.svelte';
	import Prose from '#lib/components/Prose.svelte';

	let { data } = $props();
	const { semester, lab, chapters, outcomes, milestone } = $derived(data);
	const pad = (n: number) => String(n).padStart(2, '0');
</script>

<Seo title="Week {lab.week} lab: {lab.title} · Semester {semester.n}" description="Semester {semester.n}, week {lab.week} lab. {lab.title}. Dataset: {lab.dataset}." />

<div class="content">
	<nav class="crumbs nd-meta" aria-label="Breadcrumb"><a href="/teaching">/teaching</a> / <a href="/teaching/{semester.slug}">Semester {semester.n}</a> / <span>Week {lab.week} lab</span></nav>
	<SectionHeader index="W{pad(lab.week)}" zh="实验" title="Lab: {lab.title}" meta="week {lab.week}" />

	<dl class="facts">
		<div><dt class="nd-label">Dataset</dt><dd>{lab.dataset}</dd></div>
		{#if lab.time}<div><dt class="nd-label">Time</dt><dd>{lab.time}</dd></div>{/if}
		<div>
			<dt class="nd-label">Chapters</dt>
			<dd>
				{#each chapters as c, k (c.n)}{#if k}<br />{/if}<a href={c.href}>Ch {c.n}: {c.title}</a>{/each}
			</dd>
		</div>
		<div>
			<dt class="nd-label">Before you start</dt>
			<dd class="links">
				{#if data.slides}<a href="/teaching/{semester.slug}/slides/{lab.week}">slides</a>{/if}
				{#each chapters as c (c.n)}
					{#if c.quiz}<a href={c.quiz}>ch {c.n} quiz</a>{/if}
					<a href={c.notebooks} target="_blank" rel="external noopener">ch {c.n} notebook<span class="visually-hidden">{' '}(opens in a new tab)</span> <span aria-hidden="true">↗</span></a>
				{/each}
			</dd>
		</div>
	</dl>

	{#if milestone}<p class="milestone"><Tag tone="accent">Capstone</Tag> Due this week: {milestone}.</p>{/if}

	{#if outcomes.length}
		<section class="outcomes" aria-labelledby="outcomes-h">
			<h2 id="outcomes-h" class="nd-label">This week you'll be able to</h2>
			<ul>{#each outcomes as o (o)}<li>{o}</li>{/each}</ul>
		</section>
	{/if}

	<Prose html={lab.html} />

	<nav class="pager" aria-label="Labs">
		{#if data.prev}<a href="/teaching/{semester.slug}/labs/{data.prev}"><span class="nd-label">Previous</span> Week {data.prev} lab</a>{:else}<span></span>{/if}
		{#if data.next}<a class="next" href="/teaching/{semester.slug}/labs/{data.next}"><span class="nd-label">Next</span> Week {data.next} lab</a>{/if}
	</nav>
</div>

<style>
	.content { max-width: var(--nd-content-max); margin: 0 auto; padding: var(--nd-space-12) var(--nd-gutter) 0; }
	.crumbs a { text-decoration: none; }
	.facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: var(--nd-space-5); margin: var(--nd-space-6) 0; max-width: 70rem; }
	.facts dt { margin-bottom: var(--nd-space-1); }
	.facts dd { margin: 0; color: var(--nd-text-dim); }
	.facts a { color: var(--nd-accent-2); text-decoration: none; padding: 2px 0; }
	.facts a:hover { text-decoration: underline; }
	.links { display: flex; flex-wrap: wrap; gap: var(--nd-space-3); }
	.milestone { display: flex; flex-wrap: wrap; align-items: center; gap: var(--nd-space-3); color: var(--nd-text); }
	.outcomes { max-width: 70ch; padding: var(--nd-space-4) var(--nd-space-5); border-left: 2px solid var(--nd-accent-2); background: var(--nd-surface-1); margin-bottom: var(--nd-space-8); }
	.outcomes h2 { margin: 0 0 var(--nd-space-2); }
	.outcomes ul { margin: 0; padding-left: 1.2em; }
	.outcomes li { margin: var(--nd-space-1) 0; color: var(--nd-text-dim); }
	.content :global(.prose a) { color: var(--nd-accent-2); }
	.content :global(.prose :not(pre) > code) { font-family: var(--nd-font-mono); font-size: 0.9em; color: var(--nd-gold); overflow-wrap: anywhere; }
	.content :global(.prose table) { display: block; overflow-x: auto; }
	.pager { display: grid; grid-template-columns: 1fr 1fr; gap: var(--nd-space-4); margin-top: var(--nd-space-12); max-width: 70ch; }
	.pager a { display: grid; gap: var(--nd-space-1); padding: var(--nd-space-4); border: 1px solid var(--nd-line-strong); color: var(--nd-text); text-decoration: none; }
	.pager a:hover { border-color: var(--nd-accent-2); }
	.pager .next { text-align: right; grid-column: 2; }
	@media (max-width: 560px) { .pager { grid-template-columns: 1fr; } .pager .next { grid-column: 1; } }
</style>
