<!--
	A week's slide deck. One slide at a time on a 16:9 stage that scales with its width.
	Keys: → ↓ Space PageDown next · ← ↑ Shift+Space PageUp back · Home/End · F fullscreen · N notes.
	Buttons and swipe do the same. The URL hash (#3) holds the slide, so any slide can be linked.
	Printing gives one 16:9 page per slide (save as PDF to present offline). "Print handout" gives
	A4 pages in black on white, one slide per page with its speaker notes underneath.
-->
<script lang="ts">
	import 'katex/dist/katex.min.css';
	import { onMount, tick } from 'svelte';
	import { NeonSign } from '@cyberpunk-apps/neondeck';
	import Seo from '#lib/components/Seo.svelte';

	let { data } = $props();
	const { semester, meta, week, deck, chapters, prevWeek, nextWeek } = $derived(data);

	// Slide 0 is the title slide and the last is the wrap-up. The deck's own slides sit between.
	const total = $derived(deck.slides.length + 2);
	let i = $state(0);
	let notes = $state(false);
	let full = $state(false);
	let handout = $state(false);
	let root: HTMLElement;
	let stage: HTMLElement;

	const label = $derived(i === 0 ? deck.title : i === total - 1 ? 'This week' : deck.slides[i - 1].title);
	const go = (n: number) => {
		i = Math.max(0, Math.min(total - 1, n));
		history.replaceState(history.state, '', i ? `#${i + 1}` : location.pathname);
	};

	function onKey(e: KeyboardEvent) {
		if (e.ctrlKey || e.metaKey || e.altKey) return;
		const t = e.target as HTMLElement;
		if (t.closest('input, textarea, select, [contenteditable]')) return;
		// Space or Enter on a focused button or link does its own thing.
		if ((e.key === ' ' || e.key === 'Enter') && t.closest('button, a, summary')) return;
		// In the focused notes panel, vertical keys scroll the notes. Left and right still change slide.
		if (t.closest('.notes') && ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', ' '].includes(e.key)) return;
		const next = ['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey);
		const back = ['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key) || (e.key === ' ' && e.shiftKey);
		if (next) go(i + 1);
		else if (back) go(i - 1);
		else if (e.key === 'Home') go(0);
		else if (e.key === 'End') go(total - 1);
		else if (e.key === 'f' || e.key === 'F') toggleFull();
		else if (e.key === 'n' || e.key === 'N') notes = !notes;
		else return;
		e.preventDefault();
	}

	function toggleFull() {
		if (document.fullscreenElement) document.exitFullscreen();
		else root.requestFullscreen?.().catch(() => {});
	}

	// The browser's print dialog prints every slide. A handout adds the notes and drops the dark background.
	async function printDeck(withNotes: boolean) {
		handout = withNotes;
		await tick();
		window.print();
	}

	// Swipe left or right on touch screens.
	let x0: number | null = null;
	const down = (e: PointerEvent) => (x0 = e.pointerType === 'touch' ? e.clientX : null);
	const up = (e: PointerEvent) => {
		if (x0 === null) return;
		const dx = e.clientX - x0;
		if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1);
		x0 = null;
	};

	onMount(() => {
		const fromHash = () => {
			const n = Number(location.hash.slice(1));
			if (n >= 1 && n <= total) i = n - 1;
		};
		fromHash();
		const fs = () => (full = !!document.fullscreenElement);
		const after = () => (handout = false);
		window.addEventListener('hashchange', fromHash);
		window.addEventListener('afterprint', after);
		document.addEventListener('fullscreenchange', fs);
		stage.addEventListener('pointerdown', down);
		stage.addEventListener('pointerup', up);
		return () => {
			window.removeEventListener('hashchange', fromHash);
			window.removeEventListener('afterprint', after);
			document.removeEventListener('fullscreenchange', fs);
			stage.removeEventListener('pointerdown', down);
			stage.removeEventListener('pointerup', up);
		};
	});

	const current = $derived(i > 0 && i < total - 1 ? deck.slides[i - 1] : null);
	const pad = (n: number) => String(n).padStart(2, '0');
</script>

<svelte:window onkeydown={onKey} />

<Seo title="Week {week.n} slides · Semester {semester.n}" description="Slides for week {week.n} of Semester {semester.n}: {deck.title}." />

<div class="content">
	<nav class="crumbs nd-meta" aria-label="Breadcrumb">
		<a href="/teaching">/teaching</a> / <a href="/teaching/{semester.slug}">Semester {semester.n}</a> / <span>Week {week.n} slides</span>
	</nav>

	<div class="deck" class:full class:handout bind:this={root} role="region" aria-roledescription="slide deck" aria-label="Week {week.n}: {deck.title}">
		<div class="stage" bind:this={stage}>
			<!-- Title slide -->
			<div class="sheet"><section class="slide title-slide" hidden={i !== 0} aria-roledescription="slide" aria-label="1 of {total}: {deck.title}">
				<div class="sign"><NeonSign text={meta.zh ?? ''} label={meta.title} caption="VOL {meta.volume}" tone={meta.tone} size="2.6em" /></div>
				<div>
					<p class="kicker nd-mono">Semester {semester.n} · Week {pad(week.n)}</p>
					<h1>{deck.title}</h1>
					<ul class="chs">
						{#each chapters as c (c.n)}<li><span class="nd-mono">Ch {c.n}</span> {c.title}</li>{/each}
					</ul>
					{#if week.note}<p class="note-tag nd-mono">+ {week.note}</p>{/if}
				</div>
			</section></div>

			<!-- The deck's slides. Notes sit beside each slide for the printed handout only. -->
			{#each deck.slides as s, k (k)}
				<div class="sheet">
					<section class="slide" class:section={s.kind === 'section'} hidden={i !== k + 1} aria-roledescription="slide" aria-label="{k + 2} of {total}: {s.title}">
						<div class="body">{@html s.html}</div>
					</section>
					{#if s.notes}<div class="pnotes" aria-hidden="true"><p class="nd-label">Notes · slide {k + 2}</p>{@html s.notes}</div>{/if}
				</div>
			{/each}

			<!-- Wrap-up slide -->
			<div class="sheet"><section class="slide" hidden={i !== total - 1} aria-roledescription="slide" aria-label="{total} of {total}: This week">
				<div class="body">
					<h2>This week</h2>
					<ol class="todo">
						{#each chapters as c (c.n)}
							<li>Read <a href={c.href}>Chapter {c.n}: {c.title}</a>.</li>
						{/each}
						{#each chapters as c (c.n)}
							{#if c.quiz}<li>Take the <a href={c.quiz}>Chapter {c.n} quiz</a>.</li>{/if}
						{/each}
						<li>Run the notebooks: {#each chapters as c, j (c.n)}{#if j}, {/if}<a href={c.notebooks} target="_blank" rel="external noopener">Chapter {c.n}<span class="visually-hidden">{' '}(opens in a new tab)</span></a>{/each}.</li>
						<li>Optional: the <a href="/teaching/{semester.slug}">further reading</a> for week {week.n}.</li>
					</ol>
				</div>
			</section></div>
		</div>

		<div class="progress" aria-hidden="true"><span style:width="{((i + 1) / total) * 100}%"></span></div>

		<div class="controls">
			<button onclick={() => go(i - 1)} disabled={i === 0} aria-label="Previous slide">← Prev</button>
			<span class="count nd-mono">{i + 1} / {total}</span>
			<button onclick={() => go(i + 1)} disabled={i === total - 1} aria-label="Next slide">Next →</button>
			<span class="spacer"></span>
			<button onclick={() => (notes = !notes)} aria-pressed={notes}>Notes</button>
			<button onclick={toggleFull} aria-pressed={full}>{full ? 'Exit full screen' : 'Full screen'}</button>
			<button onclick={() => printDeck(false)}>Save as PDF</button>
			<button onclick={() => printDeck(true)}>Print handout</button>
		</div>

		{#if notes}
			<!-- Focusable: long notes scroll, and keyboard users need to reach them (WCAG 2.1.1). -->
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<aside class="notes" aria-label="Speaker notes" tabindex="0">
				<p class="nd-label">Speaker notes</p>
				{#if current?.notes}<div>{@html current.notes}</div>{:else}<p class="nd-meta">No notes for this slide.</p>{/if}
			</aside>
		{/if}
		<p class="visually-hidden" aria-live="polite">Slide {i + 1} of {total}: {label}</p>
	</div>

	<p class="help nd-meta">Keys: → or Space next · ← back · Home/End · F full screen · N notes. Swipe on touch screens. "Save as PDF" opens the print dialog with one slide per page: choose "Save as PDF" as the printer. "Print handout" adds the speaker notes, in black on white.</p>

	<nav class="weeks nd-meta" aria-label="Other weeks">
		{#if prevWeek}<a href="/teaching/{semester.slug}/slides/{prevWeek}">← Week {prevWeek} slides</a>{/if}
		<a href="/teaching/{semester.slug}">Weekly plan</a>
		{#if nextWeek}<a href="/teaching/{semester.slug}/slides/{nextWeek}">Week {nextWeek} slides →</a>{/if}
	</nav>
</div>

<style>
	.content { max-width: var(--nd-content-max); margin: 0 auto; padding: var(--nd-space-12) var(--nd-gutter) 0; }
	.crumbs { margin-bottom: var(--nd-space-4); }
	.crumbs a { text-decoration: none; }

	.deck { background: var(--nd-bg); }
	.stage {
		container-type: inline-size;
		position: relative;
		aspect-ratio: 16 / 9;
		width: 100%;
		border: 1px solid var(--nd-line);
		background:
			linear-gradient(135deg, color-mix(in srgb, var(--nd-accent) 6%, transparent), transparent 40%),
			var(--nd-surface-1);
		overflow: hidden;
		touch-action: pan-y;
	}
	.slide { position: absolute; inset: 0; padding: 5cqi 6cqi; overflow: auto; font-size: 2.1cqi; line-height: 1.45; color: var(--nd-text); }
	.slide[hidden] { display: none; }

	/* Slide content comes from Markdown. */
	.body :global(h1) { margin: 0; font-size: 5.4cqi; color: var(--nd-accent); line-height: 1.1; }
	.body :global(h2) { margin: 0 0 3cqi; font-size: 3.6cqi; line-height: 1.15; color: var(--nd-text); }
	.body :global(h2)::before { content: '// '; color: var(--nd-accent); font-family: var(--nd-font-mono); }
	.body :global(p) { margin: 0 0 1.6cqi; }
	.body :global(ul), .body :global(ol) { margin: 0 0 1.6cqi; padding-left: 1.4em; }
	.body :global(li) { margin: 0 0 1.1cqi; }
	.body :global(li::marker) { color: var(--nd-accent); }
	.body :global(strong) { color: var(--nd-accent-2); }
	.body :global(a) { color: var(--nd-accent-2); }
	.body :global(code) { font-family: var(--nd-font-mono); font-size: 0.9em; }
	.body :global(pre) { margin: 0 0 1.6cqi; padding: 1.4cqi 1.8cqi; font-size: 1.6cqi; overflow: auto; border: 1px solid var(--nd-line); }
	.body :global(table) { border-collapse: collapse; font-size: 1.8cqi; margin: 0 0 1.6cqi; }
	.body :global(th), .body :global(td) { padding: 0.6cqi 1.4cqi; border-bottom: 1px solid var(--nd-line); text-align: left; vertical-align: top; }
	.body :global(th) { color: var(--nd-accent); font-family: var(--nd-font-mono); font-weight: 400; text-transform: uppercase; letter-spacing: 0.06em; font-size: 0.85em; }
	/* Headers are upper-cased: keep maths as written, or α becomes a capital alpha that reads as A. */
	.body :global(th .katex) { text-transform: none; letter-spacing: normal; }
	.body :global(blockquote) { margin: 0 0 1.6cqi; padding-left: 2cqi; border-left: 3px solid var(--nd-accent); color: var(--nd-text-dim); }
	/* Padding keeps tall fractions inside the box: overflow-y is hidden, so KaTeX's glyphs would clip without it. */
	.body :global(.katex-display) { margin: 2cqi 0 1.6cqi; padding: 0.35em 0; overflow-x: auto; overflow-y: hidden; }
	/* Embedded video: 16:9, sized to leave room for the title and one line. In print it is hidden: the slide's link stays. */
	.body :global(.video) { width: min(100%, 46cqi); aspect-ratio: 16 / 9; margin: 0 auto 1.6cqi; border: 1px solid var(--nd-line); }
	.body :global(.video iframe) { display: block; width: 100%; height: 100%; border: 0; }
	/* Book figures are dark-on-white charts: show them on a white card, sized to leave room for the title and one line. */
	.body :global(img) { display: block; max-width: 100%; max-height: 26cqi; width: auto; height: auto; margin: 0 auto 1.6cqi; padding: 1cqi; background: #fff; border: 1px solid var(--nd-line); }

	/* Small diagrams stacked down the right of a slide, beside the text. */
	.body :global(.targets) { float: right; display: flex; flex-direction: column; gap: 1.4cqi; width: 12cqi; margin: -1cqi 0 0 3cqi; }
	.body :global(.targets figure) { margin: 0; text-align: center; }
	.body :global(.targets svg) { display: block; width: 9cqi; height: 9cqi; margin: 0 auto 0.5cqi; }
	.body :global(.targets figcaption) { font-size: 1.3cqi; line-height: 1.2; color: var(--nd-text-dim); }
	.body :global(.targets .ring) { fill: none; stroke: var(--nd-line-strong, var(--nd-line)); stroke-width: 1.5; }
	.body :global(.targets .bull) { fill: color-mix(in srgb, var(--nd-accent) 35%, transparent); stroke: var(--nd-accent); stroke-width: 1.5; }
	.body :global(.targets .dot) { fill: var(--nd-accent-2); stroke: var(--nd-surface-1); stroke-width: 1; }

	/* Photo pair with verdict labels, stacked down the right of a slide. */
	.body :global(.cube) { float: right; width: 16cqi; margin: 0 2cqi 1cqi 4cqi; text-align: center; }
	.body :global(.cube img) { display: block; width: 13cqi; height: auto; max-height: none; padding: 0; border: 0; background: none; margin: 0 auto 0.8cqi; filter: drop-shadow(0.3cqi 0.5cqi 0.8cqi rgb(0 0 0 / 0.55)); }
	.body :global(.cube figcaption) { font-size: 1.3cqi; line-height: 1.25; font-style: italic; color: var(--nd-text-dim); }

	.body :global(.quip) { float: right; width: 24cqi; margin: 0 1cqi 2cqi 4cqi; padding: 1.8cqi 2cqi; transform: rotate(2.5deg); box-shadow: 0.4cqi 0.6cqi 1.4cqi rgb(0 0 0 / 0.45); background-color: #ece4cf; color: #121214; }
	.body :global(.quip p) { margin: 0 0 1cqi; font-size: 1.7cqi; line-height: 1.35; font-style: italic; color: var(--nd-ink); }
	.body :global(.quip cite) { display: block; font-family: var(--nd-font-mono); font-size: 1.2cqi; font-style: normal; letter-spacing: 0.04em; color: var(--nd-cinnabar); }

	.body :global(.verdicts) { float: right; display: flex; flex-direction: column; gap: 1.6cqi; width: 20cqi; margin: -1cqi 0 0 3cqi; }
	.body :global(.verdicts figure) { margin: 0; }
	.body :global(.verdicts img) { width: 100%; max-height: none; margin: 0; padding: 0; }
	.body :global(.verdicts figcaption) { padding: 0.5cqi; font-family: var(--nd-font-mono); font-size: 1.5cqi; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; text-align: center; color: var(--nd-bg); }
	.body :global(.verdicts .yes figcaption) { background: var(--nd-success); }
	.body :global(.verdicts .no figcaption) { background: var(--nd-danger); }

	/* A small chart floated to the right of the slide text. */
	.body :global(.anscombe) { float: right; width: 34cqi; margin: 0 0 1cqi 3cqi; }
	.body :global(.anscombe svg) { display: block; width: 100%; height: auto; }
	.body :global(.anscombe .frame) { stroke: var(--nd-line-strong, var(--nd-line)); }
	.body :global(.anscombe .fit) { stroke: var(--nd-accent); }
	.body :global(.anscombe .pt) { fill: var(--nd-accent-2); }
	.body :global(.anscombe .lbl) { fill: var(--nd-text-dim); font-family: var(--nd-font-mono); }

	.section { display: flex; align-items: center; }
	.section .body :global(h1) { font-size: 6.4cqi; }
	.section .body :global(p) { color: var(--nd-text-dim); font-size: 2.6cqi; margin-top: 2cqi; }

	.title-slide { display: flex; gap: 5cqi; align-items: center; }
	.title-slide .sign { padding: 1.6cqi; background: var(--nd-ink, #000); }
	.kicker { margin: 0 0 1.4cqi; color: var(--nd-accent); letter-spacing: 0.12em; text-transform: uppercase; font-size: 1.8cqi; }
	.title-slide h1 { margin: 0 0 3cqi; font-size: 5.4cqi; line-height: 1.08; }
	.chs { list-style: none; margin: 0; padding: 0; color: var(--nd-text-dim); }
	.chs li { margin-bottom: 0.8cqi; }
	.chs span { color: var(--nd-text-mute); }
	.note-tag { margin: 2cqi 0 0; color: var(--nd-accent-2); font-size: 1.8cqi; }
	.todo li { margin-bottom: 1.6cqi; }

	.progress { height: 3px; background: var(--nd-line); }
	.progress span { display: block; height: 100%; background: var(--nd-accent); transition: width 150ms ease; }

	.controls { display: flex; flex-wrap: wrap; gap: var(--nd-space-3); align-items: center; padding: var(--nd-space-3) 0; }
	.controls button {
		min-height: 36px; padding: 0 var(--nd-space-4);
		font-family: var(--nd-font-mono); font-size: var(--nd-text-sm); letter-spacing: 0.06em; text-transform: uppercase;
		color: var(--nd-text); background: transparent; border: 1px solid var(--nd-line-strong, var(--nd-line)); cursor: pointer;
	}
	.controls button:hover:not(:disabled) { border-color: var(--nd-accent); color: var(--nd-accent); }
	.controls button:disabled { opacity: 0.45; cursor: default; }
	.controls button[aria-pressed='true'] { border-color: var(--nd-accent-2); color: var(--nd-accent-2); }
	.count { color: var(--nd-text-dim); min-width: 5ch; text-align: center; }
	.spacer { flex: 1; }

	.notes { padding: var(--nd-space-4) var(--nd-space-5); border: 1px solid var(--nd-line); border-left: 3px solid var(--nd-accent-2); color: var(--nd-text-dim); max-height: 30vh; overflow: auto; }
	.notes .nd-label { margin: 0 0 var(--nd-space-2); }
	.notes :global(p) { margin: 0 0 var(--nd-space-2); }

	.help { margin: var(--nd-space-2) 0 var(--nd-space-6); }
	.weeks { display: flex; flex-wrap: wrap; gap: var(--nd-space-6); }
	.weeks a { color: var(--nd-accent-2); text-decoration: none; padding: 2px 0; }
	.weeks a:hover { text-decoration: underline; }

	/* Full screen: the stage fills the screen at 16:9, controls stay underneath. */
	.deck.full { display: flex; flex-direction: column; justify-content: center; padding: var(--nd-space-4); height: 100vh; box-sizing: border-box; }
	.deck.full .stage { width: min(100%, calc((100vh - 120px) * 16 / 9)); margin: 0 auto; }
	.deck.full .progress, .deck.full .controls, .deck.full .notes { width: min(100%, calc((100vh - 120px) * 16 / 9)); margin-inline: auto; }

	.sheet { display: contents; }
	.pnotes { display: none; }

	/* Phones: no fixed ratio. Text sizes come from the page, not the stage width. */
	@media screen and (max-width: 720px) {
		.deck:not(.full) .stage { aspect-ratio: auto; min-height: 70vh; }
		.deck:not(.full) .slide { position: relative; inset: auto; padding: var(--nd-space-6) var(--nd-space-5); font-size: var(--nd-text-md); }
		.deck:not(.full) .slide[hidden] { display: none; }
		.deck:not(.full) .body :global(h1), .deck:not(.full) .title-slide h1 { font-size: var(--nd-text-3xl); }
		.deck:not(.full) .body :global(h2) { font-size: var(--nd-text-2xl); margin-bottom: var(--nd-space-4); }
		.deck:not(.full) .body :global(pre), .deck:not(.full) .body :global(table) { font-size: var(--nd-text-sm); }
		.deck:not(.full) .kicker, .deck:not(.full) .note-tag { font-size: var(--nd-text-sm); }
		.deck:not(.full) .title-slide { flex-direction: column; align-items: flex-start; }
		.deck:not(.full) .section .body :global(p) { font-size: var(--nd-text-lg); }
		.deck:not(.full) .body :global(.targets) { float: none; flex-direction: row; width: auto; gap: var(--nd-space-4); margin: 0 0 var(--nd-space-4); }
		.deck:not(.full) .body :global(.targets figure) { flex: 1; }
		.deck:not(.full) .body :global(.cube) { float: right; width: 96px; margin: 0 0 var(--nd-space-3) var(--nd-space-3); }
		.deck:not(.full) .body :global(.cube img) { width: 80px; }
		.deck:not(.full) .body :global(.cube figcaption) { font-size: var(--nd-text-xs); }
		.deck:not(.full) .body :global(.quip) { float: none; width: auto; margin: 0 var(--nd-space-2) var(--nd-space-4); padding: var(--nd-space-3) var(--nd-space-4); transform: rotate(1deg); }
		.deck:not(.full) .body :global(.quip p) { font-size: var(--nd-text-sm); }
		.deck:not(.full) .body :global(.quip cite) { font-size: var(--nd-text-xs); }
		.deck:not(.full) .body :global(.verdicts) { float: none; flex-direction: row; width: auto; gap: var(--nd-space-4); margin: 0 0 var(--nd-space-4); }
		.deck:not(.full) .body :global(.verdicts figure) { flex: 1; }
		.deck:not(.full) .body :global(.anscombe) { float: none; width: 100%; margin: 0 0 var(--nd-space-4); }
		.deck:not(.full) .body :global(.verdicts figcaption) { font-size: var(--nd-text-sm); }
		.deck:not(.full) .body :global(.targets svg) { width: 72px; height: 72px; }
		.deck:not(.full) .body :global(.targets figcaption) { font-size: var(--nd-text-sm); }
	}
	/* Print: every slide on its own 16:9 page (10 × 5.625 in), in the screen colours. */
	@page deck { size: 254mm 142.875mm; margin: 0; }
	@page handout { size: A4 portrait; margin: 0; }
	@media print {
		:global(header.topbar), :global(aside.rail), :global(footer.statusbar), :global(footer.site-footer),
		.crumbs, .progress, .controls, .notes, .help, .weeks, .deck > .visually-hidden { display: none !important; }
		:global(html), :global(body), :global(main) { background: #fff !important; margin: 0 !important; padding: 0 !important; }
		/* The site shell is a grid with rows and columns for the hidden bars. Flatten it so each slide starts at the page's top left. */
		:global(.nd-shell) { display: block !important; }
		.content { max-width: none; margin: 0; padding: 0; }
		.deck { background: none; }
		.stage { aspect-ratio: auto; border: 0; overflow: visible; background: none; }
		.sheet { display: block; page: deck; break-after: page; }
		.sheet:last-child { break-after: auto; }
		.slide, .slide[hidden] {
			display: block; position: relative; inset: auto; width: 100%; aspect-ratio: 16 / 9; overflow: hidden; box-sizing: border-box;
			background:
				linear-gradient(135deg, color-mix(in srgb, var(--nd-accent) 6%, transparent), transparent 40%),
				var(--nd-surface-1);
			-webkit-print-color-adjust: exact; print-color-adjust: exact;
		}
		.title-slide, .title-slide[hidden], .section, .section[hidden] { display: flex; }
		.body :global(.video) { display: none; }

		/* Handout: A4, black on white, notes under each slide. */
		.handout {
			--nd-bg: #fff; --nd-surface-1: #fff; --nd-text: #000; --nd-text-dim: #333; --nd-text-mute: #555;
			--nd-accent: #8a0050; --nd-accent-2: #00576b; --nd-line: #999;
		}
		/* The margin sits inside each sheet: the page margin would show the site's dark canvas.
		   Each sheet is the size container, so slide text scales to the slide, not the page. */
		.handout .sheet { page: handout; box-sizing: border-box; height: 297mm; padding: 14mm; background: #fff; overflow: hidden; container-type: inline-size; }
		.handout .slide { background: #fff; border: 1px solid #999; }
		.handout .title-slide .sign { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
		.handout .pnotes { display: block; margin-top: 6mm; font-size: 11pt; line-height: 1.45; color: #000; }
		.handout .pnotes .nd-label { margin: 0 0 2mm; color: #555; }
		.handout .pnotes :global(p) { margin: 0 0 2mm; }
	}

	@media (prefers-reduced-motion: reduce) {
		.progress span { transition: none; }
	}
</style>
