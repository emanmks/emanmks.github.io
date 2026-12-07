import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

const byOrder = (a: Project, b: Project) => a.data.order - b.data.order;

/**
 * The one work item on the home page.
 *
 * Exactly one project should set `highlight: true`. If several do, this
 * takes the second rather than failing the build — a marked-up second
 * choice is better than a broken page, and the warning says where to look.
 * If none do, it falls back to the first featured project.
 */
export function getHighlighted(all: Project[]): Project | undefined {
	const marked = all.filter((p) => p.data.highlight);

	if (marked.length > 1) {
		console.warn(
			`[projects] ${marked.length} projects set highlight: true ` +
				`(${marked.map((p) => p.slug).join(', ')}). ` +
				`Using the second, "${marked[1].slug}". Only one should be marked.`
		);
		return marked[1];
	}

	if (marked.length === 1) return marked[0];

	console.warn('[projects] no project sets highlight: true — falling back to the first featured.');
	return all.find((p) => p.data.featured) ?? all[0];
}

export async function getProjects() {
	const all = (await getCollection('projects')).sort(byOrder);
	return {
		all,
		featured: all.filter((p) => p.data.featured),
		rest: all.filter((p) => !p.data.featured),
	};
}
