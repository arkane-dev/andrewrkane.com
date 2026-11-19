import { error } from '@sveltejs/kit';
import { books } from '#lib';
import { getBook } from '#lib/books/index.js';
import { semesters, semesterBySlug } from '#lib/content/teaching/index.js';

export const entries = () => semesters.filter((s) => s.reading).map((s) => ({ semester: s.slug }));

export function load({ params }) {
	const semester = semesterBySlug(params.semester);
	const meta = books.find((b) => b.slug === semester?.book);
	const book = semester && getBook(semester.book);
	if (!semester?.reading || !meta || !book) error(404, 'Reading list not found');
	const chapterSlugs = Object.fromEntries(book.chapters.filter((c) => c.kind === 'chapter').map((c) => [Number(c.number), c.slug]));
	return { semester: { n: semester.n, slug: semester.slug }, meta, sections: semester.reading, chapterSlugs };
}
