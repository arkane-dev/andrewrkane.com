<!-- Teaching: the four-semester course built on the Field Guide. One card per semester. -->
<script lang="ts">
	import { NeonSign, SectionHeader, Tag } from '@cyberpunk-apps/neondeck';
	import Seo from '#lib/components/Seo.svelte';
	import { books } from '#lib';
	import { course, semesters } from '#lib/content/teaching/index.js';

	const rows = semesters.map((s) => ({ ...s, book: books.find((b) => b.slug === s.book)! }));
	const totalWeeks = semesters.length * 15;
</script>

<Seo title="Teaching" description={course.description} />

<div class="content">
	<SectionHeader index="01" zh="教学" title="Teaching" meta="{semesters.length} semesters · {totalWeeks} weeks" />
	<div class="intro">
		{#each course.intro as p, i (i)}<p>{p}</p>{/each}
	</div>

	<section class="overview" aria-labelledby="about-course">
		<h2 id="about-course" class="visually-hidden">About the course</h2>
		<dl>
			{#each course.overview as o (o.title)}<div><dt class="nd-label">{o.title}</dt><dd>{o.text}</dd></div>{/each}
		</dl>
	</section>

	<ol class="sems">
		{#each rows as s (s.slug)}
			<li class="sem" class:planned={s.status !== 'live'}>
				<NeonSign text={s.book.zh ?? ''} label={s.book.title} caption="SEM {s.n}" tone={s.book.tone} size="1.8rem" />
				<div class="body">
					<p class="nd-label">Semester {s.n} · Volume {s.book.volume} · 15 weeks</p>
					<h2>
						{#if s.status === 'live'}<a href="/teaching/{s.slug}">{s.book.title}</a>{:else}{s.book.title}{/if}
					</h2>
					<p class="sum">{s.book.summary}</p>
					{#if course.after[s.n]}<p class="after"><span class="nd-label">You'll be able to</span> {course.after[s.n]}</p>{/if}
					<div class="links">
						{#if s.status === 'live'}
							<Tag tone="success" dot>live</Tag>
							<a href="/teaching/{s.slug}">Weekly plan →</a>
							{#if s.assessment}<a href="/teaching/{s.slug}/syllabus">Syllabus →</a>{/if}
							{#if s.reading}<a href="/teaching/{s.slug}/reading">Extended reading →</a>{/if}
						{:else}
							<Tag tone="muted">planned</Tag>
							<span class="nd-meta">The weekly plan follows the book.</span>
						{/if}
					</div>
				</div>
			</li>
		{/each}
	</ol>
</div>

<style>
	.content { max-width: var(--nd-content-max); margin: 0 auto; padding: var(--nd-space-12) var(--nd-gutter) 0; }
	.intro { max-width: 65ch; color: var(--nd-text-dim); }
	.overview dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); gap: var(--nd-space-5) var(--nd-space-8); margin: var(--nd-space-8) 0 0; max-width: 80rem; }
	.overview dt { margin-bottom: var(--nd-space-1); }
	.overview dd { margin: 0; color: var(--nd-text-dim); font-size: var(--nd-text-sm); }
	.after { margin: 0 0 var(--nd-space-4); color: var(--nd-text); font-size: var(--nd-text-sm); }
	.after .nd-label { display: block; margin-bottom: var(--nd-space-1); }
	.sems { list-style: none; margin: var(--nd-space-10) 0 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--nd-space-8); }
	.sem { display: flex; gap: var(--nd-space-5); align-items: flex-start; padding-top: var(--nd-space-5); border-top: 1px solid var(--nd-line); }
	.planned :global(.nd-sign) { opacity: 0.6; }
	.body { min-width: 0; }
	h2 { margin: var(--nd-space-1) 0 var(--nd-space-2); font-size: var(--nd-text-2xl); }
	h2 a { color: var(--nd-text); text-decoration: none; }
	h2 a:hover { color: var(--nd-accent); text-shadow: none; }
	.sum { margin: 0 0 var(--nd-space-4); color: var(--nd-text-dim); font-size: var(--nd-text-sm); }
	.links { display: flex; flex-wrap: wrap; gap: var(--nd-space-4); align-items: center; }
	.links a { color: var(--nd-accent-2); text-decoration: none; font-size: var(--nd-text-sm); padding: 2px 0; }
	.links a:hover { text-decoration: underline; }
	@media (max-width: 900px) {
		.sems { grid-template-columns: 1fr; }
	}
	@media (max-width: 480px) {
		.sem { flex-direction: column; }
	}
</style>
