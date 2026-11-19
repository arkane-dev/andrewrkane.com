import { error } from '@sveltejs/kit';
import { books } from '#lib';
import { getBook, quizNumbers } from '#lib/books/index.js';
import { course, semesterBySlug } from '#lib/content/teaching/index.js';
import { allDecks, deckWeeks, getDeck } from '#lib/server/slides.js';

export const entries = () => allDecks().map((d) => ({ semester: d.semester, week: String(d.week) }));

export async function load({ params }) {
	const semester = semesterBySlug(params.semester);
	const week = semester?.weeks.find((w) => w.week === Number(params.week));
	const meta = books.find((b) => b.slug === semester?.book);
	const book = semester && getBook(semester.book);
	const deck = semester && (await getDeck(semester.slug, Number(params.week)));
	if (!semester || !week || !meta || !book || !deck) error(404, 'Slides not found');

	const quizzes = quizNumbers(book.slug);
	const chapters = week.chapters.map((n) => {
		const c = book.chapters.find((x) => x.kind === 'chapter' && Number(x.number) === n)!;
		return {
			n,
			title: c.title,
			href: `/books/${book.slug}/${c.slug}`,
			quiz: quizzes.includes(n) ? `/books/${book.slug}/quiz/${n}` : undefined,
			notebooks: `${course.notebooks}/book${meta.volume}/ch${String(n).padStart(2, '0')}`
		};
	});
	const weeks = deckWeeks(semester.slug);
	const i = weeks.indexOf(week.week);
	return {
		semester: { n: semester.n, slug: semester.slug },
		meta: { title: meta.title, zh: meta.zh, tone: meta.tone, volume: meta.volume },
		week: { n: week.week, note: week.note },
		deck,
		chapters,
		prevWeek: weeks[i - 1] ?? null,
		nextWeek: weeks[i + 1] ?? null
	};
}
