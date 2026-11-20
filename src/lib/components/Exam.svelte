<!--
	An end-of-semester exam. Unlike a chapter quiz: no feedback until you submit, a fixed question set,
	a question map with flags, and an optional time limit that submits when it runs out.
	Answers in progress and the last result are kept in this browser only.
-->
<script lang="ts">
	import { tick } from 'svelte';
	import { Button, Meter, Tag } from '@cyberpunk-apps/neondeck';

	interface Link {
		href: string;
		label: string;
	}
	interface Q {
		id: string;
		chapter: number;
		idea: string;
		type: 'single' | 'multi' | 'numeric';
		prompt: string;
		options: string[];
		answer: number | number[];
		tolerance: number;
		unit: string;
		explanation: string;
		refLinks: Link[];
	}
	interface Props {
		storageKey: string;
		questions: Q[];
		ideas: { id: string; title: string; refLinks: Link[] }[];
		minutes: number;
		passMark: number;
	}
	let { storageKey, questions, ideas, minutes, passMark }: Props = $props();

	// ── option order: seeded per question and attempt, so the prerendered page and the live page agree
	function seeded(seed: string) {
		let h = 2166136261;
		for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
		return () => {
			h = Math.imul(h ^ (h >>> 15), 2246822507);
			h = Math.imul(h ^ (h >>> 13), 3266489909);
			return ((h ^= h >>> 16) >>> 0) / 4294967296;
		};
	}
	function shuffled(n: number, seed: string): number[] {
		const rand = seeded(seed);
		const order = Array.from({ length: n }, (_, i) => i);
		for (let i = n - 1; i > 0; i--) {
			const j = Math.floor(rand() * (i + 1));
			[order[i], order[j]] = [order[j], order[i]];
		}
		return order;
	}

	type Phase = 'start' | 'running' | 'done';
	let phase = $state<Phase>('start');
	let attempt = $state(0);
	let at = $state(0);
	let picks = $state<Record<string, number[]>>({});
	let typed = $state<Record<string, string>>({});
	let flags = $state<Record<string, boolean>>({});
	let timed = $state(false);
	let deadline = $state<number | null>(null);
	let now = $state(Date.now());
	let confirming = $state(false);
	let announce = $state('');
	let heading: HTMLElement | undefined = $state();

	const q = $derived(questions[at]);
	const order = (x: Q) => (x.type === 'numeric' ? [] : shuffled(x.options.length, `${x.id}:${attempt}`));
	const answered = (x: Q) => (x.type === 'numeric' ? parse(typed[x.id] ?? '') !== null : (picks[x.id]?.length ?? 0) > 0);
	const answeredCount = $derived(questions.filter(answered).length);
	const left = $derived(deadline === null ? null : Math.max(0, deadline - now));

	function parse(s: string): number | null {
		const clean = s.replace(/[,\s$£€%]/g, '').replace(/[a-z]+$/i, '');
		if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(clean)) return null;
		return Number(clean);
	}
	function isRight(x: Q): boolean {
		if (x.type === 'numeric') {
			const v = parse(typed[x.id] ?? '');
			return v !== null && Math.abs(v - (x.answer as number)) <= x.tolerance + 1e-9 * Math.max(1, Math.abs(v));
		}
		const want = (Array.isArray(x.answer) ? x.answer : [x.answer]).slice().sort().join(',');
		return (picks[x.id] ?? []).slice().sort().join(',') === want;
	}

	function pick(x: Q, i: number) {
		const cur = picks[x.id] ?? [];
		picks[x.id] = x.type === 'single' ? [i] : cur.includes(i) ? cur.filter((k) => k !== i) : [...cur, i];
		persist();
	}

	// ── progress and result, in this browser only
	let last = $state<{ pct: number; passed: boolean; at: string } | null>(null);
	$effect(() => {
		try {
			const raw = localStorage.getItem(storageKey);
			if (raw) last = JSON.parse(raw);
			const prog = localStorage.getItem(`${storageKey}:progress`);
			if (prog) {
				const p = JSON.parse(prog);
				({ attempt, at, picks, typed, flags, timed, deadline } = p);
				phase = 'running';
			}
		} catch {
			/* storage blocked: fine */
		}
	});
	function persist() {
		try {
			localStorage.setItem(`${storageKey}:progress`, JSON.stringify({ attempt, at, picks, typed, flags, timed, deadline }));
		} catch {
			/* storage blocked: fine */
		}
	}

	// ── timer: tick once a second, announce at 10 and 1 minutes, submit at zero
	$effect(() => {
		if (phase !== 'running' || deadline === null) return;
		const t = setInterval(() => {
			now = Date.now();
			const ms = deadline! - now;
			if (ms <= 0) submit();
			else if (ms < 60_000 && !announce.startsWith('1 minute')) announce = '1 minute left.';
			else if (ms < 600_000 && ms > 590_000) announce = '10 minutes left.';
		}, 1000);
		return () => clearInterval(t);
	});
	const clock = (ms: number) => {
		const s = Math.ceil(ms / 1000);
		return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
	};

	async function start() {
		attempt += 1;
		at = 0;
		picks = {};
		typed = {};
		flags = {};
		deadline = timed ? Date.now() + minutes * 60_000 : null;
		now = Date.now();
		announce = '';
		phase = 'running';
		persist();
		await tick();
		heading?.focus();
	}
	async function go(i: number) {
		at = i;
		confirming = false;
		persist();
		await tick();
		heading?.focus();
	}

	let score = $state(0);
	async function submit() {
		score = questions.filter(isRight).length;
		const pct = Math.round((100 * score) / questions.length);
		last = { pct, passed: pct >= passMark, at: new Date().toISOString() };
		try {
			localStorage.setItem(storageKey, JSON.stringify(last));
			localStorage.removeItem(`${storageKey}:progress`);
		} catch {
			/* storage blocked: fine */
		}
		phase = 'done';
		confirming = false;
		deadline = null;
		await tick();
		heading?.focus();
	}

	const pct = $derived(Math.round((100 * score) / questions.length));
	const byChapter = $derived(
		ideas
			.map((idea) => {
				const qs = questions.filter((x) => x.idea === idea.id);
				return { ...idea, got: qs.filter(isRight).length, of: qs.length };
			})
			.filter((i) => i.of > 0)
	);
	const fmt = (n: number) => (Number.isInteger(n) ? n.toLocaleString('en-GB') : String(n));
	const yours = (x: Q) => {
		if (x.type === 'numeric') return typed[x.id]?.trim() || 'no answer';
		const p = picks[x.id] ?? [];
		return p.length ? p.map((i) => x.options[i]).join('; ') : 'no answer';
	};
	const correct = (x: Q) =>
		x.type === 'numeric'
			? `${fmt(x.answer as number)}${x.unit ? ` ${x.unit}` : ''}${x.tolerance ? `, give or take ${x.tolerance}` : ''}`
			: (Array.isArray(x.answer) ? x.answer : [x.answer]).map((i) => x.options[i]).join('; ');
