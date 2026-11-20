export interface Reading {
	cite: string; // *asterisks* mark italics
	note: string;
	chapters: number[]; // chapters of the semester's book this supports
	url?: string;
	buy?: string; // Amazon affiliate link: the pages label it as a paid link
}

export interface ReadingSection {
	id: 'core' | 'deep' | 'general';
	title: string;
	zh: string;
	intro: string;
	groups: { title: string; items: Reading[] }[];
}

export interface Week {
	week: number;
	chapters: number[];
	note?: string; // extra session content, e.g. the course introduction
	outcomes?: string[]; // what a learner can do after this week. Each one testable.
	milestone?: string; // capstone milestone due at the end of this week
}

export interface Assessment {
	quizPass: number; // percent, per chapter quiz
	examPass: number; // percent, end-of-semester exam
	capstonePass: string; // the rubric rule, in words
}

export interface Semester {
	n: number;
	slug: string; // URL: /teaching/<slug>
	book: string; // slug in content/books.ts
	status: 'live' | 'planned';
	weeks: Week[]; // empty until the weekly plan exists
	reading?: ReadingSection[];
	assessment?: Assessment;
}
