import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
	type: 'content',
	schema: z.object({
		title: z.string(),
		// Retained as data, deliberately not rendered on work items any more.
		company: z.string(),
		location: z.string(),
		year: z.string(),
		stack: z.array(z.string()).default([]),

		// Lead sentence on the home page.
		outcome: z.string().default(''),

		// The four faces of a work item. These are what the folder sheet on
		// /works opens into, one file-card each.
		activities: z.string().default(''), // product + engineering work and entities
		concepts: z.string().default(''), // what it meant learning / researching
		clientValue: z.string().default(''), // value to the client
		userValue: z.string().default(''), // value to the client's own users

		featured: z.boolean().default(false),

		// Marks the single work item shown on the home page. Exactly one
		// should carry it; see getHighlighted() for what happens otherwise.
		highlight: z.boolean().default(false),
		order: z.number(),
	}),
});

export const collections = { projects };
