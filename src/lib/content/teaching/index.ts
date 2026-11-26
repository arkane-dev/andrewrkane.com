// Teaching: a four-semester data science course built on the Field Guide.
// One semester per volume, 15 weeks each. A semester gets its own page once it has a weekly plan.
// What's still needed before this counts as full course material: BACKLOG.md, section 8.
import type { Semester } from './types';
import { readingVol1 } from './reading-vol1';
import { assessmentVol1, milestonesVol1, outcomesVol1 } from './plan-vol1';

export type { Assessment, Reading, ReadingSection, Semester, Week } from './types';

export const course = {
	title: 'Data science, in four semesters',
	zh: '课程',
	description: 'A four-semester data science course built on the Field Guide. Weekly plans, quizzes, slides, labs, an exam, a capstone project, and reading lists. Free.',
	intro: [
		'A four-semester course built on the Field Guide. One semester per volume, 15 weeks each.',
		'The book is the core text. Each week has chapters to read, a quiz per chapter, slides, a lab, and notebooks to run. Extended reading goes further for anyone who wants more.'
	],
	notebooks: 'https://github.com/arkane-dev/book-companion-notebooks/tree/main',
	// The course overview on /teaching.
	overview: [
		{ title: 'Who it is for', text: 'Learners moving into data science, especially from engineering and solutions roles. Instructors who want a ready-made course built on a free text.' },
		{ title: 'Before you start', text: 'Basic Python: variables, loops, and functions. School algebra. Chapters 3 to 5 cover the maths the course needs.' },
		{ title: 'Time', text: 'Plan on 5 to 8 hours a week: reading and quizzes before the session, then slides and a lab.' },
		{ title: 'Assessment', text: 'Chapter quizzes and an end-of-semester exam check knowledge, with a pass mark of 80%. A capstone project is the coursework, marked against a rubric. Weekly labs are practice.' },
		{ title: 'Cost', text: 'Free. The books, quizzes, slides, labs, and notebooks are all online.' }
	],
	// What a learner can do after each semester. Shown on the semester cards.
	after: {
		1: 'Frame a business problem, clean and explore its data, and build, validate, and explain a classical model.',
		2: 'Ship and monitor models, and build with neural networks, LLMs, RAG, and agents.',
		3: 'Make models fast: profile, write GPU kernels, and tune CPU code.',
		4: 'Apply AI in a specific domain, end to end.'
	} as Record<number, string>
};

const weeks = (plan: number[][], notes: Record<number, string> = {}, outcomes: Record<number, string[]> = {}, milestones: Record<number, string> = {}) =>
	plan.map((chapters, i) => ({
		week: i + 1,
		chapters,
		...(notes[i + 1] ? { note: notes[i + 1] } : {}),
		...(outcomes[i + 1] ? { outcomes: outcomes[i + 1] } : {}),
		...(milestones[i + 1] ? { milestone: milestones[i + 1] } : {})
	}));

export const semesters: Semester[] = [
	{
		n: 1,
		slug: 'semester-1',
		book: 'classical-data-science',
		status: 'live',
		weeks: weeks(
			[[1, 2], [3], [4], [5], [6, 7], [8], [9], [10, 11], [12], [13], [14, 15], [16], [17, 18], [19], [20]],
			{ 1: 'Course introduction', 10: 'Capstone modelling plan', 11: 'Research challenge starts', 12: 'Research challenge talks' },
			outcomesVol1,
			milestonesVol1
		),
		reading: readingVol1,
		assessment: assessmentVol1
	},
	{ n: 2, slug: 'semester-2', book: 'modern-ai', status: 'planned', weeks: [] },
	{ n: 3, slug: 'semester-3', book: 'systems-performance', status: 'planned', weeks: [] },
	{ n: 4, slug: 'semester-4', book: 'applied-ai-domains', status: 'planned', weeks: [] }
];

export const semesterBySlug = (slug: string) => semesters.find((s) => s.slug === slug);
