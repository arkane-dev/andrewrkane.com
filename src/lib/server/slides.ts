// Slide decks for the course: src/content/slides/<semester>/week-NN.md → slides, at build time.
// Frontmatter: week, title. Body: slides separated by a line of just `---`.
// A slide that starts with `# ` is a section divider. `## ` starts a normal slide.
// A line starting `Note:` begins the speaker notes for that slide (shown with the N key).
// Maths ($…$, $$…$$) and code render as on the quiz pages.
import matter from 'gray-matter';
import { renderRich } from './rich-text';

export interface Slide {
	kind: 'section' | 'slide';
	title: string;
	html: string;
	notes: string; // HTML, may be empty
}

export interface Deck {
	semester: string;
	week: number;
	title: string;
	slides: Slide[];
}

const files = import.meta.glob('/src/content/slides/*/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

const decks = Object.entries(files).map(([path, raw]) => {
	const [semester, file] = path.split('/').slice(-2);
	const { data, content } = matter(raw);
	const week = Number(data.week ?? file.match(/(\d+)/)?.[1]);
	return { semester, week, title: String(data.title ?? `Week ${week}`), parts: content.split(/^---\s*$/m).map((s) => s.trim()).filter(Boolean) };
});

async function renderSlide(src: string): Promise<Slide> {
	const [body, notes = ''] = src.split(/^Note:\s*/m);
	const heading = body.match(/^(#{1,2}) (.+)$/m);
	const kind = heading?.[1] === '#' ? 'section' : 'slide';
	return { kind, title: heading?.[2].trim() ?? '', html: await renderRich(body.trim()), notes: notes.trim() ? await renderRich(notes.trim()) : '' };
}

/** Weeks with a deck, for one semester. */
export const deckWeeks = (semester: string): number[] =>
	decks.filter((d) => d.semester === semester).map((d) => d.week).sort((a, b) => a - b);

export const allDecks = () => decks.map((d) => ({ semester: d.semester, week: d.week }));

export async function getDeck(semester: string, week: number): Promise<Deck | undefined> {
	const d = decks.find((x) => x.semester === semester && x.week === week);
	if (!d) return undefined;
	return { semester, week, title: d.title, slides: await Promise.all(d.parts.map(renderSlide)) };
}
