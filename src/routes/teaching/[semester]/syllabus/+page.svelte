<!-- The semester syllabus: schedule, outcomes, and assessment on one page. Prints cleanly, so it doubles as the PDF. -->
<script lang="ts">
	import { Button, SectionHeader } from '@cyberpunk-apps/neondeck';
	import Seo from '#lib/components/Seo.svelte';
	import { site } from '#lib';

	let { data } = $props();
	const { semester, meta, assessment, weeks, docs } = $derived(data);
	const base = $derived(`${site.domain}/teaching/${semester.slug}`);
</script>

<Seo title="Syllabus · Semester {semester.n}" description="Semester {semester.n} syllabus: {meta.title} in {weeks.length} weeks. Schedule, learning outcomes, labs, capstone milestones, and assessment." />

<div class="content">
	<nav class="crumbs nd-meta noprint" aria-label="Breadcrumb"><a href="/teaching">/teaching</a> / <a href="/teaching/{semester.slug}">Semester {semester.n}</a> / <span>Syllabus</span></nav>
	<SectionHeader index="0{semester.n}" zh="教学大纲" title="Syllabus: Semester {semester.n}" meta="{weeks.length} weeks" />
	<p class="print-only">{base}/syllabus</p>
	<div class="actions noprint"><Button variant="outline" onclick={() => window.print()}>Print or save as PDF</Button></div>

	<section aria-labelledby="about">
		<h2 id="about">The course</h2>
		<p>Semester {semester.n} of a four-semester data science course. It teaches Volume {meta.volume} of the Field Guide, <cite>{meta.title}</cite>, in {weeks.length} weeks. The book is free to read online.</p>
		<p><strong>Each week:</strong> read the chapters and take each chapter's quiz before the session. The session covers the slides and a lab. Plan on 5 to 8 hours a week, including the session.</p>
		<p><strong>Prerequisites:</strong> basic Python (variables, loops, functions) and school algebra. Chapters 3 to 5 cover the maths the course needs.</p>
	</section>

	<section aria-labelledby="schedule">
		<h2 id="schedule">Schedule</h2>
		<!-- Focusable so keyboard users can scroll the table sideways on narrow screens (WCAG 2.1.1). -->
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<div class="table-wrap" tabindex="0" role="region" aria-labelledby="schedule">
			<table>
				<thead><tr><th scope="col">Week</th><th scope="col">Chapters</th><th scope="col">Lab</th><th scope="col">Capstone</th></tr></thead>
				<tbody>
					{#each weeks as w (w.week)}
						<tr>
							<td class="nd-mono">{w.week}</td>
							<td>{#each w.chapters as c, k (c.n)}{#if k}<br />{/if}{c.n}. {c.title}{/each}{#if w.note}<br /><em>{w.note}</em>{/if}</td>
							<td>{w.lab}</td>
							<td>{w.milestone}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<section aria-labelledby="assessment">
		<h2 id="assessment">Assessment</h2>
		<ul>
			<li><strong>Chapter quizzes:</strong> knowledge checks. Pass mark {assessment.quizPass}% on each. Unlimited retakes.</li>
			<li><strong>Exam:</strong> 40 questions across all chapters, after week 15. Pass mark {assessment.examPass}%.</li>
			<li><strong>Capstone project:</strong> the coursework. Four milestones, marked against a five-criterion rubric. To pass: {assessment.capstonePass.toLowerCase()}.</li>
			<li><strong>Labs:</strong> weekly practice. Not graded.</li>
		</ul>
		<p>To pass the semester, pass every quiz, the exam, and the capstone.</p>
	</section>

	<section aria-labelledby="outcomes">
		<h2 id="outcomes">Learning outcomes</h2>
		<p>By the end of each week, you'll be able to do the following.</p>
		{#each weeks as w (w.week)}
			{#if w.outcomes.length}
				<h3>Week {w.week}: {w.chapters.map((c) => c.title).join(', ')}</h3>
				<ul>{#each w.outcomes as o (o)}<li>{o}</li>{/each}</ul>
			{/if}
		{/each}
	</section>

	<section aria-labelledby="materials">
		<h2 id="materials">Materials</h2>
		<ul>
			<li>Weekly plan, with chapters, quizzes, notebooks, slides, and labs: <a href="/teaching/{semester.slug}">{base}</a></li>
			{#each docs as d (d.slug)}<li>{d.title}: <a href="/teaching/{semester.slug}/{d.slug}">{base}/{d.slug}</a></li>{/each}
			<li>Exam: <a href="/teaching/{semester.slug}/exam">{base}/exam</a></li>
			<li>Extended reading: <a href="/teaching/{semester.slug}/reading">{base}/reading</a></li>
		</ul>
	</section>
</div>

<style>
	.content { max-width: 60rem; margin: 0 auto; padding: var(--nd-space-12) var(--nd-gutter) 0; }
	.crumbs a { text-decoration: none; }
	.actions { margin: var(--nd-space-4) 0 var(--nd-space-8); }
	section { margin-top: var(--nd-space-10); }
	h2 { font-size: var(--nd-text-2xl); margin: 0 0 var(--nd-space-4); }
	h3 { font-size: var(--nd-text-lg); color: var(--nd-accent-2); margin: var(--nd-space-6) 0 var(--nd-space-2); }
	p, li { max-width: 70ch; color: var(--nd-text-dim); }
	strong { color: var(--nd-text); }
	ul { padding-left: 1.2em; }
	a { color: var(--nd-accent-2); overflow-wrap: anywhere; }
	.table-wrap { overflow-x: auto; }
	table { width: 100%; border-collapse: collapse; font-size: var(--nd-text-sm); }
	th { text-align: left; padding: var(--nd-space-2) var(--nd-space-3); border-bottom: 1px solid var(--nd-line-strong); color: var(--nd-text-mute); font-family: var(--nd-font-ui); font-size: var(--nd-text-xs); text-transform: uppercase; letter-spacing: var(--nd-tracking-label); }
	td { padding: var(--nd-space-2) var(--nd-space-3); border-bottom: 1px solid var(--nd-line); vertical-align: top; color: var(--nd-text-dim); }
	td em { color: var(--nd-accent); font-style: normal; }
	.print-only { display: none; }

	@media print {
		:global(header.topbar), :global(aside.rail), :global(footer.statusbar), :global(footer.site-footer), .noprint { display: none !important; }
		:global(html), :global(body), :global(main) { background: #fff !important; color: #000 !important; }
		.content { max-width: none; padding: 0; color: #000; }
		.content :global(*) { color: #000 !important; background: transparent !important; text-shadow: none !important; box-shadow: none !important; }
		.print-only { display: block; font-size: 10pt; }
		th, td { border-color: #999 !important; }
		h2 { break-after: avoid; }
		tr, h3, li { break-inside: avoid; }
		a { text-decoration: none; }
	}
</style>
