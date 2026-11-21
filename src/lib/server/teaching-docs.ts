// Course documents and labs: Markdown in src/content/teaching/<semester>/, rendered at build time.
// Docs: <name>.md → /teaching/<semester>/<name>. Frontmatter: title, description, zh, order.
// Labs: labs/week-NN.md → /teaching/<semester>/labs/<week>. Frontmatter: week, title, dataset, time.
// Maths and code render as on the quiz pages. Headings get ids, so sections can be linked.
import matter from 'gray-matter';
import { renderRich } from './rich-text';

export interface Doc {
	semester: string;
	slug: string;
	title: string;
	description: string;
	zh: string;
	order: number;
	html: string;
}

export interface Lab {
	semester: string;
	week: number;
	title: string;
	dataset: string;
	time: string;
	html: string;
}

const files = import.meta.glob('/src/content/teaching/*/**/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

const parsed = Object.entries(files).map(([path, raw]) => {
	const rel = path.replace('/src/content/teaching/', '').split('/');
	const { data, content } = matter(raw);
	return { semester: rel[0], lab: rel[1] === 'labs', file: rel[rel.length - 1].replace(/\.md$/, ''), data, content };
});

const slugify = (s: string) =>
	s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Render, then give h2/h3 headings ids so the page can link to them. */
async function render(md: string): Promise<string> {
	const html = await renderRich(md);
	// Wide tables scroll sideways on phones, so they take keyboard focus to be scrollable without a mouse.
	return html
		.replace(/<h([23])>(.*?)<\/h\1>/g, (_, n, inner) => `<h${n} id="${slugify(inner)}">${inner}</h${n}>`)
		.replace(/<table>/g, '<table tabindex="0">');
}

export const docList = (semester: string) =>
	parsed
		.filter((p) => p.semester === semester && !p.lab)
		.map((p) => ({ slug: p.file, title: String(p.data.title ?? p.file), description: String(p.data.description ?? ''), zh: String(p.data.zh ?? ''), order: Number(p.data.order ?? 99) }))
		.sort((a, b) => a.order - b.order);

export const allDocs = () => parsed.filter((p) => !p.lab).map((p) => ({ semester: p.semester, doc: p.file }));

export async function getDoc(semester: string, slug: string): Promise<Doc | undefined> {
	const p = parsed.find((x) => x.semester === semester && !x.lab && x.file === slug);
	if (!p) return undefined;
	return { semester, slug, title: String(p.data.title ?? slug), description: String(p.data.description ?? ''), zh: String(p.data.zh ?? ''), order: Number(p.data.order ?? 99), html: await render(p.content) };
}

const labWeek = (p: (typeof parsed)[number]) => Number(p.data.week ?? p.file.match(/(\d+)/)?.[1]);

export const labWeeks = (semester: string): number[] =>
	parsed.filter((p) => p.semester === semester && p.lab).map(labWeek).sort((a, b) => a - b);

export const labTitles = (semester: string): Record<number, string> =>
	Object.fromEntries(parsed.filter((p) => p.semester === semester && p.lab).map((p) => [labWeek(p), String(p.data.title ?? '')]));

export const allLabs = () => parsed.filter((p) => p.lab).map((p) => ({ semester: p.semester, week: labWeek(p) }));

export async function getLab(semester: string, week: number): Promise<Lab | undefined> {
	const p = parsed.find((x) => x.semester === semester && x.lab && labWeek(x) === week);
	if (!p) return undefined;
	return { semester, week, title: String(p.data.title ?? `Week ${week} lab`), dataset: String(p.data.dataset ?? ''), time: String(p.data.time ?? ''), html: await render(p.content) };
}
