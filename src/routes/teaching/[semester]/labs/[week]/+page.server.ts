import { error } from '@sveltejs/kit';
import { books } from '#lib';
import { getBook, quizNumbers } from '#lib/books/index.js';
import { course, semesterBySlug } from '#lib/content/teaching/index.js';
import { allLabs, getLab, labWeeks } from '#lib/server/teaching-docs.js';
import { deckWeeks } from '#lib/server/slides.js';

export const entries = () => allLabs().map((l) => ({ semester: l.semester, week: String(l.week) }));

export async function load({ params }) {
	const semester = semesterBySlug(params.semester);
	const week = semester?.weeks.find((w) => w.week === Number(params.week));
	const lab = semester && week && (await getLab(semester.slug, week.week));
	const meta = books.find((b) => b.slug === semester?.book);
	const book = semester && getBook(semester.book);
	if (!semester || !week || !lab || !meta || !book) error(404, 'Lab not found');

	const quizzes = quizNumbers(book.slug);
	const chapters = week.chapters.map((n) => {
		const c = book.chapters.find((x) => x.kind === 'chapter' && Number(x.number) === n)!;
		return { n, title: c.title, href: `/books/${meta.slug}/${c.slug}`, quiz: quizzes.includes(n) ? `/books/${meta.slug}/quiz/${n}` : null, notebooks: `${course.notebooks}/book${meta.volume}/ch${String(n).padStart(2, '0')}` };
	});
	const all = labWeeks(semester.slug);
	const i = all.indexOf(week.week);
	return {
		semester: { n: semester.n, slug: semester.slug },
		lab,
		chapters,
		outcomes: week.outcomes ?? [],
		milestone: week.milestone ?? '',
		slides: deckWeeks(semester.slug).includes(week.week),
		prev: i > 0 ? all[i - 1] : null,
		next: i >= 0 && i < all.length - 1 ? all[i + 1] : null
	};
}
