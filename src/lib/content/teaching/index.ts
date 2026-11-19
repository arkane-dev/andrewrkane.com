// Teaching: a four-semester data science course built on the Field Guide.
// One semester per volume, 15 weeks each. A semester gets its own page once it has a weekly plan.
// What's still needed before this counts as full course material: BACKLOG.md, section 8.
import type { Semester } from './types';
import { readingVol1 } from './reading-vol1';

export type { Reading, ReadingSection, Semester, Week } from './types';

export const course = {
	title: 'Data science, in four semesters',
	zh: '课程',
	description: 'A four-semester data science course built on the Field Guide. Weekly plans, chapter quizzes, notebooks and reading lists. Free.',
	intro: [
		'A four-semester course built on the Field Guide. One semester per volume, 15 weeks each.',
		'The book is the core text. Each week has chapters to read, a quiz per chapter and notebooks to run. Extended reading goes further for anyone who wants more.'
	],
	notebooks: 'https://github.com/arkane-dev/book-companion-notebooks/tree/main'
};

const weeks = (plan: number[][], notes: Record<number, string> = {}) =>
	plan.map((chapters, i) => ({ week: i + 1, chapters, ...(notes[i + 1] ? { note: notes[i + 1] } : {}) }));

export const semesters: Semester[] = [
	{
		n: 1,
		slug: 'semester-1',
		book: 'classical-data-science',
		status: 'live',
		weeks: weeks(
			[[1, 2], [3], [4], [5], [6, 7], [8], [9], [10, 11], [12], [13], [14, 15], [16], [17, 18], [19], [20]],
			{ 1: 'Course introduction' }
		),
		reading: readingVol1
	},
	{ n: 2, slug: 'semester-2', book: 'modern-ai', status: 'planned', weeks: [] },
	{ n: 3, slug: 'semester-3', book: 'systems-performance', status: 'planned', weeks: [] },
	{ n: 4, slug: 'semester-4', book: 'applied-ai-domains', status: 'planned', weeks: [] }
];

export const semesterBySlug = (slug: string) => semesters.find((s) => s.slug === slug);