</script>

<p class="visually-hidden" role="status" aria-live="polite">{announce}</p>

{#if phase === 'start'}
	<section class="intro" aria-labelledby="e-start">
		<h2 id="e-start" class="nd-label">Before you start</h2>
		<ul class="rules">
			<li>{questions.length} questions, two from each chapter. None of them are in the chapter quizzes.</li>
			<li>No feedback until you submit. Move between questions freely, and flag any to come back to.</li>
			<li>The pass mark is {passMark}%: {Math.ceil((passMark / 100) * questions.length)} of {questions.length}.</li>
			<li>Allow {minutes} minutes. Your answers are saved in this browser as you go.</li>
		</ul>
		<label class="timer-opt">
			<input type="checkbox" bind:checked={timed} />
			<span>Use the {minutes}-minute timer. The exam submits itself when time runs out.</span>
		</label>
		{#if last}<p class="nd-meta">Last attempt in this browser: {last.pct}%, {last.passed ? 'passed' : 'not yet passed'}.</p>{/if}
		<div class="actions"><Button onclick={start}>Start the exam</Button></div>
	</section>
{:else if phase === 'running'}
	<section class="exam" aria-labelledby="e-heading">
		<div class="top">
			<h2 id="e-heading" class="nd-label" tabindex="-1" bind:this={heading}>Question {at + 1} of {questions.length}</h2>
			<div class="tags">
				<Tag tone="muted">Chapter {q.chapter}</Tag>
				{#if left !== null}<Tag tone={left < 600_000 ? 'accent' : 'accent-2'}><span class="visually-hidden">Time left: </span>{clock(left)}</Tag>{/if}
			</div>
		</div>
		<Meter value={(100 * answeredCount) / questions.length} showValue={false} label="Answered" meta="{answeredCount} of {questions.length} answered" />

		<div class="prompt">{@html q.prompt}</div>

		{#if q.type === 'numeric'}
			<div class="numeric">
				<label for="answer-{q.id}" class="nd-label">Your answer</label>
				<div class="field">
					<input id="answer-{q.id}" type="text" inputmode="decimal" autocomplete="off" bind:value={typed[q.id]} oninput={persist} aria-describedby={q.unit ? `unit-${q.id}` : undefined} />
					{#if q.unit}<span id="unit-{q.id}" class="unit nd-mono">{q.unit}</span>{/if}
				</div>
			</div>
		{:else}
			<fieldset class="options">
				<legend class="nd-label">{q.type === 'multi' ? 'Select all that apply' : 'Choose one'}</legend>
				{#each order(q) as i (i)}
					{@const picked = (picks[q.id] ?? []).includes(i)}
					<label class="option" class:picked>
						<input type={q.type === 'multi' ? 'checkbox' : 'radio'} name="e-{q.id}" checked={picked} onchange={() => pick(q, i)} />
						<span class="mark" aria-hidden="true"></span>
						<span class="text">{@html q.options[i]}</span>
					</label>
				{/each}
			</fieldset>
		{/if}

		<div class="actions">
			<Button variant="outline" onclick={() => go(at - 1)} disabled={at === 0}>Previous</Button>
			{#if at + 1 < questions.length}<Button onclick={() => go(at + 1)}>Next</Button>{/if}
			<Button variant="ghost" onclick={() => { flags[q.id] = !flags[q.id]; persist(); }} aria-pressed={!!flags[q.id]}>{flags[q.id] ? 'Flagged' : 'Flag for review'}</Button>
		</div>

		<nav class="map" aria-label="Questions">
			<p class="nd-label">Question map</p>
			<ol>
				{#each questions as x, i (x.id)}
					<li>
						<button type="button" class:current={i === at} class:done={answered(x)} class:flag={flags[x.id]} aria-current={i === at ? 'step' : undefined} onclick={() => go(i)}>
							{i + 1}<span class="visually-hidden">{answered(x) ? ', answered' : ', not answered'}{flags[x.id] ? ', flagged' : ''}</span>
						</button>
					</li>
				{/each}
			</ol>
			<p class="legend nd-meta"><span class="key done"></span> answered <span class="key flag"></span> flagged</p>
		</nav>

		<div class="submit">
			{#if !confirming}
				<Button variant="outline" onclick={() => (answeredCount < questions.length ? (confirming = true) : submit())}>Submit the exam</Button>
			{:else}
				<p role="alert">{questions.length - answeredCount} question{questions.length - answeredCount === 1 ? '' : 's'} not answered. Unanswered questions score zero.</p>
				<div class="actions">
					<Button onclick={submit}>Submit anyway</Button>
					<Button variant="ghost" onclick={() => (confirming = false)}>Keep going</Button>
				</div>
			{/if}
		</div>
	</section>
{:else}
	<section class="results" aria-labelledby="r-heading">
		<h2 id="r-heading" tabindex="-1" bind:this={heading}>{pct >= passMark ? 'Passed' : 'Not yet'}: {score} of {questions.length} ({pct}%)</h2>
		<Meter value={pct} label="Score" meta="pass mark {passMark}%" />
		<p>{pct >= passMark ? 'You met the pass mark.' : `The pass mark is ${passMark}%. Reread the chapters marked below, retake their quizzes, then sit the exam again.`}</p>

		<h3 class="nd-label">By chapter</h3>
		<ul class="chapters">
			{#each byChapter as c (c.id)}
				<li class:weak={c.got < c.of}>
					<span class="nd-mono count">{c.got}/{c.of}</span>
					<span>{c.title}</span>
					{#if c.got < c.of && c.refLinks.length}<a class="nd-meta" href={c.refLinks[0].href}>reread</a>{/if}
				</li>
			{/each}
		</ul>

		<h3 class="nd-label">Review</h3>
		<ol class="review">
			{#each questions as x (x.id)}
				{@const ok = isRight(x)}
				<li class:ok class:bad={!ok}>
					<p class="verdict nd-mono">{ok ? 'Correct' : 'Incorrect'} · Chapter {x.chapter}</p>
					<div class="prompt small">{@html x.prompt}</div>
					<p class="nd-meta">Your answer: <span class="ans">{@html yours(x)}</span></p>
					{#if !ok}<p class="nd-meta">Correct answer: <span class="ans">{@html correct(x)}</span></p>{/if}
					<div class="explanation">{@html x.explanation}</div>
					{#if x.refLinks.length}<p class="refs nd-meta">Read more: {#each x.refLinks as r, k (r.href)}{#if k}, {/if}<a href={r.href}>{r.label}</a>{/each}</p>{/if}
				</li>
			{/each}
		</ol>
		<div class="actions"><Button variant="outline" onclick={() => (phase = 'start')}>Sit it again</Button></div>
	</section>
{/if}

<style>
	.intro, .exam, .results { display: grid; gap: var(--nd-space-5); }
	.rules { margin: 0; padding-left: 1.2em; display: grid; gap: var(--nd-space-2); color: var(--nd-text-dim); max-width: 70ch; }
	.timer-opt { display: flex; gap: var(--nd-space-3); align-items: center; min-height: 44px; cursor: pointer; }
	.timer-opt input { width: 18px; height: 18px; accent-color: var(--nd-accent); }
	.top { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--nd-space-3); align-items: center; }
	.top h2 { margin: 0; }
	.tags { display: flex; flex-wrap: wrap; gap: var(--nd-space-2); }
	h2:focus { outline: none; }
	h2:focus-visible { outline: 2px solid var(--nd-focus); outline-offset: 3px; }

	.prompt { font-size: var(--nd-text-lg); line-height: 1.6; }
	.prompt.small { font-size: var(--nd-text-md); }
	.prompt :global(p) { max-width: 70ch; }
	.prompt :global(:not(pre) > code), .options :global(code), .explanation :global(:not(pre) > code), .ans :global(code) { font-family: var(--nd-font-mono); font-size: 0.9em; padding: 0 0.25em; background: var(--nd-surface-2); color: var(--nd-gold); overflow-wrap: anywhere; }
	.prompt :global(.katex-display), .explanation :global(.katex-display) { overflow-x: auto; overflow-y: hidden; }

	.options { border: 0; margin: 0; padding: 0; display: grid; gap: var(--nd-space-2); }
	.options legend { margin-bottom: var(--nd-space-2); }
	.option { position: relative; display: grid; grid-template-columns: auto 1fr; gap: var(--nd-space-3); align-items: start; padding: var(--nd-space-3) var(--nd-space-4); border: 1px solid var(--nd-line-strong); background: var(--nd-surface-1); cursor: pointer; min-height: 44px; }
	.option:hover { border-color: var(--nd-text-dim); }
	.option input { position: absolute; opacity: 0; width: 1px; height: 1px; }
	.option:has(input:focus-visible) { outline: 2px solid var(--nd-focus); outline-offset: 2px; }
	.mark { width: 14px; height: 14px; margin-top: 0.35em; border: 1px solid var(--nd-line-strong); background: var(--nd-void); }
	.picked { border-color: var(--nd-accent); }
	.picked .mark { background: var(--nd-accent); border-color: var(--nd-accent); }

	.numeric { display: grid; gap: var(--nd-space-2); max-width: 24rem; }
	.field { display: flex; align-items: center; gap: var(--nd-space-3); }
	.field input { flex: 1; min-height: 44px; padding: 0 var(--nd-space-3); font-family: var(--nd-font-mono); font-size: var(--nd-text-lg); color: var(--nd-text); background: var(--nd-void); border: 1px solid var(--nd-line-strong); }
	.field input:focus-visible { outline: 2px solid var(--nd-focus); outline-offset: 2px; }
	.unit { color: var(--nd-text-dim); }

	.actions { display: flex; flex-wrap: wrap; gap: var(--nd-space-3); }
	.map ol { list-style: none; margin: var(--nd-space-2) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(44px, 1fr)); gap: var(--nd-space-2); }
	.map button { width: 100%; min-height: 44px; font-family: var(--nd-font-mono); color: var(--nd-text-dim); background: var(--nd-surface-1); border: 1px solid var(--nd-line-strong); cursor: pointer; position: relative; }
	.map button:hover { border-color: var(--nd-text-dim); }
	.map button:focus-visible { outline: 2px solid var(--nd-focus); outline-offset: 2px; }
	.map button.done { color: var(--nd-text); border-color: var(--nd-accent-2); }
	.map button.flag::after { content: ''; position: absolute; top: 3px; right: 3px; width: 7px; height: 7px; background: var(--nd-warning); }
	.map button.current { outline: 2px solid var(--nd-accent); outline-offset: 1px; }
	.legend { display: flex; align-items: center; gap: var(--nd-space-2); margin-top: var(--nd-space-2); }
	.key { display: inline-block; width: 12px; height: 12px; border: 1px solid var(--nd-line-strong); }
	.key.done { border-color: var(--nd-accent-2); }
	.key.flag { background: var(--nd-warning); border-color: var(--nd-warning); margin-left: var(--nd-space-3); }
	.submit { padding-top: var(--nd-space-4); border-top: 1px solid var(--nd-line); display: grid; gap: var(--nd-space-3); }
	.submit p { margin: 0; color: var(--nd-warning); }

	.results h2 { margin: 0; font-size: var(--nd-text-3xl); }
	.chapters { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--nd-space-1); }
	.chapters li { display: flex; flex-wrap: wrap; gap: var(--nd-space-3); align-items: baseline; padding: var(--nd-space-2) 0; border-bottom: 1px solid var(--nd-line); }
	.count { color: var(--nd-success); min-width: 3.5ch; }
	.weak .count { color: var(--nd-warning); }
	.chapters a { color: var(--nd-accent-2); margin-left: auto; }
	.review { margin: 0; padding: 0; list-style: none; display: grid; gap: var(--nd-space-4); }
	.review li { padding: var(--nd-space-4) var(--nd-space-5); border-left: 2px solid var(--nd-success); background: var(--nd-surface-1); }
	.review li.bad { border-left-color: var(--nd-danger); }
	.verdict { margin: 0 0 var(--nd-space-2); font-size: var(--nd-text-xs); text-transform: uppercase; letter-spacing: 0.1em; }
	.ok .verdict { color: var(--nd-success); }
	.bad .verdict { color: var(--nd-danger); }
	.review .nd-meta { margin: var(--nd-space-2) 0 0; }
	.ans { color: var(--nd-text); }
	.explanation { margin-top: var(--nd-space-3); color: var(--nd-text-dim); }
	.explanation :global(p:last-child) { margin-bottom: 0; }
	.refs a { color: var(--nd-accent-2); }
</style>
