<!-- The end-of-semester exam: a separate question set from the chapter quizzes, with no feedback until the end. -->
<script lang="ts">
	import 'katex/dist/katex.min.css';
	import { Panel, SectionHeader } from '@cyberpunk-apps/neondeck';
	import Seo from '#lib/components/Seo.svelte';
	import Exam from '#lib/components/Exam.svelte';

	let { data } = $props();
	const { semester, exam } = $derived(data);
</script>

<Seo title="{exam.title} · Semester {semester.n}" description="{exam.questions.length} questions across Volume 1. {exam.blurb} Pass mark {exam.passMark}%." />

<div class="content">
	<nav class="crumbs nd-meta" aria-label="Breadcrumb"><a href="/teaching">/teaching</a> / <a href="/teaching/{semester.slug}">Semester {semester.n}</a> / <span>Exam</span></nav>
	<SectionHeader index="0{semester.n}" zh="考试" title={exam.title} meta="{exam.questions.length} questions · pass {exam.passMark}%" />
	<p class="lede">{exam.blurb} Take it after week 15, once every chapter quiz is at {exam.passMark}% or more. See <a href="/teaching/{semester.slug}/assessment">how Semester {semester.n} is assessed</a>.</p>

	<Panel index="EX" title="Exam" accent="cyan" cut="md">
		<Exam storageKey="exam:{semester.slug}" questions={exam.questions} ideas={exam.ideas} minutes={exam.minutes} passMark={exam.passMark} />
	</Panel>

	<p class="note nd-meta">The exam runs in your browser, so its answers are in the page. That's fine for self-study. For a formal assessment, sit it in a supervised room.</p>
</div>

<style>
	.content { max-width: 60rem; margin: 0 auto; padding: var(--nd-space-10) var(--nd-gutter) 0; display: grid; gap: var(--nd-space-8); }
	.crumbs a { text-decoration: none; }
	.lede { max-width: 65ch; color: var(--nd-text-dim); margin: 0; }
	.lede a { color: var(--nd-accent-2); }
	.note { color: var(--nd-text-mute); }
</style>
