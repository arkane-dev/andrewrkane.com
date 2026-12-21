import type { Project } from './types';

// Prefilled from cyberpunk_apps/BACKLOG.md. Statuses are real as of 2026-10-05.
// Desktop downloads: point `href` at release assets once builds exist (see templates/README.md).
export const projects: Project[] = [
	{
		slug: 'neondeck',
		name: 'NEONDECK',
		zh: '霓虹甲板',
		kind: 'library',
		status: 'live',
		summary: 'The cyberpunk design system every project here is built with.',
		description: [
			'A Svelte 5 design system: design tokens, components, a design language doc, and a palette checked against WCAG 2.2 AA.',
			'I built it so every app and site here shares one look. Each new project starts on-brand.',
			'What surprised me: Claude took a set of reference images and turned them into a design language that met all my expectations in under an hour. It was as good at tuning that language for high contrast.'
		],
		stack: ['Svelte 5', 'SvelteKit', 'CSS custom properties', 'axe-core'],
		featured: true,
		started: '2026-10',
		repo: 'https://github.com/arkane-dev/neondeck'
	},
	{
		slug: 'genai-calculator',
		name: 'GenAI Calculator',
		zh: '算力',
		kind: 'web',
		status: 'live',
		summary: 'Estimate what a GenAI workload costs and what hardware it needs.',
		description: [
			'It answers three questions. Does this model fit on this instance? What is the best cluster to serve this model at this scale? Is it cheaper to self-host, or to pay per token with an API vendor?',
			'It runs in your browser. Nothing you enter is sent to me or to any server.',
			'Five tabs: Workload sizes a cluster for your traffic, Modelling shows memory, throughput, and the bottleneck, Self-host vs API finds the break-even point, Training covers fine-tuning, and Math shows every calculation step by step.',
			'It works with any cloud or your own hardware. GPU prices are the median market rate and API prices come from OpenRouter, both dated October 2026. Every price is editable, so you can plug in a real quote.'
		],
		stack: ['SvelteKit', 'KaTeX', 'NEONDECK'],
		featured: true,
		started: '2026-09',
		repo: 'https://github.com/arkane-dev/genai-calculator',
		url: '/tools/genai-calculator/',
		screenshots: [
			{ src: '/images/genai-calculator/workload.webp', alt: 'The Workload tab: a cluster of 8 H100 GPUs sized for 256 concurrent users, with time to first token, per-user speed and a live cluster topology.' },
			{ src: '/images/genai-calculator/economics.webp', alt: 'The Self-host vs API tab: for Llama 3.1 70B the API wins at 40% duty cycle, costing $2.3k a month against $20.3k to self-host.' }
		],
		changelog: [{ version: '0.1.0', date: '2026-10-07', notes: 'First public release. Cloud-agnostic workload sizing, self-host vs API break-even, training estimates and step-by-step math.' }]
	},
	{
		slug: 'books',
		name: 'Field Guide (web edition)',
		zh: '书',
		kind: 'book',
		status: 'live',
		summary: 'The four-volume Solutions Architect\'s Field Guide, readable online.',
		description: ['The chapters are written in Quarto, with LaTeX for the math. The web edition renders them as paper-style pages. Volume 1 is online now. The others follow.'],
		stack: ['Quarto', 'LaTeX', 'SvelteKit'],
		featured: true,
		url: '/books'
	},
	{
		// Teaching branch only. Ships with /teaching when Semester 1 is complete.
		slug: 'course',
		name: 'Field Guide course',
		zh: '课程',
		kind: 'course',
		status: 'live',
		summary: 'A four-semester data science course built on the Field Guide. Semester 1 is live.',
		description: [
			'One volume per semester, 15 weeks each. Semester 1 teaches Volume 1, Classical Data Science. Semesters 2 to 4 follow the other volumes.',
			'Each week links its chapters, a quiz per chapter, and the companion notebooks. Each week has a slide deck with speaker notes, built for the browser: arrow keys, full screen, a link to every slide.',
			'The extended reading list has over 100 entries in three tiers: core texts, deep dives, and general reading. Each entry is tied to the chapters it supports. Free copies are linked where they exist.',
			'Written for learners and instructors. The quizzes are the knowledge checks. The capstones are the coursework.'
		],
		stack: ['SvelteKit', 'Quarto', 'Jupyter'],
		url: '/teaching'
	},
	{
		slug: 'zettelkasten',
		name: 'Zettelkasten',
		zh: '卡片盒',
		kind: 'desktop',
		status: 'live',
		summary: 'A multi-modal knowledge graph that goes beyond notes.',
		description: [
			'Obsidian already does the knowledge graph well. This extends it beyond notes.',
			'PDFs, Word and Excel files, and archived web pages sit in the graph next to your notes. Each one is saved whole, gets a summary from your local model, and has a space for your own notes.',
			'Code blocks marked run execute in place through Jupyter kernels, with plots and tables inline. Notebooks open in their own view.',
			'Communities group the ideas your sources and notes share, at two levels. Each one gets a note with a report that links to its sources. Rebuilds keep your notes and your links. A graph view drills from the top groups down to the sources.',
			'Everything runs on your machine. It ships with NEONDECK for Obsidian, a theme that passes WCAG 2.2 AA. The design and the spike results are in the Lab.'
		],
		stack: ['Obsidian', 'TypeScript', 'Python', 'FastAPI', 'Jupyter', 'GLiNER', 'sigma.js', 'NEONDECK'],
		featured: true,
		started: '2026-10',
		repo: 'https://github.com/arkane-dev/zettelkasten',
		downloads: [],
		downloadsNote: 'Install from source. The plugin needs its local Python service. Tested on Linux.',
		downloadsLinks: [
			{ label: 'Install guide on GitHub', href: 'https://github.com/arkane-dev/zettelkasten#install' },
			{ label: 'Release 0.1.1: plugin and theme', href: 'https://github.com/arkane-dev/zettelkasten/releases/tag/v0.1.1' }
		],
		screenshots: [
			{ src: '/images/zettelkasten/community-graph.webp', alt: 'The community graph: the top-level groups in a vault of 50 papers, books and recipes, linked where their ideas meet.' },
			{ src: '/images/zettelkasten/community-note.webp', alt: 'A community note on strategic game play: a summary, findings that link to their sources, and sub-communities.' },
			{ src: '/images/zettelkasten/notebook.webp', alt: 'A Jupyter notebook open in Obsidian, with cells, outputs, an error traceback and a kernel picker.' },
			{ src: '/images/zettelkasten/theme-note.webp', alt: 'A note in the NEONDECK theme: uppercase headings, cyan links and tags, a checklist and a table.' }
		],
		changelog: [
			{ version: '0.1.1', date: '2026-10-24', notes: 'Summaries are checked against their source: contradicted claims are corrected and unsupported ones dropped. Problem claims fell from 5–7 per run to 2 in an 18-document test. Community reports start with their topic.' },
			{ version: '0.1.0', date: '2026-10-24', notes: 'First public release. Sources with readers and summaries, runnable code and notebooks, communities with a graph view, and the NEONDECK theme.' }
		]
	},
	{
		slug: 'construct-lab',
		name: 'Construct Lab',
		zh: '研究',
		kind: 'desktop',
		status: 'beta',
		summary: 'One desktop app for a research project, from the first paper you read to the PDF you submit.',
		description: [
			'A library for your papers. Import PDFs, match them to Crossref, arXiv or OpenAlex, then read and annotate them. Ask questions across the library and get answers that cite the passage. Each claim is checked against its source and marked, never dropped.',
			'Code and runs in one place. An editor, terminals and Jupyter kernels in each project\'s own environment. Experiments are tracked by an MLflow-compatible server built into the app, and run locally or on a Slurm cluster over SSH.',
			'Analysis that keeps you honest. Lock your hypotheses before you look at the data, with a git tag, an optional OSF registration and an optional OpenTimestamps proof. Blind analysis keeps the condition shuffled until the lock. 29 tests without code, from t-tests to linear mixed models, frequentist and Bayesian, each checked against R. Every analysis is recorded with a script that reruns it, and deviations from the plan are listed.',
			'The paper, built by Tectonic. SyncTeX both ways, citations checked against your library, and figures and tables that know when the run behind them changed. Import a journal\'s template, keep several side by side, and build them all from one shared text. AI edits show as a diff that flags dropped citations and numbers.',
			'You choose the model: Claude, Amazon Bedrock, any OpenAI-compatible API, or Ollama for work that stays on your machine. Install uv first: the app uses it for its Python service.'
		],
		stack: ['Wails', 'Go', 'SvelteKit', 'Python', 'FastAPI', 'NEONDECK'],
		featured: true,
		started: '2026-12',
		screenshots: [
			{ src: '/images/construct-lab/tests.webp', alt: 'The Tests tab: a linear mixed model of trust by week, with an APA summary, fixed and random effects tables, and its assumption checks.' },
			{ src: '/images/construct-lab/report.webp', alt: 'The Report tab: hypothesis H1 judged against the locked plan, crossing an O\'Brien-Fleming boundary at the first look, above the list of deviations from the plan with their reasons.' }
		],
		changelog: [
			{ version: '0.2.0', date: '2026-12-21', notes: 'Journal templates side by side, each in its own folder, built from one shared text with "Build all". Clear results when a template is imported. Styles in a template\'s subfolders are found, and EPS figures convert to PDF. Bayes factors for repeated measures, ANCOVA and up to four factors, checked against R.' },
			{ version: '0.1.0', date: '2026-12-20', notes: 'First release. Library and cited Q&A, code and tracked runs, preregistered analysis with 29 tests checked against R, and LaTeX papers built by Tectonic. Linux and Windows. The macOS build is unsigned and untested.' }
		],
		repo: 'https://github.com/arkane-dev/construct-lab',
		downloadsLinks: [{ label: 'Release notes on GitHub', href: 'https://github.com/arkane-dev/construct-lab/releases/tag/v0.2.0' }],
		downloads: [
			{ platform: 'linux', arch: 'amd64', file: 'construct-lab-0.2.0-linux-amd64.tar.gz', href: 'https://github.com/arkane-dev/construct-lab/releases/download/v0.2.0/construct-lab-0.2.0-linux-amd64.tar.gz', size: '45.0 MB', version: '0.2.0' },
			{ platform: 'windows', arch: 'amd64', file: 'construct-lab-0.2.0-windows-amd64.zip', href: 'https://github.com/arkane-dev/construct-lab/releases/download/v0.2.0/construct-lab-0.2.0-windows-amd64.zip', size: '45.5 MB', version: '0.2.0' },
			{ platform: 'macos', arch: 'universal', file: 'construct-lab-0.2.0-macos-universal.zip', href: 'https://github.com/arkane-dev/construct-lab/releases/download/v0.2.0/construct-lab-0.2.0-macos-universal.zip', size: '89.8 MB', version: '0.2.0' }
		]
	},
	{
		slug: 'genai-writer',
		name: 'GenAI Writer',
		zh: '写作',
		kind: 'desktop',
		status: 'live',
		summary: 'A document editor that puts what you say ahead of how it looks.',
		description: [
			'You don\'t start from a blank page. You build a content tree: sections that hold text, images, code, equations, and tables. For each part, you describe in plain words what it should say. The AI writes the prose to fit its place in the document.',
			'Move a section and the document adapts. Rewrite one part without losing the rest. Every change is saved, with a full history you can restore from.',
			'Documents sit on shelves as data shards. Drag a shard to another shelf to move it. Everything is stored as plain JSON files on your machine, so you can back it up, sync it, or put it in git.',
			'Use any OpenAI-compatible model: OpenAI, OpenRouter, or a local model through Ollama. Export to Word, PDF, Markdown, OpenDocument, or HTML.'
		],
		stack: ['Wails', 'Go', 'SvelteKit', 'NEONDECK'],
		featured: true,
		started: '2026-05',
		screenshots: [
			{ src: '/images/genai-writer/shelves.webp', alt: 'The library: documents as glowing data shards standing on shelves. The open document is lit magenta and marked LOADED.' },
			{ src: '/images/genai-writer/editor.webp', alt: 'The editor: a content tree of sections and text blocks on the left, and a live preview of the document on cream paper on the right.' },
			{ src: '/images/genai-writer/generate.webp', alt: 'A generated document, shown on paper, after a local Gemma model wrote both sections.' }
		],
		changelog: [
			{ version: '0.1.2', date: '2026-10-25', notes: 'Updates in the app: a daily check, a signed download and a restart. On macOS, a download link. Install 0.1.2 by hand once.' },
			{ version: '0.1.1', date: '2026-10-07', notes: 'Generation follows your instructions and streams in the editor. PDF export prints on white. Maximise works with mixed portrait and landscape monitors. First macOS build, unsigned.' },
			{ version: '0.1.0', date: '2026-10-06', notes: 'First release. Desktop app with shelves of data shards, AI drafting with any OpenAI-compatible model, history, and five export formats.' }
		],
		repo: 'https://github.com/arkane-dev/genai-writer',
		downloads: [
			{ platform: 'linux', arch: 'amd64', file: 'genai-writer-0.1.2-linux-amd64.tar.gz', href: 'https://github.com/arkane-dev/genai-writer/releases/download/v0.1.2/genai-writer-0.1.2-linux-amd64.tar.gz', size: '22.6 MB', version: '0.1.2' },
			{ platform: 'windows', arch: 'amd64', file: 'genai-writer-0.1.2-windows-amd64.zip', href: 'https://github.com/arkane-dev/genai-writer/releases/download/v0.1.2/genai-writer-0.1.2-windows-amd64.zip', size: '22.9 MB', version: '0.1.2' },
			{ platform: 'macos', arch: 'universal', file: 'genai-writer-0.1.2-macos-universal.zip', href: 'https://github.com/arkane-dev/genai-writer/releases/download/v0.1.2/genai-writer-0.1.2-macos-universal.zip', size: '44.4 MB', version: '0.1.2' }
		]
	},
	{
		slug: 'ide',
		name: 'IDE',
		zh: '编辑器',
		kind: 'desktop',
		status: 'idea',
		summary: 'Everything I need to write code, on one screen.',
		description: [
			'One screen holds the whole workflow. A terminal. A code editor that doubles as a notebook. An output panel for images and charts. And a Claude Code terminal, built in.'
		],
		stack: ['Wails', 'Go', 'SvelteKit'],
		downloads: []
	}
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
