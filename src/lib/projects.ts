import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

const byOrder = (a: Project, b: Project) => a.data.order - b.data.order;

export async function getProjects() {
	const all = (await getCollection('projects')).sort(byOrder);
	return {
		all,
		featured: all.filter((p) => p.data.featured),
		rest: all.filter((p) => !p.data.featured),
	};
}
