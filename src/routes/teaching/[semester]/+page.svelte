<!-- One semester: the weekly plan. Chapters to read, a quiz per chapter, notebooks, and further reading per week. -->
<script lang="ts">
	import { Button, SectionHeader, Tag } from '@cyberpunk-apps/neondeck';
	import Seo from '#lib/components/Seo.svelte';
	import ReadingItem from '#lib/components/ReadingItem.svelte';
	import { about } from '#lib';

	let { data } = $props();
	const { semester, meta, weeks, docs } = $derived(data);
	const chapterCount = $derived(weeks.reduce((n, w) => n + w.chapters.length, 0));
	const k = (words: number) => `${Math.round(words / 100) / 10}k words`;
</script>

<Seo title="Semester {semester.n} · {meta.title}" description="Semester {semester.n} of a four-semester data science course: {meta.title} in {weeks.length} weeks. Chapters, quizzes, notebooks and further reading for each week." />

<div class="content">
	<nav class="crumbs nd-meta" aria-label="Breadcrumb"><a href="/teaching">/teaching</a> / <span>Semester {semester.n}</span></nav>
	<SectionHeader index="0{semester.n}" zh="学期" title="Semester {semester.n}: {meta.title}" meta="{weeks.length} weeks · {chapterCount} chapters" />
	<p class="lede">
		Volume {meta.volume} of the Field Guide, in {weeks.length} weeks. Each week: read the chapters and take the quiz, then work through the slides and the lab. The notebooks run the book's code. Further reading is optional.
	</p>
	{#if semester.assessment}
		<p class="assess nd-meta">Pass mark {semester.assessment.quizPass}% on each quiz and on the <a href="/teaching/{semester.slug}/exam">exam</a>. The <a href="/teaching/{semester.slug}/capstone">capstone project</a> is the coursework. <a href="/teaching/{semester.slug}/assessment">How assessment works</a>.</p>
	{/if}
	<div class="actions">
		{#if meta.readHref}<Button href={meta.readHref}>Read online</Button>{/if}
		{#if meta.pdfHref}<Button variant="outline" href={meta.pdfHref} target="_blank" rel="noopener">Download PDF</Button>{/if}
		{#if semester.hasReading}<Button variant="ghost" href="/teaching/{semester.slug}/reading">Extended reading</Button>{/if}
	</div>
	<nav class="docs nd-meta" aria-label="Course documents">
		{#if semester.assessment}<a href="/teaching/{semester.slug}/syllabus">Syllabus</a>{/if}
		{#each docs as d (d.slug)}<a href="/teaching/{semester.slug}/{d.slug}">{d.title}</a>{/each}
		{#if semester.assessment}<a href="/teaching/{semester.slug}/exam">Exam</a>{/if}
	</nav>

	<ol class="weeks">
		{#each weeks as w (w.week)}
			<li class="week">
				<p class="num nd-mono" aria-hidden="true">W{String(w.week).padStart(2, '0')}</p>
				<div class="main">
					<h2 class="visually-hidden">Week {w.week}</h2>
					{#if w.note || w.slides || w.lab || w.milestone}
						<p class="extra">
							{#if w.note}<Tag tone="accent">{w.note}</Tag>{/if}
							{#if w.milestone}<Tag tone="accent-2">Capstone due</Tag>{/if}
							{#if w.slides}<a class="slides" href="/teaching/{semester.slug}/slides/{w.week}">Slides<span class="visually-hidden"> for week {w.week}</span> →</a>{/if}
							{#if w.lab}<a class="slides" href="/teaching/{semester.slug}/labs/{w.week}">Lab<span class="visually-hidden"> for week {w.week}</span> →</a>{/if}
						</p>
					{/if}
					<ul class="chs">
						{#each w.items as c (c.n)}
							<li>
								<a class="title" href="/books/{meta.slug}/{c.slug}"><span class="cn nd-mono">Ch {c.n}</span> {c.title}</a>
								<span class="links nd-meta">
									{#if c.quiz}<a href="/books/{meta.slug}/quiz/{c.n}">quiz<span class="visually-hidden"> for chapter {c.n}</span></a>{/if}
									{#if c.exercises}<a href="/books/{meta.slug}/quiz/{c.n}#exercises">{c.exercises} exercises<span class="visually-hidden"> for chapter {c.n}</span></a>{/if}
									<a href={c.notebooks} target="_blank" rel="external noopener">notebooks<span class="visually-hidden"> for chapter {c.n} (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>
								</span>
							</li>
						{/each}
					</ul>
					{#if w.milestone}<p class="due nd-meta">Due: {w.milestone}.</p>{/if}
					{#if w.outcomes?.length}
						<details>
							<summary class="nd-meta">Outcomes · {w.outcomes.length}</summary>
							<ul class="outcomes">{#each w.outcomes as o (o)}<li>{o}</li>{/each}</ul>
						</details>
					{/if}
					{#if w.further.length}
						<details>
							<summary class="nd-meta">Further reading · {w.further.length}</summary>
							<ul class="further">
								{#each w.further as item (item.cite)}<ReadingItem {item} compact />{/each}
							</ul>
						</details>
					{/if}
				</div>
				<p class="words nd-meta">{k(w.words)}</p>
			</li>
		{/each}
	</ol>
	<p class="affiliate nd-meta">Some further reading links go to Amazon. {about.affiliate}</p>
</div>

<style>
	.content { max-width: var(--nd-content-max); margin: 0 auto; padding: var(--nd-space-12) var(--nd-gutter) 0; }
	.crumbs a { text-decoration: none; }
	.affiliate { margin: var(--nd-space-6) 0 0; color: var(--nd-text-mute); }
	.lede { max-width: 65ch; color: var(--nd-text-dim); }
	.actions { display: flex; flex-wrap: wrap; gap: var(--nd-space-3); margin: var(--nd-space-6) 0 var(--nd-space-10); }
	.weeks { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--nd-line); }
	.week { display: grid; grid-template-columns: 4rem 1fr auto; gap: var(--nd-space-5); align-items: baseline; padding: var(--nd-space-4) 0; border-bottom: 1px solid var(--nd-line); }
	.num { margin: 0; color: var(--nd-accent); font-size: var(--nd-text-lg); }
	.extra { display: flex; flex-wrap: wrap; gap: var(--nd-space-4); align-items: center; margin: 0 0 var(--nd-space-2); }
	.slides { font-family: var(--nd-font-mono); font-size: var(--nd-text-sm); letter-spacing: 0.06em; text-transform: uppercase; color: var(--nd-accent); text-decoration: none; padding: 2px 0; }
	.slides:hover { text-decoration: underline; }
	.chs { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--nd-space-2); }
	.chs li { display: flex; flex-wrap: wrap; gap: var(--nd-space-2) var(--nd-space-4); align-items: baseline; }
	.title { color: var(--nd-text); font-family: var(--nd-font-display); font-weight: 600; font-size: var(--nd-text-lg); text-decoration: none; }
	.title:hover { color: var(--nd-accent); text-shadow: none; }
	.cn { color: var(--nd-text-mute); font-size: var(--nd-text-sm); font-weight: 400; }
	.links { display: inline-flex; flex-wrap: wrap; gap: var(--nd-space-3); }
	.links a { color: var(--nd-accent-2); text-decoration: none; padding: 2px 0; min-height: 24px; }
	.links a:hover { text-decoration: underline; }
	details { margin-top: var(--nd-space-3); }
	summary { cursor: pointer; color: var(--nd-text-dim); padding: 2px 0; min-height: 24px; }
	summary:hover { color: var(--nd-accent-2); }
	.assess { margin: var(--nd-space-2) 0 0; color: var(--nd-text-dim); }
	.assess a, .docs a { color: var(--nd-accent-2); }
	.docs { display: flex; flex-wrap: wrap; gap: var(--nd-space-4); margin: calc(var(--nd-space-6) * -1) 0 var(--nd-space-10); }
	.docs a { text-decoration: none; padding: 2px 0; }
	.docs a:hover { text-decoration: underline; }
	.due { margin: var(--nd-space-2) 0 0; color: var(--nd-text-dim); }
	.outcomes { margin: var(--nd-space-2) 0 0; padding-left: 1.2em; max-width: 75ch; color: var(--nd-text-dim); }
	.outcomes li { margin: var(--nd-space-1) 0; }
	.further { margin: var(--nd-space-2) 0 0; padding: 0; max-width: 75ch; }
	.words { margin: 0; white-space: nowrap; }
	@media (max-width: 720px) {
		.week { grid-template-columns: 1fr; gap: var(--nd-space-2); }
		.num { display: flex; }
	}
</style>
