<!-- One reading-list entry: the citation (linked when a free or official copy exists), a note, an Amazon link, and its chapters. -->
<script lang="ts">
	import Cite from './Cite.svelte';
	import type { Reading } from '#lib/content/teaching/index.js';

	let { item, chapterHref, compact = false }: { item: Reading; chapterHref?: (n: number) => string | undefined; compact?: boolean } = $props();
</script>

<li class="item" class:compact>
	<p class="cite">
		{#if item.url}
			<a href={item.url} target="_blank" rel="external noopener"><Cite text={item.cite} /><span class="visually-hidden">{' '}(opens in a new tab)</span> <span aria-hidden="true">↗</span></a>
		{:else}
			<Cite text={item.cite} />
		{/if}
	</p>
	<p class="note">{item.note}</p>
	{#if item.buy}
		<p class="buy nd-meta">
			{#if item.url}<a href={item.url} target="_blank" rel="external noopener">Free online<span class="visually-hidden">{' '}(opens in a new tab)</span> <span aria-hidden="true">↗</span></a><span class="sep" aria-hidden="true">·</span>{/if}
			<a href={item.buy} target="_blank" rel="external sponsored noopener">Buy on Amazon<span class="visually-hidden">{' '}(opens in a new tab)</span> <span aria-hidden="true">↗</span></a>
			<span class="paid">(paid link)</span>
		</p>
	{/if}
	{#if !compact && item.chapters.length}
		<p class="chs nd-meta">
			<span class="visually-hidden">Chapters:</span>
			{#each item.chapters as n (n)}
				{@const href = chapterHref?.(n)}
				{#if href}<a {href} aria-label="Chapter {n}">ch {n}</a>{:else}<span>ch {n}</span>{/if}
			{/each}
		</p>
	{/if}
</li>

<style>
	.item { padding: var(--nd-space-3) 0; border-bottom: 1px solid var(--nd-line); list-style: none; }
	.cite { margin: 0; color: var(--nd-text); }
	.cite a { color: var(--nd-text); text-decoration: underline; text-decoration-color: var(--nd-line); text-underline-offset: 3px; }
	.cite a:hover { color: var(--nd-accent); text-decoration-color: currentColor; text-shadow: none; }
	.note { margin: var(--nd-space-1) 0 0; color: var(--nd-text-dim); font-size: var(--nd-text-sm); }
	.buy { display: flex; flex-wrap: wrap; align-items: baseline; gap: var(--nd-space-2); margin: var(--nd-space-1) 0 0; }
	.sep { color: var(--nd-text-mute); }
	.buy a { color: var(--nd-accent-2); text-decoration: none; padding: 2px 0; }
	.buy a:hover { text-decoration: underline; }
	.paid { color: var(--nd-text-mute); }
	.chs { display: flex; flex-wrap: wrap; gap: var(--nd-space-2); margin: var(--nd-space-2) 0 0; }
	.chs a { color: var(--nd-accent-2); text-decoration: none; padding: 2px 0; min-height: 24px; }
	.chs a:hover { text-decoration: underline; }
	.compact { padding: var(--nd-space-2) 0; }
	.compact .cite { font-size: var(--nd-text-sm); }
</style>
