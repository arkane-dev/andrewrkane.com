import { error } from '@sveltejs/kit';
import { semesterBySlug } from '#lib/content/teaching/index.js';
import { renderRich } from '#lib/server/rich-text.js';

interface ExamFile {
	title: string;
	blurb: string;
	minutes: number;
	passMark: number;
	ideas: { id: string; title: string; refLinks: { href: string; label: string }[] }[];
	questions: {
		id: string;
		chapter: number;
		idea: string;
		level: number;
		type: 'single' | 'multi' | 'numeric';
		prompt: string;
		options: string[];
		answer: number | number[];
		tolerance: number;
		unit: string;
		explanation: string;
		refLinks: { href: string; label: string }[];
	}[];
}

// One exam file per semester: src/lib/content/teaching/exams/<semester>.json
const exams = import.meta.glob<ExamFile>('/src/lib/content/teaching/exams/*.json', { import: 'default', eager: true });
const examFor = (slug: string) => exams[`/src/lib/content/teaching/exams/${slug}.json`];

export const entries = () => Object.keys(exams).map((p) => ({ semester: p.split('/').pop()!.replace('.json', '') }));

export async function load({ params }) {
	const semester = semesterBySlug(params.semester);
	const exam = semester && examFor(semester.slug);
	if (!semester || !exam) error(404, 'Exam not found');
	const questions = await Promise.all(
		exam.questions.map(async (q) => ({
			...q,
			prompt: await renderRich(q.prompt),
			options: await Promise.all(q.options.map((o) => renderRich(o, true))),
			explanation: await renderRich(q.explanation)
		}))
	);
	return {
		semester: { n: semester.n, slug: semester.slug },
		exam: { title: exam.title, blurb: exam.blurb, minutes: exam.minutes, passMark: exam.passMark, ideas: exam.ideas, questions }
	};
}
