import { error } from '@sveltejs/kit';
import { books } from '#lib';
import { getBook, quizNumbers } from '#lib/books/index.js';
import { course, semesters, semesterBySlug, type Reading } from '#lib/content/teaching/index.js';
import { deckWeeks } from '#lib/server/slides.js';

// A semester page exists once it has a weekly plan.
export const entries = () => semesters.filter((s) => s.weeks.length).map((s) => ({ semester: s.slug }));

export function load({ params }) {
	const semester = semesterBySlug(params.semester);
	const meta = books.find((b) => b.slug === semester?.book);
	const book = semester && getBook(semester.book);
	if (!semester || !semester.weeks.length || !meta || !book) error(404, 'Semester not found');

	const chapters = Object.fromEntries(
		book.chapters.filter((c) => c.kind === 'chapter').map((c) => [Number(c.number), { slug: c.slug, title: c.title, words: c.words }])
	);
	const quizzes = quizNumbers(book.slug);
	// Core texts and deep dives for each week's chapters. General reading stays on the full list.
	const further = (chs: number[]) =>
		(semester.reading ?? [])
			.filter((s) => s.id !== 'general')
			.flatMap((s) => s.groups.flatMap((g) => g.items))
			.filter((i: Reading) => i.chapters.some((n) => chs.includes(n)));

	const decks = deckWeeks(semester.slug);
	const weeks = semester.weeks.map((w) => ({
		...w,
		slides: decks.includes(w.week),
		items: w.chapters.map((n) => ({
			n,
			...chapters[n],
			quiz: quizzes.includes(n),
			notebooks: `${course.notebooks}/book${meta.volume}/ch${String(n).padStart(2, '0')}`
		})),
		words: w.chapters.reduce((t, n) => t + (chapters[n]?.words ?? 0), 0),
		further: further(w.chapters)
	}));
	return { semester: { n: semester.n, slug: semester.slug, hasReading: !!semester.reading }, meta, weeks };
}
