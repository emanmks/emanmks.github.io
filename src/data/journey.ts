/**
 * The timeline behind the Journey map.
 *
 * ┌── CONFIRM THESE ──────────────────────────────────────────────────────┐
 * │ Chapter months come from the Experience list and are solid.           │
 * │ Engagement months are my inference from which employer you were at    │
 * │ when — the same guesses marked `# TODO confirm` in the project files. │
 * │ The map asserts them as fact, so correct anything wrong here. It is   │
 * │ the only place these dates live.                                      │
 * │                                                                       │
 * │ Also guessed: that you were in Makassar during CloudApps (Feb-Sep     │
 * │ 2015), between the Indonesia years and the move to Malaysia.          │
 * └───────────────────────────────────────────────────────────────────────┘
 */

export type Place = { label: string; lon: number; lat: number };

/** Where you were and who paid you. Continuous — one is always active. */
export type Chapter = {
	employer: string;
	role: string;
	base: Place;
	from: string; // 'YYYY-MM'
	to: string | null; // null = present
};

/** Who the work was for. Intermittent — zero or more active at a time. */
export type Engagement = {
	client: string;
	where: string;
	places: Place[];
	from: string;
	to: string | null; // null = ongoing, renders as "now"
};

const MAKASSAR: Place = { label: 'Makassar, Indonesia', lon: 119.4, lat: -5.1 };
const PJ: Place = { label: 'Petaling Jaya, Malaysia', lon: 101.6, lat: 3.1 };

export const START = '2007-09';

export const chapters: Chapter[] = [
	{
		employer: 'Various companies in Indonesia',
		role: 'Desktop Programmer, Web Developer, Branch Manager',
		base: MAKASSAR,
		from: '2007-09',
		to: '2015-01',
	},
	{
		employer: 'CloudApps Technology',
		role: 'Senior Web Developer',
		base: MAKASSAR,
		from: '2015-02',
		to: '2015-08',
	},
	{
		employer: 'Logistics Consulting Asia',
		role: 'Application Developer',
		base: PJ,
		from: '2015-09',
		to: '2016-12',
	},
	{
		employer: 'Metacloud (Sunway Technology Group)',
		role: 'Senior Software Engineer',
		base: PJ,
		from: '2017-01',
		to: '2019-02',
	},
	{
		employer: 'Yopeso',
		role: 'Senior Software Developer',
		base: MAKASSAR,
		from: '2019-03',
		to: null,
	},
];

export const engagements: Engagement[] = [
	{
		client: 'Government & private companies',
		where: 'Indonesia',
		places: [{ label: 'Indonesia', lon: 110, lat: -3 }],
		from: '2007-09',
		to: '2015-01',
	},
	{
		client: 'Logistics Consulting Asia',
		where: 'Malaysia, and ~300 branches across South-East Asia',
		places: [
			PJ,
			{ label: 'Singapore', lon: 103.8, lat: 1.35 },
			{ label: 'Thailand', lon: 100.5, lat: 13.8 },
			{ label: 'Vietnam', lon: 105.8, lat: 21.0 },
			{ label: 'Philippines', lon: 121.0, lat: 14.6 },
			{ label: 'Indonesia', lon: 110, lat: -3 },
		],
		from: '2015-09',
		to: '2016-12',
	},
	{
		client: 'Metacloud / Sunway Group',
		where: 'Malaysia',
		places: [PJ],
		from: '2017-01',
		to: '2019-02',
	},
  {
		client: 'Yopeso (internal project)',
		where: 'Romania, Moldova, Germany, Malaysia',
		places: [
			{ label: 'Romania', lon: 25, lat: 45.9 },
			{ label: 'Moldova', lon: 28.4, lat: 47.0 },
			{ label: 'Germany', lon: 10.4, lat: 51.1 },
			PJ,
		],
		from: '2019-03',
		to: '2021-02',
	},
	{
		client: 'Raffall',
		where: 'United Kingdom',
		places: [{ label: 'United Kingdom', lon: -1.5, lat: 52.5 }],
		from: '2021-03',
		to: '2022-12',
	},
	{
		client: 'AddEvent',
		where: 'United States',
		places: [{ label: 'United States', lon: -98, lat: 39 }],
		from: '2023-01',
		to: '2024-06',
	},
	{
		client: 'Yopeso (internal project)',
		where: 'Romania, Moldova, Germany, Malaysia',
		places: [
			{ label: 'Romania', lon: 25, lat: 45.9 },
			{ label: 'Moldova', lon: 28.4, lat: 47.0 },
			{ label: 'Germany', lon: 10.4, lat: 51.1 },
			PJ,
		],
		from: '2024-06',
		to: '2024-08',
	},
	{
		client: 'SIDES',
		where: 'Germany, Netherlands, Belgium',
		places: [
			{ label: 'Germany', lon: 10.4, lat: 51.1 },
			{ label: 'Netherlands', lon: 5.3, lat: 52.1 },
			{ label: 'Belgium', lon: 4.5, lat: 50.6 },
		],
		from: '2024-09',
		to: null, // ongoing
	},
];

/** Months since START. The slider's unit. */
export function monthIndex(ym: string): number {
	const [y, m] = ym.split('-').map(Number);
	const [y0, m0] = START.split('-').map(Number);
	return (y - y0) * 12 + (m - m0);
}

export function label(ym: string): string {
	const [y, m] = ym.split('-').map(Number);
	const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
	return `${names[m - 1]} ${y}`;
}

const now = new Date();
export const NOW = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
export const LAST = monthIndex(NOW);
export const START_YEAR = Number(START.split('-')[0]);
export const END_YEAR = now.getFullYear();
