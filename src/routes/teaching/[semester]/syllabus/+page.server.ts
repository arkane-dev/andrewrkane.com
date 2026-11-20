import { error } from '@sveltejs/kit';
import { books } from '#lib';
import { getBook } from '#lib/books/index.js';
import { semesterBySlug, semesters } from '#lib/content/teaching/index.js';
import { docList, labTitles } from '#lib/server/teaching-docs.js';

export const entries = () => semesters.filter((s) => s.weeks.length && s.assessment).map((s) => ({ semester: s.slug }));

export function load({ params }) {
	const semester = semesterBySlug(params.semester);
	const meta = books.find((b) => b.slug === semester?.book);
	const book = semester && getBook(semester.book);
	if (!semester || !semester.weeks.length || !semester.assessment || !meta || !book) error(404, 'Syllabus not found');
	const titles = Object.fromEntries(book.chapters.filter((c) => c.kind === 'chapter').map((c) => [Number(c.number), c.title]));
	const labs = labTitles(semester.slug);
	return {
		semester: { n: semester.n, slug: semester.slug },
		meta: { title: meta.title, volume: meta.volume, slug: meta.slug },
		assessment: semester.assessment,
		weeks: semester.weeks.map((w) => ({
			week: w.week,
			note: w.note ?? '',
			chapters: w.chapters.map((n) => ({ n, title: titles[n] ?? '' })),
			outcomes: w.outcomes ?? [],
			milestone: w.milestone ?? '',
			lab: labs[w.week] ?? ''
		})),
		docs: docList(semester.slug)
	};
}
