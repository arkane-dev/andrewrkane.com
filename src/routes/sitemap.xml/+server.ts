import { listLocalPosts } from '#lib/server/posts.js';
import { listDeepDives } from '#lib/server/lab.js';
import { site, projects } from '#lib';
import { semesters } from '#lib/content/teaching/index.js';
import { allDocs, allLabs } from '#lib/server/teaching-docs.js';

export const prerender = true;

const pages = ['', '/about', '/work', '/blog', '/projects', '/tools', '/books', '/lab', '/now', '/teaching'];

export const GET = () => {
	const urls = [
		...pages,
		...listLocalPosts().map((p) => `/blog/${p.slug}`),
		...listDeepDives().map((e) => `/lab/${e.slug}`),
		...projects.map((p) => `/projects/${p.slug}`),
		...semesters.filter((s) => s.weeks.length).map((s) => `/teaching/${s.slug}`),
		...semesters.filter((s) => s.reading).map((s) => `/teaching/${s.slug}/reading`),
		...semesters.filter((s) => s.weeks.length && s.assessment).flatMap((s) => [`/teaching/${s.slug}/syllabus`, `/teaching/${s.slug}/exam`]),
		...allDocs().map((d) => `/teaching/${d.semester}/${d.doc}`),
		...allLabs().map((l) => `/teaching/${l.semester}/labs/${l.week}`)
	];
	const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${site.domain}${u}</loc></url>`).join('')}</urlset>`;
	return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
