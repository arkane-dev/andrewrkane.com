import { error } from '@sveltejs/kit';
import { semesterBySlug } from '#lib/content/teaching/index.js';
import { allDocs, docList, getDoc } from '#lib/server/teaching-docs.js';

export const entries = () => allDocs().map((d) => ({ semester: d.semester, doc: d.doc }));

export async function load({ params }) {
	const semester = semesterBySlug(params.semester);
	const doc = semester && (await getDoc(semester.slug, params.doc));
	if (!semester || !doc) error(404, 'Page not found');
	return { semester: { n: semester.n, slug: semester.slug }, doc, docs: docList(semester.slug) };
}
