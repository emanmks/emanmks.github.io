#!/usr/bin/env node
/**
 * Draft copy in this repo marks unfinished facts with "TK" (journalism's
 * "to come" — a letter pair that never occurs naturally in English, so it is
 * safe to grep for).
 *
 * This refuses to build while a TK sits anywhere that would actually render.
 * YAML comments and HTML comments are prompts to the author, not output, so
 * they are ignored — same rule hasCaseStudy() uses.
 *
 * Escape hatch, if you want to deploy with drafts in place:
 *   SKIP_TK_CHECK=1 yarn build
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DIR = 'src/content/projects';

if (process.env.SKIP_TK_CHECK) {
	console.log('content: TK check skipped (SKIP_TK_CHECK set)');
	process.exit(0);
}

const problems = [];

for (const file of readdirSync(DIR).filter((f) => f.endsWith('.md'))) {
	const raw = readFileSync(join(DIR, file), 'utf8');
	const [, frontmatter = '', body = ''] = raw.split(/^---$/m);

	// Frontmatter: only values render. Drop whole-line YAML comments.
	frontmatter
		.split('\n')
		.filter((line) => !/^\s*#/.test(line))
		.forEach((line) => {
			if (/\bTK\b/.test(line)) {
				problems.push([file, line.trim()]);
			}
		});

	// Body: drop HTML comments, then look at what's left.
	body
		.replace(/<!--[\s\S]*?-->/g, '')
		.split('\n')
		.forEach((line) => {
			if (/\bTK\b/.test(line)) {
				problems.push([file, line.trim()]);
			}
		});
}

if (problems.length === 0) {
	console.log('content: no unresolved TK markers');
	process.exit(0);
}

const width = Math.max(...problems.map(([f]) => f.length));
console.error(`\n  ${problems.length} unresolved TK marker(s) — these would ship as placeholder text:\n`);
for (const [file, line] of problems) {
	console.error(`    ${file.padEnd(width)}  ${line.length > 90 ? line.slice(0, 87) + '…' : line}`);
}
console.error(`\n  Fill them in, or delete the sentence. To deploy anyway: SKIP_TK_CHECK=1 yarn build\n`);
process.exit(1);
